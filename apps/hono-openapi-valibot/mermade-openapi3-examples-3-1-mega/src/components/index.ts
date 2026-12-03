import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const MtlsSecurityScheme = { type: 'mutualTLS' }

export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: resolver(
            v.partial(
              v.object({
                type: v.string(),
                int: v.pipe(v.number(), v.integer(), v.gtValue(0), v.ltValue(100)),
                none: v.null(),
                arr: v.array(v.any()),
                either: v.nullable(v.string()),
              }),
            ),
          ),
        },
      },
    },
  },
}
