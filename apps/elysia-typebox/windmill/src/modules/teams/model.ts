import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  sendMessageToConversationBody: t.Object({
    conversation_id: t.String({ description: 'The ID of the Teams conversation/activity' }),
    success: t.Optional(
      t.Boolean({ description: 'Used for styling the card conditionally', default: true }),
    ),
    text: t.String({ description: 'The message text to be sent in the Teams card' }),
    card_block: t.Optional(
      t.Object({}, { description: 'The card block to be sent in the Teams card' }),
    ),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
