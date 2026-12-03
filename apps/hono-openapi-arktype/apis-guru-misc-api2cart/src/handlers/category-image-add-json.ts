import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  describeRoute({
    description: 'Add image to category',
    operationId: 'CategoryImageAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'image_path?': 'string' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['category'],
  }),
  validator(
    'query',
    type({
      category_id: 'string',
      image_name: 'string',
      url: 'string',
      'label?': 'string',
      'mime?': 'string',
      type: "'base' | 'thumbnail'",
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
