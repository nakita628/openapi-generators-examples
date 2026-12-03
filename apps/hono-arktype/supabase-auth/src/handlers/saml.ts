import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const samlHandler = new Hono()
  .get(
    '/saml/metadata',
    sValidator(
      'query',
      type({
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saml/acs',
    sValidator(
      'query',
      type({
        'RelayState?': type(
          type('string.url').describe(
            'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          ),
        ).or(
          type('string.uuid').describe(
            'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          ),
        ),
        'SAMLArt?': 'string',
        'SAMLResponse?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
