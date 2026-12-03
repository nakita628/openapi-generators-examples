import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputVerifyHashSchema } from '../components'

export const verifyHashHandler = new Hono().post(
  '/VerifyHash',
  tbValidator('json', InputVerifyHashSchema),
  (c) => { throw new Error('Not implemented') },
)
