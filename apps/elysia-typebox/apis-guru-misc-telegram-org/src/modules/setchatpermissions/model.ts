import { t, type UnwrapSchema } from 'elysia'
import { ChatPermissionsSchema } from '../../components/schemas'

export const SetchatpermissionsModel = {
  postSetChatPermissionsBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
    }),
    permissions: ChatPermissionsSchema,
  }),
  postSetChatPermissionsResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchatpermissionsModel = {
  [k in keyof typeof SetchatpermissionsModel]: UnwrapSchema<(typeof SetchatpermissionsModel)[k]>
}
