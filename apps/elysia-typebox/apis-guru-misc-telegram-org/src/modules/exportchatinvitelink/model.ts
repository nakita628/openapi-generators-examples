import { t, type UnwrapSchema } from 'elysia'

export const ExportchatinvitelinkModel = {
  postExportChatInviteLinkBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
  }),
  postExportChatInviteLinkResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.String(),
  }),
} as const

export type ExportchatinvitelinkModel = {
  [k in keyof typeof ExportchatinvitelinkModel]: UnwrapSchema<(typeof ExportchatinvitelinkModel)[k]>
}
