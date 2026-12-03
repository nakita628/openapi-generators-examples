import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  sValidator(
    'form',
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
        ),
        v.metadata({
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
      ),
      include_profile: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
