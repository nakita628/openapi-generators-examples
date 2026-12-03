import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StatsEventsListSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics',
  sValidator('json', Schema.toStandardSchemaV1(StatsEventsListSchema)),
  (c) => { throw new Error('Not implemented') },
)
