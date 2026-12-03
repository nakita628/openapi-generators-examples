import * as v from 'valibot'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.object({
        status_code: v.optional(v.pipe(v.number(), v.integer())),
        url: v.string(),
      }),
    },
  },
  required: true,
}
