import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseUpdatesHandler = new Hono().get(
  '/caseUpdates',
  sValidator(
    'query',
    z.object({
      caseId: z.string().length(18).exactOptional(),
      requestedDate: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
