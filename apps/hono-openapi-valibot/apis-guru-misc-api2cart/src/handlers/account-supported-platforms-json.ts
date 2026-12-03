import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      supported_platforms: v.array(
                        v.partial(
                          v.object({
                            cart_id: v.string(),
                            cart_method: v.string(),
                            cart_name: v.string(),
                            cart_versions: v.string(),
                            params: v.partial(
                              v.object({
                                additional: v.array(
                                  v.partial(
                                    v.object({ description: v.string(), name: v.string() }),
                                  ),
                                ),
                                required: v.array(
                                  v.array(
                                    v.partial(
                                      v.object({ description: v.string(), name: v.string() }),
                                    ),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
