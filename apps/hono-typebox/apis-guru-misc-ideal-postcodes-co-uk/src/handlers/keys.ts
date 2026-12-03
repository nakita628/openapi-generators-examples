import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApiKeyParamSchema,
  ConfigNewParamSchema,
  ConfigParamSchema,
  ConfigUpdateParamSchema,
  LicenseeEditableSchema,
  LicenseeParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

export const keysHandler = new Hono()
  .get('/keys/:key', tbValidator('param', Type.Object({ key: ApiKeyParamSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:key/configs',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    tbValidator('json', ConfigNewParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    tbValidator('json', ConfigUpdateParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator(
      'query',
      Type.Object({
        starting_after: Type.Optional(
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
        user_token: Type.Optional(UserTokenParamSchema),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    tbValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    tbValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    tbValidator('query', Type.Object({ user_token: Type.Optional(UserTokenParamSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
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
        end: Type.Optional(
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
        licensee: Type.Optional(LicenseeParamSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    tbValidator('param', Type.Object({ key: ApiKeyParamSchema })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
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
        end: Type.Optional(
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
        tags: Type.Optional(TagsParamSchema),
        licensee: Type.Optional(LicenseeParamSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
