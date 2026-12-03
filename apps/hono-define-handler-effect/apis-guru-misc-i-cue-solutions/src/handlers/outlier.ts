import { Hono } from 'hono'
import { postOutlierHandler } from '../routes'

export const outlierHandler = new Hono().post(
  '/outlier',
  postOutlierHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
