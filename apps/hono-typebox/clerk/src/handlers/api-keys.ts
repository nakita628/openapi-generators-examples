import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String({ minLength: 3, default: 'api_key' })),
        subject: Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
        include_invalid: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '10',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        offset: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '0',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    tbValidator(
      'json',
      Type.Object(
        {
          type: Type.Optional(Type.String({ minLength: 3, maxLength: 25, default: 'api_key' })),
          name: Type.String({ pattern: '^(\\S(.*\\S)?)?$', minLength: 3 }),
          description: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          subject: Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
          claims: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
          scopes: Type.Optional(Type.Array(Type.String(), { default: [] })),
          created_by: Type.Optional(
            Type.Union([Type.String({ pattern: '^user_\\w{27}$' }), Type.Null()]),
          ),
          seconds_until_expiration: Type.Optional(
            Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2147483647 }), Type.Null()]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    tbValidator(
      'param',
      Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    tbValidator(
      'param',
      Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    tbValidator(
      'param',
      Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          claims: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
          scopes: Type.Optional(Type.Array(Type.String())),
          description: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          subject: Type.Optional(Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' })),
          seconds_until_expiration: Type.Optional(
            Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2147483647 }), Type.Null()]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    tbValidator(
      'param',
      Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    tbValidator(
      'param',
      Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { revocation_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    tbValidator('json', Type.Object({ secret: Type.String() }, { additionalProperties: false })),
    (c) => { throw new Error('Not implemented') },
  )
