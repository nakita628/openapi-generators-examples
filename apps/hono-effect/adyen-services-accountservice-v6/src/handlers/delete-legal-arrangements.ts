import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteLegalArrangementRequestSchema } from '../components'

export const deleteLegalArrangementsHandler = new Hono().post(
  '/deleteLegalArrangements',
  sValidator('json', Schema.toStandardSchemaV1(DeleteLegalArrangementRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
