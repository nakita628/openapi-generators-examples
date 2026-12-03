import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RateLimitResponseResponse,
  BadRequestResponseResponse,
  AccessRefreshTokenRedirectResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          download: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(
        Type.Object({
          RelayState: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
              Type.String({
                format: 'uuid',
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
            ]),
          ),
          SAMLArt: Type.Optional(Type.String()),
          SAMLResponse: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
