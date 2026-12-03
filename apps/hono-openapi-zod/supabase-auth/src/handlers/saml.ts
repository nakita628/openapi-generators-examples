import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ download: z.stringbool().exactOptional() })),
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
      z.object({
        RelayState: z
          .union([
            z
              .url()
              .meta({
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
            z
              .uuid()
              .meta({
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
          ])
          .exactOptional(),
        SAMLArt: z.string().exactOptional(),
        SAMLResponse: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
