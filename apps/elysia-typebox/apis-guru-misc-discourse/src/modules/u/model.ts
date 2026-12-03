import { t, type UnwrapSchema } from 'elysia'

export const UModel = {
  getUserEmailsParams: t.Object({ username: t.String() }),
  getUserEmailsResponse200: t.Object(
    {
      associated_accounts: t.Array(t.Unknown()),
      email: t.String(),
      secondary_emails: t.Array(t.Unknown()),
      unconfirmed_emails: t.Array(t.Unknown()),
    },
    { additionalProperties: false },
  ),
  updateAvatarParams: t.Object({ username: t.String() }),
  updateAvatarBody: t.Object(
    {
      type: t.UnionEnum(['uploaded', 'custom', 'gravatar', 'system'], { default: undefined }),
      upload_id: t.Integer({ maximum: 9007199254740991 }),
    },
    { additionalProperties: false },
  ),
  updateAvatarResponse200: t.Object(
    { success: t.String({ examples: ['OK'] }) },
    { additionalProperties: false },
  ),
  updateEmailParams: t.Object({ username: t.String() }),
  updateEmailBody: t.Object(
    { email: t.String({ format: 'email' }) },
    { additionalProperties: false },
  ),
  updateUsernameParams: t.Object({ username: t.String() }),
  updateUsernameBody: t.Object({ new_username: t.String() }, { additionalProperties: false }),
} as const

export type UModel = { [k in keyof typeof UModel]: UnwrapSchema<(typeof UModel)[k]> }
