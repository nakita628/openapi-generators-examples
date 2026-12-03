import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ output_format: "'json' | 'xml'" })),
    validator(
      'query',
      type({ api_key: 'string', 'type?': "'tech' | 'user' | 'regulation' | 'incentive'" }),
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
    validator('param', type({ output_format: "'json' | 'xml'" })),
    validator('query', type({ api_key: 'string', jurisdiction: 'string' })),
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
      type({
        output_format: "'json' | 'xml'",
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        api_key: 'string',
        'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
