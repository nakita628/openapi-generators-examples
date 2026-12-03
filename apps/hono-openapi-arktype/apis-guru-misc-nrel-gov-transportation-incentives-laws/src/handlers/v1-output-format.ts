import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LawsResponseSchema } from '../components'

export const v1OutputFormatHandler = new Hono().get(
  '/v1.:output_format',
  describeRoute({
    description: '',
    operationId: 'transportation_incentives_laws_all',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(LawsResponseSchema) } },
        description: 'Successful request',
      },
    },
    summary: 'Return a full list of laws and incentives that match your query.',
  }),
  validator('param', type({ output_format: "'json' | 'xml' | 'csv'" })),
  validator(
    'query',
    type({
      api_key: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'jurisdiction?': 'string',
      'technology?': 'string',
      'incentive_type?': 'string',
      'regulation_type?': 'string',
      'user_type?': 'string',
      'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'law_type?': 'string',
      'keyword?': 'string',
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
