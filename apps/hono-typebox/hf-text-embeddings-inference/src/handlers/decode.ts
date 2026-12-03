import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DecodeRequestSchema } from '../components'

export const decodeHandler = new Hono().post(
  '/decode',
  tbValidator('json', DecodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
