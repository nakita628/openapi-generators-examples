import { t, type UnwrapSchema } from 'elysia'

export const SignUpsModel = {
  GetSignUpParams: t.Object({ id: t.String() }),
  UpdateSignUpParams: t.Object({ id: t.String() }),
  UpdateSignUpBody: t.Object({
    external_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        }),
        t.Null(),
      ]),
    ),
    custom_action: t.Optional(
      t.Union([
        t.Boolean({ description: 'If true, the sign-up will be marked as a custom action.' }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type SignUpsModel = {
  [k in keyof typeof SignUpsModel]: UnwrapSchema<(typeof SignUpsModel)[k]>
}
