import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ImageUrlSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
