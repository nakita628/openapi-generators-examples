import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteLegalArrangementRequestSchema } from '../components'

export const deleteLegalArrangementsHandler = new Hono().post(
  '/deleteLegalArrangements',
  sValidator('json', DeleteLegalArrangementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
