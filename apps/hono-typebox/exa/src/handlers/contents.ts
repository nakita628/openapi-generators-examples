import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ContentsRequestSchema } from '../components'

export const contentsHandler = new Hono().post(
  '/contents',
  tbValidator('json', ContentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
