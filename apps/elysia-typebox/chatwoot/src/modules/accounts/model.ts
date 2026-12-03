import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  getConversationMessagesParams: t.Object({
    account_id: t.Integer({ maximum: 9007199254740991 }),
    conversation_id: t.Number(),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
