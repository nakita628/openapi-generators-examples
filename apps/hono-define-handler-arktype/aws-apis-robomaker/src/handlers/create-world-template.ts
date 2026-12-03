import { Hono } from 'hono'
import { postCreateWorldTemplateHandler } from '../routes'

export const createWorldTemplateHandler = new Hono().post(
  '/createWorldTemplate',
  postCreateWorldTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
