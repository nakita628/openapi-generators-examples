import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CardAcquisitionRequestSchema } from '../components'

export const cardacquisitionHandler = new Hono().post(
  '/cardacquisition',
  sValidator('json', CardAcquisitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
