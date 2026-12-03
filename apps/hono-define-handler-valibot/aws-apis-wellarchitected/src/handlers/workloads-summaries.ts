import { Hono } from 'hono'
import { postWorkloadsSummariesHandler } from '../routes'

export const workloadsSummariesHandler = new Hono().post(
  '/workloadsSummaries',
  postWorkloadsSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
