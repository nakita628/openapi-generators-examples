import { Hono } from 'hono'
import { postDeleteIncidentRecordHandler } from '../routes'

export const deleteIncidentRecordHandler = new Hono().post(
  '/deleteIncidentRecord',
  postDeleteIncidentRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
