import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CaseDocumentOrderRequestSchema } from '../components'

export const caseDocumentOrderHandler = new Hono()
  .put('/caseDocumentOrder', sValidator('json', CaseDocumentOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseDocumentOrder/callbacks',
    sValidator(
      'query',
      z.object({
        date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseDocumentOrder/callbacks/:caseDocumentOrderCallbackId',
    sValidator('param', z.object({ caseDocumentOrderCallbackId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
