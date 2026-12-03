import { Hono } from 'hono'
import { getStatisticsSmsHandler, getStatisticsVoiceHandler } from '../routes'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/sms',
    getStatisticsSmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/statistics/voice',
    getStatisticsVoiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
