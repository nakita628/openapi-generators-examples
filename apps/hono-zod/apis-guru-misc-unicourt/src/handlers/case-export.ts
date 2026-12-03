import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseExportHandler = new Hono()
  .get(
    '/caseExport/callbacks',
    sValidator(
      'query',
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .length(25)
          .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
          .exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/callbacks/:caseExportCallbackId',
    sValidator('param', z.object({ caseExportCallbackId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/:caseId',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
