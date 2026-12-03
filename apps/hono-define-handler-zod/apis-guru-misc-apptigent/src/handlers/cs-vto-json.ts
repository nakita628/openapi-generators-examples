import { Hono } from 'hono'
import { postCSVtoJSONHandler } from '../routes'

export const csVtoJsonHandler = new Hono().post(
  '/CSVtoJSON',
  postCSVtoJSONHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
