import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetStatisticsSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  tbValidator('form', GetStatisticsSchema),
  (c) => { throw new Error('Not implemented') },
)
