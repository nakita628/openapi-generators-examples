import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteLegalArrangementRequestSchema } from '../components'

export const deleteLegalArrangementsHandler = new Hono().post(
  '/deleteLegalArrangements',
  tbValidator('json', DeleteLegalArrangementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
