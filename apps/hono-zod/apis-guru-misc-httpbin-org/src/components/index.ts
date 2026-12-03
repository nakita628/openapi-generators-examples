import * as z from 'zod'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({ status_code: z.int().exactOptional(), url: z.string() }),
    },
  },
  required: true,
}
