import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  sValidator(
    'form',
    type({
      token: type('string').describe(
        'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
      ),
      'include_profile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
