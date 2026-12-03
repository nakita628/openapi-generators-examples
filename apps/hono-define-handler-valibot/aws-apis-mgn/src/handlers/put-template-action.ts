import { Hono } from 'hono'
import { postPutTemplateActionHandler } from '../routes'

export const putTemplateActionHandler = new Hono().post(
  '/PutTemplateAction',
  postPutTemplateActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
