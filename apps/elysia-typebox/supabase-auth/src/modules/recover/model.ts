import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const RecoverModel = {
  postRecoverBody: t.Object({
    email: t.String({ format: 'email' }),
    code_challenge: t.Optional(t.String()),
    code_challenge_method: t.Optional(t.UnionEnum(['plain', 's256'], { default: undefined })),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postRecoverResponse200: t.Object({}),
  postRecoverResponse429: t.Object({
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

export type RecoverModel = {
  [k in keyof typeof RecoverModel]: UnwrapSchema<(typeof RecoverModel)[k]>
}
