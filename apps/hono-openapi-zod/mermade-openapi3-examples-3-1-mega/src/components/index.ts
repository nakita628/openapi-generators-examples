import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const MtlsSecurityScheme = { type: 'mutualTLS' }

export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: resolver(
            z.object({
              type: z.string().exactOptional(),
              int: z.int().gt(0).lt(100).exactOptional(),
              none: z.null().exactOptional(),
              arr: z.array(z.any()).exactOptional(),
              either: z.string().nullable().exactOptional(),
            }),
          ),
        },
      },
    },
  },
}
