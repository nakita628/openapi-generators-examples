import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  sValidator(
    'form',
    z.object({
      token: z
        .string()
        .meta({
          description:
            'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
      include_profile: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
          examples: [false],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
