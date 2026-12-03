import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/category-list.:output_format',
    sValidator('param', z.object({ output_format: z.enum(['json', 'xml']).default('json') })),
    sValidator(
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
    sValidator('param', z.object({ output_format: z.enum(['json', 'xml']).default('json') })),
    sValidator(
      'query',
      z.object({ api_key: z.string().default('DEMO_KEY'), jurisdiction: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:id.:output_format',
    sValidator(
      'param',
      z.object({
        output_format: z.enum(['json', 'xml']).default('json'),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        poc: z.stringbool().default(false).exactOptional(),
        expired: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
