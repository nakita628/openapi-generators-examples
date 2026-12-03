import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  tbValidator(
    'query',
    Type.Object({
      sourceIndexName: Type.String(),
      destinationAppID: Type.String(),
      destinationApiKey: Type.String(),
      destinationIndexName: Type.String(),
      batchSize: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
