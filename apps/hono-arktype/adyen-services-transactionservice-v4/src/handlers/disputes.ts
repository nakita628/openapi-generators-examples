import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'status?': 'string',
        'paymentInstrument?': 'string',
        'createdSince?': 'string',
        'createdUntil?': 'string',
        'offset?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/disputes', sValidator('json', DisputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/disputes/:disputeId/attachments',
    sValidator('param', type({ disputeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    sValidator('param', type({ disputeId: 'string' })),
    sValidator('json', DisputeAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', type({ disputeId: 'string', attachmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    sValidator('param', type({ disputeId: 'string', attachmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/disputes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/disputes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchableDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
