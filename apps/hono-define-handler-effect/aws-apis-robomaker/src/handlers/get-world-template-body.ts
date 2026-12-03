import { Hono } from 'hono'
import { postGetWorldTemplateBodyHandler } from '../routes'

export const getWorldTemplateBodyHandler = new Hono().post(
  '/getWorldTemplateBody',
  postGetWorldTemplateBodyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
