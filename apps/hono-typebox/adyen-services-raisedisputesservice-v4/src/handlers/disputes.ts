import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  PatchableDisputeRequestSchema,
} from '../components'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        paymentInstrument: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        createdUntil: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/disputes', tbValidator('json', DisputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/disputes/:disputeId/attachments',
    tbValidator('param', Type.Object({ disputeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes/:disputeId/attachments',
    tbValidator('param', Type.Object({ disputeId: Type.String() })),
    tbValidator('json', DisputeAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    tbValidator('param', Type.Object({ disputeId: Type.String(), attachmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    tbValidator('param', Type.Object({ disputeId: Type.String(), attachmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/disputes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/disputes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchableDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
