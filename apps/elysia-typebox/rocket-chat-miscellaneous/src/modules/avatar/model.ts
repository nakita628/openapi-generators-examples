import { t, type UnwrapSchema } from 'elysia'

export const AvatarModel = {
  getAvatarContactContactIdParams: t.Object({ contactId: t.String() }),
  getAvatarContactContactIdQuery: t.Object({
    rc_uid: t.Optional(t.String()),
    rc_token: t.Optional(t.String()),
    format: t.Optional(t.String({ example: 'png' })),
  }),
} as const

export type AvatarModel = { [k in keyof typeof AvatarModel]: UnwrapSchema<(typeof AvatarModel)[k]> }
