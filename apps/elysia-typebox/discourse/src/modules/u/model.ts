import { t, type UnwrapSchema } from 'elysia'

export const UModel = {
  updateAvatarParams: t.Object({ username: t.String() }),
  updateAvatarBody: t.Union([
    t.Object({
      type: t.Optional(
        t.UnionEnum(['uploaded', 'custom', 'gravatar', 'current'], { default: undefined }),
      ),
    }),
    t.Object({ type: t.Optional(t.Literal('associated_account')) }),
    t.Object({ type: t.Optional(t.Literal('system')) }),
  ]),
  updateAvatarResponse200: t.Object(
    { success: t.String({ example: 'OK' }) },
    { additionalProperties: false },
  ),
  updateEmailParams: t.Object({ username: t.String() }),
  updateEmailBody: t.Object(
    { email: t.String({ format: 'email' }) },
    { additionalProperties: false },
  ),
  updateUsernameParams: t.Object({ username: t.String() }),
  updateUsernameBody: t.Object({ new_username: t.String() }, { additionalProperties: false }),
  getUserEmailsParams: t.Object({ username: t.String() }),
  getUserEmailsResponse200: t.Object(
    {
      email: t.String(),
      secondary_emails: t.Array(t.Unknown()),
      unconfirmed_emails: t.Array(t.Unknown()),
      associated_accounts: t.Array(t.Unknown()),
    },
    { additionalProperties: false },
  ),
} as const

export type UModel = { [k in keyof typeof UModel]: UnwrapSchema<(typeof UModel)[k]> }
