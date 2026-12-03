import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ReplaceDocumentRequestSchema } from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  tbValidator(
    'param',
    Type.Object({
      table: Type.String(),
      id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  tbValidator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
