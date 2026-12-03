import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputVerifyHashSchema } from '../components'

export const verifyHashHandler = new Hono().post(
  '/VerifyHash',
  sValidator('json', InputVerifyHashSchema),
  (c) => { throw new Error('Not implemented') },
)
