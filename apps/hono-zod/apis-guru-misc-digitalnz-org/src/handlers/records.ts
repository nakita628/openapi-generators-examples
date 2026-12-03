import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    sValidator(
      'param',
      z.object({
        record_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['json', 'xml']),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    sValidator(
      'param',
      z.object({
        record_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['json', 'xml']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        mlt_fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
