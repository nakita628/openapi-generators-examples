import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const MagiclinkModel = {
  postMagiclinkBody: t.Object({
    email: t.String({ format: 'email' }),
    data: t.Optional(t.Object({})),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postMagiclinkResponse200: t.Object({}),
  postMagiclinkResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
} as const

export type MagiclinkModel = {
  [k in keyof typeof MagiclinkModel]: UnwrapSchema<(typeof MagiclinkModel)[k]>
}
