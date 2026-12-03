import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const jwtTemplatesHandler = new Hono()
  .get(
    '/jwt_templates',
    tbValidator(
      'query',
      Type.Object({
        paginated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jwt_templates',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'JWT template name' }),
        claims: Type.Object({}, { description: 'JWT template claims in JSON format' }),
        lifetime: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
            Type.Null(),
          ]),
        ),
        allowed_clock_skew: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
            Type.Null(),
          ]),
        ),
        custom_signing_key: Type.Optional(
          Type.Boolean({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          }),
        ),
        signing_algorithm: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
            Type.Null(),
          ]),
        ),
        signing_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jwt_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jwt_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/jwt_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'JWT template name' }),
        claims: Type.Object({}, { description: 'JWT template claims in JSON format' }),
        lifetime: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
            Type.Null(),
          ]),
        ),
        allowed_clock_skew: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
            Type.Null(),
          ]),
        ),
        custom_signing_key: Type.Optional(
          Type.Boolean({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          }),
        ),
        signing_algorithm: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
            Type.Null(),
          ]),
        ),
        signing_key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
