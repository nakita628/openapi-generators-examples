import { Hono } from 'hono'
import {
  postV3MailBatchHandler,
  getV3MailBatchBatchIdHandler,
  postV3MailSendHandler,
} from '../routes'

export const v3Handler = new Hono()
  .post(
    '/v3/mail/batch',
    postV3MailBatchHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/mail/batch/:batch_id',
    getV3MailBatchBatchIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/mail/send',
    postV3MailSendHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
