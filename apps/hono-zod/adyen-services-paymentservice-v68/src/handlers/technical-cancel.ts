import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TechnicalCancelRequestSchema } from '../components'

export const technicalCancelHandler = new Hono().post(
  '/technicalCancel',
  sValidator('json', TechnicalCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
