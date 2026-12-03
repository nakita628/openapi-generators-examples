import { Hono } from 'hono'
import { postUpdateIncidentRecordHandler } from '../routes'

export const updateIncidentRecordHandler = new Hono().post(
  '/updateIncidentRecord',
  postUpdateIncidentRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
