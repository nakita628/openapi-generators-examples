import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const historyHandler = new Hono()
  .get(
    '/history',
    tbValidator(
      'query',
      Type.Object({
        start_at: Type.Optional(Type.String({ format: 'date-time' })),
        end_at: Type.Optional(Type.String({ format: 'date-time' })),
        display: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
        filter: Type.Optional(Type.Object({})),
        filter_gt: Type.Optional(Type.Object({})),
        filter_gteq: Type.Optional(Type.Object({})),
        filter_like: Type.Optional(Type.Object({})),
        filter_lt: Type.Optional(Type.Object({})),
        filter_lteq: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/files/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_at: Type.Optional(Type.String({ format: 'date-time' })),
        end_at: Type.Optional(Type.String({ format: 'date-time' })),
        display: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/folders/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_at: Type.Optional(Type.String({ format: 'date-time' })),
        end_at: Type.Optional(Type.String({ format: 'date-time' })),
        display: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/login',
    tbValidator(
      'query',
      Type.Object({
        start_at: Type.Optional(Type.String({ format: 'date-time' })),
        end_at: Type.Optional(Type.String({ format: 'date-time' })),
        display: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        start_at: Type.Optional(Type.String({ format: 'date-time' })),
        end_at: Type.Optional(Type.String({ format: 'date-time' })),
        display: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        sort_by: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
