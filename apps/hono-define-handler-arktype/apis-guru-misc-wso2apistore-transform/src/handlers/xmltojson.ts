import { Hono } from 'hono'
import { postXmltojsonHandler } from '../routes'

export const xmltojsonHandler = new Hono().post(
  '/xmltojson',
  postXmltojsonHandler(async (c) => { throw new Error('Not implemented') }),
)
