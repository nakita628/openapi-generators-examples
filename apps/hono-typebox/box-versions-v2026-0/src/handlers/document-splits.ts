import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DocumentSplitCreateRequestSchema } from '../components'

export const documentSplitsHandler = new Hono()
  .get(
    '/document_splits',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/document_splits',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', DocumentSplitCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_splits/:document_split_id',
    tbValidator('param', Type.Object({ document_split_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
