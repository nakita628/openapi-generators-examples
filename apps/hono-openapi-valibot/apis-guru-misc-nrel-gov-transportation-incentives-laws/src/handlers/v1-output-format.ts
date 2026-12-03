import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({ output_format: v.optional(v.picklist(['json', 'xml', 'csv']), 'json') }),
  ),
  validator(
    'query',
    v.object({
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      limit: v.pipe(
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
      jurisdiction: v.optional(v.string()),
      technology: v.optional(v.string()),
      incentive_type: v.optional(v.string()),
      regulation_type: v.optional(v.string()),
      user_type: v.optional(v.string()),
      poc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      recent: v.optional(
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
      law_type: v.optional(v.string()),
      keyword: v.optional(v.string()),
      local: v.optional(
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
