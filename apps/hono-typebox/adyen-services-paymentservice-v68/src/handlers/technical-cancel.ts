import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TechnicalCancelRequestSchema } from '../components'

export const technicalCancelHandler = new Hono().post(
  '/technicalCancel',
  tbValidator('json', TechnicalCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
