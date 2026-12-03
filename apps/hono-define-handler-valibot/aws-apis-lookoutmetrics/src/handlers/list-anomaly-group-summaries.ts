import { Hono } from 'hono'
import { postListAnomalyGroupSummariesHandler } from '../routes'

export const listAnomalyGroupSummariesHandler = new Hono().post(
  '/ListAnomalyGroupSummaries',
  postListAnomalyGroupSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
