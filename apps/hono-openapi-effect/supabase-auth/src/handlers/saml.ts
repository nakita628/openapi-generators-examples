import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  AccessRefreshTokenRedirectResponseResponse,
} from '../components'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    describeRoute({
      summary: 'Returns the SAML 2.0 Metadata XML.',
      description:
        'The metadata XML can be downloaded or used for the SAML 2.0 Metadata URL discovery mechanism. This URL is the SAML 2.0 EntityID of the Service Provider implemented by this server.\n',
      tags: ['saml'],
      security: [{ APIKeyAuth: [] }],
      responses: {
        '200': {
          description:
            'A valid SAML 2.0 Metadata XML document. Should be cached according to the `Cache-Control` header and/or caching data specified in the document itself.\n',
          headers: {
            'Content-Disposition': {
              description:
                'Present if `download=true`, which triggers the browser to show a donwload dialog.\n',
              schema: { type: 'string', example: 'attachment; filename="metadata.xml"' },
            },
            'Cache-Control': {
              description: 'Should be parsed and obeyed to avoid putting strain on the server.\n',
              schema: { type: 'string', example: 'public, max-age=600' },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml/acs',
    describeRoute({
      summary: 'SAML 2.0 Assertion Consumer Service (ACS) endpoint.',
      description:
        'Implements the SAML 2.0 Assertion Consumer Service (ACS) endpoint supporting the POST and Artifact bindings.\n',
      tags: ['saml'],
      security: [],
      responses: {
        '302': AccessRefreshTokenRedirectResponseResponse,
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RelayState: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
            ]),
          ),
          SAMLArt: Schema.optionalKey(Schema.String),
          SAMLResponse: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
