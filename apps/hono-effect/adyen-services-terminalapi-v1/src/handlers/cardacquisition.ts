import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CardAcquisitionRequestSchema } from '../components'

export const cardacquisitionHandler = new Hono().post(
  '/cardacquisition',
  sValidator('json', Schema.toStandardSchemaV1(CardAcquisitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
