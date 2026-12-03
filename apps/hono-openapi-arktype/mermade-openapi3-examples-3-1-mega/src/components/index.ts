import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const MtlsSecurityScheme = { type: 'mutualTLS' }

export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: resolver(
            type({
              'type?': 'string',
              'int?': 'number.integer > 0 & number.integer < 100',
              'none?': 'null',
              'arr?': 'unknown[]',
              'either?': 'string | null',
            }),
          ),
        },
      },
    },
  },
}
