import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CardAcquisitionRequestSchema } from '../components'

export const cardacquisitionHandler = new Hono().post(
  '/cardacquisition',
  tbValidator('json', CardAcquisitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
