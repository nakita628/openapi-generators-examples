import { Hono } from 'hono'
import { getGetIncidentRecordArnHandler } from '../routes'

export const getIncidentRecordArnHandler = new Hono().get(
  '/getIncidentRecord#arn',
  getGetIncidentRecordArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
