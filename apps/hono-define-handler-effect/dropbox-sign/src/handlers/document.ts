import { Hono } from 'hono'
import { postDocumentDetectFieldsHandler } from '../routes'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  postDocumentDetectFieldsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
