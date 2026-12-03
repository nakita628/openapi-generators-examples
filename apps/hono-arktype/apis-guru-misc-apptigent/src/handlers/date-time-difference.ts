import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDateTimeDifferenceSchema } from '../components'

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  sValidator('json', InputDateTimeDifferenceSchema),
  (c) => { throw new Error('Not implemented') },
)
