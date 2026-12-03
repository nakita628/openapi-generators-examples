import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDateTimeDifferenceSchema } from '../components'

export const dateTimeDifferenceHandler = new Hono().post(
  '/DateTimeDifference',
  tbValidator('json', InputDateTimeDifferenceSchema),
  (c) => { throw new Error('Not implemented') },
)
