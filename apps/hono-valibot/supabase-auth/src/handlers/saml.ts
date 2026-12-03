import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    sValidator(
      'query',
      v.partial(
        v.object({
          download: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml/acs',
    sValidator(
      'query',
      v.partial(
        v.object({
          RelayState: v.union([
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              ),
            ),
          ]),
          SAMLArt: v.string(),
          SAMLResponse: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
