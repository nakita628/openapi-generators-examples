import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({ output_format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    validator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        type: v.optional(v.picklist(['tech', 'user', 'regulation', 'incentive'])),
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
    validator(
      'param',
      v.object({ output_format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    validator(
      'query',
      v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), jurisdiction: v.string() }),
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
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        poc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expired: v.optional(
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
