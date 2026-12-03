import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CategoryResultsSchema, LawResultSchema, PocResultsSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_categories',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(CategoryResultsSchema) } },
          description: 'Successful request',
        },
      },
      summary: 'Return the law categories for a given category type.',
    }),
    validator('param', z.object({ output_format: z.enum(['json', 'xml']).default('json') })),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        type: z.enum(['tech', 'user', 'regulation', 'incentive']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pocs.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_pocs',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PocResultsSchema) } },
          description: 'Successful request',
        },
      },
      summary: 'Get the points of contact for a given jurisdiction.',
    }),
    validator('param', z.object({ output_format: z.enum(['json', 'xml']).default('json') })),
    validator(
      'query',
      z.object({ api_key: z.string().default('DEMO_KEY'), jurisdiction: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    describeRoute({
      description: '',
      operationId: 'transportation_incentives_laws_id',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(LawResultSchema) } },
          description: 'Successful request',
        },
      },
      summary: "Fetch the details of a specific law given the law's ID.",
    }),
    validator(
      'param',
      z.object({
        output_format: z.enum(['json', 'xml']).default('json'),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        poc: z.stringbool().default(false).exactOptional(),
        expired: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
