import { Hono } from 'hono'
import { postV3LogPlayerReportsHandler } from '../routes'

export const v3LogPlayerReportsHandler = new Hono().post(
  '/v3:logPlayerReports',
  postV3LogPlayerReportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
