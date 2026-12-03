import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
