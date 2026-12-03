import { Hono } from 'hono'
import { postXMLtoJSONHandler } from '../routes'

export const xmLtoJsonHandler = new Hono().post(
  '/XMLtoJSON',
  postXMLtoJSONHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
