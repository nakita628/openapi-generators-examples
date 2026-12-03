import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    sValidator('query', z.object({ download: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml/acs',
    sValidator(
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
