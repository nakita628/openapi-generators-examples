import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const accountSupportedPlatformsJsonHandler = new Hono().get(
  '/account.supported_platforms.json',
  describeRoute({
    description: 'Get list of supported platforms',
    operationId: 'AccountSupportedPlatforms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    supported_platforms: z
                      .array(
                        z.object({
                          cart_id: z.string().exactOptional(),
                          cart_method: z.string().exactOptional(),
                          cart_name: z.string().exactOptional(),
                          cart_versions: z.string().exactOptional(),
                          params: z
                            .object({
                              additional: z
                                .array(
                                  z.object({
                                    description: z.string().exactOptional(),
                                    name: z.string().exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                              required: z
                                .array(
                                  z.array(
                                    z.object({
                                      description: z.string().exactOptional(),
                                      name: z.string().exactOptional(),
                                    }),
                                  ),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
