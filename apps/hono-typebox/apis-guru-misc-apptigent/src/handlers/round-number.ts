import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumberSchema } from '../components'

export const roundNumberHandler = new Hono().post(
  '/RoundNumber',
  tbValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
