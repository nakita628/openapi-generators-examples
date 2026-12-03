import { t, type UnwrapSchema } from 'elysia'

export const TicketsModel = {
  getTicketCodeParams: t.Object({
    ticketId: t.String({ format: 'uuid', example: 'a54a57ca-36f8-421b-a6b4-2e8f26858a4c' }),
  }),
} as const

export type TicketsModel = {
  [k in keyof typeof TicketsModel]: UnwrapSchema<(typeof TicketsModel)[k]>
}
