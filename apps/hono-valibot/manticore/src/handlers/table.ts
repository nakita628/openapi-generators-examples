import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReplaceDocumentRequestSchema } from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  sValidator(
    'param',
    v.object({
      table: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
    }),
  ),
  sValidator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
