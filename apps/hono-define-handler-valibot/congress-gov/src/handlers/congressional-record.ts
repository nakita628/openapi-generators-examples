import { Hono } from 'hono'
import { getCongressionalRecordHandler } from '../routes'

export const congressionalRecordHandler = new Hono().get(
  '/congressional-record',
  getCongressionalRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
