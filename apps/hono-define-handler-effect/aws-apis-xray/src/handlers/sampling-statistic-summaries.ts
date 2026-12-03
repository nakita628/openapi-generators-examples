import { Hono } from 'hono'
import { postSamplingStatisticSummariesHandler } from '../routes'

export const samplingStatisticSummariesHandler = new Hono().post(
  '/SamplingStatisticSummaries',
  postSamplingStatisticSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
