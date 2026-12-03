import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StoreAttributeGroupSchema } from '../components'

export const attributeGroupListJsonHandler = new Hono().get(
  '/attribute.group.list.json',
  describeRoute({
    description: 'Get attribute group list',
    operationId: 'AttributeGroupList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.array(StoreAttributeGroupSchema),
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    v.object({
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'id,name'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
      attribute_set_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
