import { Hono } from 'hono'
import { postV3TemplatesHandler } from '../routes'

export const v3Handler = new Hono().post(
  '/v3/templates',
  postV3TemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
