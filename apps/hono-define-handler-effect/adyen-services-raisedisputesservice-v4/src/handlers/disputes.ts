import { Hono } from 'hono'
import {
  getDisputesHandler,
  postDisputesHandler,
  getDisputesDisputeIdAttachmentsHandler,
  postDisputesDisputeIdAttachmentsHandler,
  getDisputesDisputeIdAttachmentsAttachmentIdHandler,
  deleteDisputesDisputeIdAttachmentsAttachmentIdHandler,
  getDisputesIdHandler,
  patchDisputesIdHandler,
} from '../routes'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    getDisputesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/disputes',
    postDisputesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disputes/:disputeId/attachments',
    getDisputesDisputeIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/disputes/:disputeId/attachments',
    postDisputesDisputeIdAttachmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disputes/:disputeId/attachments/:attachmentId',
    getDisputesDisputeIdAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/disputes/:disputeId/attachments/:attachmentId',
    deleteDisputesDisputeIdAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disputes/:id',
    getDisputesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/disputes/:id',
    patchDisputesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
