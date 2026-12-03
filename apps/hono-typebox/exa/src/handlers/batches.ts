import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateBatchRequestSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Pagination cursor from a previous response' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        status: Type.Optional(
          Type.Literal('completed', {
            description:
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'exa-beta': Type.Literal('batches-2026-06-06', {
          description: 'Required beta token for the Batch API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches',
    tbValidator(
      'header',
      Type.Object({
        'exa-beta': Type.Literal('batches-2026-06-06', {
          description: 'Required beta token for the Batch API.',
        }),
      }),
    ),
    tbValidator('json', CreateBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'exa-beta': Type.Literal('batches-2026-06-06', {
          description: 'Required beta token for the Batch API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batches/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'exa-beta': Type.Literal('batches-2026-06-06', {
          description: 'Required beta token for the Batch API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batches/:id/cancel',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ minLength: 1, description: 'Batch ID.' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'exa-beta': Type.Literal('batches-2026-06-06', {
          description: 'Required beta token for the Batch API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
