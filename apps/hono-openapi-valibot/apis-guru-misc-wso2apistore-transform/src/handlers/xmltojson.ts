import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xmltojsonHandler = new Hono().post(
  '/xmltojson',
  describeRoute({ responses: { '200': { description: '' } } }),
  (c) => { throw new Error('Not implemented') },
)
