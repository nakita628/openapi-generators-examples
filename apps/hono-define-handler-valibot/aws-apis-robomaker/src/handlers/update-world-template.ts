import { Hono } from 'hono'
import { postUpdateWorldTemplateHandler } from '../routes'

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
  postUpdateWorldTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
