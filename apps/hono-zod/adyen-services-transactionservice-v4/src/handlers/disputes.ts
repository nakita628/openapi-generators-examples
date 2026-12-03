import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  PatchableDisputeRequestSchema,
} from '../components'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        paymentInstrument: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        createdUntil: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/disputes', sValidator('json', DisputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/disputes/:disputeId/attachments',
    sValidator('param', z.object({ disputeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    sValidator('param', z.object({ disputeId: z.string() })),
    sValidator('json', DisputeAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', z.object({ disputeId: z.string(), attachmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', z.object({ disputeId: z.string(), attachmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/disputes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/disputes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchableDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
