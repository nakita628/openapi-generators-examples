import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetStatisticsSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  sValidator('form', GetStatisticsSchema),
  (c) => { throw new Error('Not implemented') },
)
