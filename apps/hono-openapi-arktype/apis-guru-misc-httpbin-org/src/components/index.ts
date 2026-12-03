import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(type({ 'status_code?': 'number.integer', url: 'string' })),
    },
  },
  required: true,
}
