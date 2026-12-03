import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartValidateJsonHandler = new Hono().get(
  '/cart.validate.json',
  describeRoute({
    description:
      'Check store availability, bridge connection for the downloadable carts, identify DB prefix, validate API accesses for API carts.',
    operationId: 'CartValidate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ status: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator('query', z.object({ validate_version: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
