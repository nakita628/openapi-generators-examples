import { Hono } from 'hono'
import { postSendDocumentHandler } from '../routes'

export const sendDocumentHandler = new Hono().post(
  '/sendDocument',
  postSendDocumentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
