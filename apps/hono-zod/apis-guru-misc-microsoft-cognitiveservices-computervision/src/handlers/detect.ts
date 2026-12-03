import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ImageUrlSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
