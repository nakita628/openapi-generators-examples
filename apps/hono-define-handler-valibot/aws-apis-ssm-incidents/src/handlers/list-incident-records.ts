import { Hono } from 'hono'
import { postListIncidentRecordsHandler } from '../routes'

export const listIncidentRecordsHandler = new Hono().post(
  '/listIncidentRecords',
  postListIncidentRecordsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
