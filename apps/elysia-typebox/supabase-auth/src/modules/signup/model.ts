import { t, type UnwrapSchema } from 'elysia'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../../components/schemas'

export const SignupModel = {
  postSignupBody: t.Object({
    email: t.Optional(t.String({ format: 'email' })),
    phone: t.Optional(t.String()),
    channel: t.Optional(t.UnionEnum(['sms', 'whatsapp'], { default: undefined })),
    password: t.Optional(t.String()),
    data: t.Optional(t.Object({})),
    code_challenge: t.Optional(t.String()),
    code_challenge_method: t.Optional(t.UnionEnum(['plain', 's256'], { default: undefined })),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postSignupResponse200: t.Union([AccessTokenResponseSchemaSchema, UserSchemaSchema]),
  postSignupResponse429: t.Object({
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

export type SignupModel = { [k in keyof typeof SignupModel]: UnwrapSchema<(typeof SignupModel)[k]> }
