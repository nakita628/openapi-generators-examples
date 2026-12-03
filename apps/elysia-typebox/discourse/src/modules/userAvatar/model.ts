import { t, type UnwrapSchema } from 'elysia'

export const UserAvatarModel = {
  refreshGravatarParams: t.Object({ username: t.String() }),
  refreshGravatarResponse200: t.Object(
    {
      gravatar_upload_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
      gravatar_avatar_template: t.Union([t.String(), t.Null()]),
    },
    { additionalProperties: false },
  ),
} as const

export type UserAvatarModel = {
  [k in keyof typeof UserAvatarModel]: UnwrapSchema<(typeof UserAvatarModel)[k]>
}
