import { Hono } from 'hono'
import { postDeleteWorldTemplateHandler } from '../routes'

export const deleteWorldTemplateHandler = new Hono().post(
  '/deleteWorldTemplate',
  postDeleteWorldTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
