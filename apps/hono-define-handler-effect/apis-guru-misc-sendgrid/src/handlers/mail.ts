import { Hono } from 'hono'
import { postMailBatchHandler, getMailBatchBatchIdHandler, postMailSendHandler } from '../routes'

export const mailHandler = new Hono()
  .post(
    '/mail/batch',
    postMailBatchHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mail/batch/:batch_id',
    getMailBatchBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mail/send',
    postMailSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
