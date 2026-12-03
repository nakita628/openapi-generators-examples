import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    sValidator(
      'param',
      v.object({ output_format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ output_format: v.optional(v.picklist(['json', 'xml']), 'json') }),
    ),
    sValidator(
      'query',
      v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), jurisdiction: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    sValidator(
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
    sValidator(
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
