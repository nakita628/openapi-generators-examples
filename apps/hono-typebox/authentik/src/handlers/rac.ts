import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectionTokenRequestSchema, PatchedConnectionTokenRequestSchema } from '../components'

export const racHandler = new Hono()
  .get(
    '/rac/connection_tokens/',
    tbValidator(
      'query',
      Type.Object({
        device: Type.Optional(Type.String({ format: 'uuid' })),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        provider: Type.Optional(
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
        search: Type.Optional(Type.String()),
        session__user: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/',
    tbValidator('param', Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rac/connection_tokens/:connection_token_uuid/',
    tbValidator('param', Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rac/connection_tokens/:connection_token_uuid/',
    tbValidator('param', Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rac/connection_tokens/:connection_token_uuid/',
    tbValidator('param', Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/used_by/',
    tbValidator('param', Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/devices/',
    tbValidator(
      'query',
      Type.Object({
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        provider: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
