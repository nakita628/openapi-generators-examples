import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  createTicketQuery: t.Object({ client_id: t.String() }),
  createTicketBody: t.Object({ message: t.Optional(t.String()) }),
  showTicketParams: t.Object({ ticket_id: t.String() }),
  exchangeTicketParams: t.Object({ ticket_id: t.String() }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
