import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ContentsRequestSchema } from '../components'

export const contentsHandler = new Hono().post(
  '/contents',
  sValidator('json', ContentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
