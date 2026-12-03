import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateLocateRequestSchema, LocateStatusSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/locates',
    tbValidator(
      'query',
      Type.Object({
        page_token: Type.Optional(
          Type.String({
            examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(LocateStatusSchema),
        symbol: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/locates',
    tbValidator(
      'header',
      Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
    ),
    tbValidator('json', CreateLocateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locates/:locate_id',
    tbValidator('param', Type.Object({ locate_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locates/quotes',
    tbValidator('query', Type.Object({ symbols: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
