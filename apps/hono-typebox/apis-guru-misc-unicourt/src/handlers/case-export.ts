import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const caseExportHandler = new Hono()
  .get(
    '/caseExport/callbacks',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(
          Type.String({
            format: 'date-time',
            minLength: 25,
            maxLength: 25,
            examples: ['2022-03-08T10:17:56+00:00'],
          }),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('IN_PROGRESS'),
            Type.Literal('COMPLETE'),
            Type.Literal('FAILURE'),
          ]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/callbacks/:caseExportCallbackId',
    tbValidator(
      'param',
      Type.Object({ caseExportCallbackId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/:caseId',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
