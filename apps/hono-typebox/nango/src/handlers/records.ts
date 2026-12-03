import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recordsHandler = new Hono()
  .get(
    '/records',
    tbValidator(
      'query',
      Type.Object({
        model: Type.String(),
        cursor: Type.Optional(Type.String()),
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
        filter: Type.Optional(
          Type.Union([Type.Literal('added'), Type.Literal('updated'), Type.Literal('deleted')]),
        ),
        modified_after: Type.Optional(Type.String({ format: 'date-time' })),
        delta: Type.Optional(Type.String()),
        ids: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        variant: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'connection-id': Type.String(), 'provider-config-key': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    tbValidator(
      'header',
      Type.Object({ 'connection-id': Type.String(), 'provider-config-key': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        model: Type.String({ description: 'The data model to prune records from' }),
        variant: Type.Optional(Type.String({ description: 'The variant of the model' })),
        until_cursor: Type.String({
          description:
            'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
        }),
        limit: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description:
              'The maximum number of records to prune in this request. Defaults to 1000.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
