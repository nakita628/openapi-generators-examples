import { t, type UnwrapSchema } from 'elysia'
import { JWTTemplateSchema } from '../../components/schemas'

export const JwtTemplatesModel = {
  ListJWTTemplatesQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  ListJWTTemplatesResponse200: t.Array(JWTTemplateSchema),
  CreateJWTTemplateBody: t.Object({
    name: t.String({ description: 'JWT template name' }),
    claims: t.Object({}, { description: 'JWT template claims in JSON format' }),
    lifetime: t.Optional(
      t.Union([
        t.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
        t.Null(),
      ]),
    ),
    allowed_clock_skew: t.Optional(
      t.Union([
        t.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
        t.Null(),
      ]),
    ),
    custom_signing_key: t.Optional(
      t.Boolean({
        description: 'Whether a custom signing key/algorithm is also provided for this template',
      }),
    ),
    signing_algorithm: t.Optional(
      t.Union([
        t.String({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
        t.Null(),
      ]),
    ),
    signing_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetJWTTemplateParams: t.Object({ template_id: t.String() }),
  DeleteJWTTemplateParams: t.Object({ template_id: t.String() }),
  UpdateJWTTemplateParams: t.Object({ template_id: t.String() }),
  UpdateJWTTemplateBody: t.Object({
    name: t.String({ description: 'JWT template name' }),
    claims: t.Object({}, { description: 'JWT template claims in JSON format' }),
    lifetime: t.Optional(
      t.Union([
        t.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
        t.Null(),
      ]),
    ),
    allowed_clock_skew: t.Optional(
      t.Union([
        t.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
        t.Null(),
      ]),
    ),
    custom_signing_key: t.Optional(
      t.Boolean({
        description: 'Whether a custom signing key/algorithm is also provided for this template',
      }),
    ),
    signing_algorithm: t.Optional(
      t.Union([
        t.String({
          description:
            'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
        t.Null(),
      ]),
    ),
    signing_key: t.Optional(
      t.Union([
        t.String({
          description:
            'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type JwtTemplatesModel = {
  [k in keyof typeof JwtTemplatesModel]: UnwrapSchema<(typeof JwtTemplatesModel)[k]>
}
