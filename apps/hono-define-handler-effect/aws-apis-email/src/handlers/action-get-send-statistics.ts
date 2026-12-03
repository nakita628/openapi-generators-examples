import { Hono } from 'hono'
import { getActionGetSendStatisticsHandler, postActionGetSendStatisticsHandler } from '../routes'

export const actionGetSendStatisticsHandler = new Hono()
  .get(
    '/#Action=GetSendStatistics',
    getActionGetSendStatisticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSendStatistics',
    postActionGetSendStatisticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
