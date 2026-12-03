import { t, type UnwrapSchema } from 'elysia'

export const InboxModel = {
  inboxUsernameParams: t.Object({ username: t.String({ example: 'someplayer' }) }),
  inboxUsernameBody: t.Object({ text: t.String({ example: 'Thank you for the game!' }) }),
} as const

export type InboxModel = { [k in keyof typeof InboxModel]: UnwrapSchema<(typeof InboxModel)[k]> }
