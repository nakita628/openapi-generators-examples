import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const crsreportHandler = new Hono()
  .get(
    '/crsreport',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fromDateTime: Type.Optional(Type.String()),
        toDateTime: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crsreport/:reportNumber',
    tbValidator('param', Type.Object({ reportNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
