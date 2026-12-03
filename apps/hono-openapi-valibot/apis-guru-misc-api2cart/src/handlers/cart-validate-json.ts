import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ status: v.string() })),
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
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    v.object({
      validate_version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
