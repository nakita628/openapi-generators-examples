import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseAttributeListSchema } from '../components'

export const attributeListJsonHandler = new Hono().get(
  '/attribute.list.json',
  describeRoute({
    description: 'Get attributes list',
    operationId: 'AttributeList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseAttributeListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['attribute'],
  }),
  validator(
    'query',
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      type: z.string().exactOptional(),
      attribute_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,name,code,type').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      visible: z.stringbool().exactOptional(),
      required: z.stringbool().exactOptional(),
      system: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
