import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetStatisticsSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  sValidator('form', Schema.toStandardSchemaV1(GetStatisticsSchema)),
  (c) => { throw new Error('Not implemented') },
)
