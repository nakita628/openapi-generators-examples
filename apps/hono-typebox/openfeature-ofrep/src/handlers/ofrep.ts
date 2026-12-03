import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BulkEvaluationRequestSchema, EvaluationRequestSchema } from '../components'

export const ofrepHandler = new Hono()
  .post(
    '/ofrep/v1/evaluate/flags/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', EvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ofrep/v1/evaluate/flags',
    tbValidator(
      'query',
      Type.Object({
        flagConfigEtag: Type.Optional(Type.String()),
        flagConfigLastModified: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String({ format: 'date-time' }),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    tbValidator('json', BulkEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
