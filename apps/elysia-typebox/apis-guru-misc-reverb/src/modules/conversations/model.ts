import { t, type UnwrapSchema } from 'elysia'

export const ConversationsModel = {
  postConversationsByConversation_idOfferParams: t.Object({ conversation_id: t.String() }),
  postConversationsByConversation_idOfferBody: t.Object({
    message: t.Optional(t.String({ description: 'Message to include with counter offer' })),
    price: t.String({ description: 'Offer price' }),
    shipping_price: t.Optional(t.String({ description: 'Shipping price (sellers only)' })),
  }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
