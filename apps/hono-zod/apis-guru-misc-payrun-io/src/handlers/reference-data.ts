import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  sValidator(
    'header',
    z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
