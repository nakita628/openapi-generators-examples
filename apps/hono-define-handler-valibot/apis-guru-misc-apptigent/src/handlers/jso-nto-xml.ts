import { Hono } from 'hono'
import { postJSONtoXMLHandler } from '../routes'

export const jsoNtoXmlHandler = new Hono().post(
  '/JSONtoXML',
  postJSONtoXMLHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
