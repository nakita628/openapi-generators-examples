import { t, type UnwrapSchema } from 'elysia'

export const SetchatadministratorcustomtitleModel = {
  postSetChatAdministratorCustomTitleBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
    }),
    custom_title: t.String({
      description: 'New custom title for the administrator; 0-16 characters, emoji are not allowed',
    }),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postSetChatAdministratorCustomTitleResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchatadministratorcustomtitleModel = {
  [k in keyof typeof SetchatadministratorcustomtitleModel]: UnwrapSchema<
    (typeof SetchatadministratorcustomtitleModel)[k]
  >
}
