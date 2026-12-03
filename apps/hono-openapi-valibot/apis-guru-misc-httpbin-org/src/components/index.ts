import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.object({ status_code: v.optional(v.pipe(v.number(), v.integer())), url: v.string() }),
      ),
    },
  },
  required: true,
}
