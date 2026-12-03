import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BulkEvaluationRequestSchema, EvaluationRequestSchema } from '../components'

export const ofrepHandler = new Hono()
  .post(
    '/ofrep/v1/evaluate/flags/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', EvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ofrep/v1/evaluate/flags',
    sValidator(
      'query',
      z.object({
        flagConfigEtag: z.string().exactOptional(),
        flagConfigLastModified: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    sValidator('json', BulkEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
