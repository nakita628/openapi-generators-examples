import { Hono } from 'hono'
import { postJSONtoHTMLHandler } from '../routes'

export const jsoNtoHtmlHandler = new Hono().post(
  '/JSONtoHTML',
  postJSONtoHTMLHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
