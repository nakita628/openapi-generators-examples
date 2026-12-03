import { Hono } from 'hono'
import {
  getSendersHandler,
  postSendersHandler,
  getSendersSenderIdHandler,
  deleteSendersSenderIdHandler,
  patchSendersSenderIdHandler,
  postSendersSenderIdResendVerificationHandler,
} from '../routes'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    getSendersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders',
    postSendersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senders/:sender_id',
    getSendersSenderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/senders/:sender_id',
    deleteSendersSenderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/senders/:sender_id',
    patchSendersSenderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/:sender_id/resend_verification',
    postSendersSenderIdResendVerificationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
