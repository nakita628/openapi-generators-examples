import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ecosystemsHandler = new Hono()
  .get(
    '/ecosystems/:ecosystem_id',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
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
    '/ecosystems/:ecosystem_id/categories/:id',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id/listings',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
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
    '/ecosystems/:ecosystem_id/collections',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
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
    '/ecosystems/:ecosystem_id/collections/:id',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id/listings',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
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
    '/ecosystems/:ecosystem_id/listings',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings/:id',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id/listings',
    tbValidator('param', Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
