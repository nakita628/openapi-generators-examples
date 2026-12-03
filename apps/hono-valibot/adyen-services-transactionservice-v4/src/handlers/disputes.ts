import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          status: v.string(),
          paymentInstrument: v.string(),
          createdSince: v.string(),
          createdUntil: v.string(),
          offset: v.string(),
          limit: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/disputes', sValidator('json', DisputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/disputes/:disputeId/attachments',
    sValidator('param', v.object({ disputeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    sValidator('param', v.object({ disputeId: v.string() })),
    sValidator('json', DisputeAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', v.object({ disputeId: v.string(), attachmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', v.object({ disputeId: v.string(), attachmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/disputes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/disputes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchableDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
