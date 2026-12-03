import { t } from 'elysia'

export const PaginationPageParamsSchema = t.Integer({
  maximum: 9007199254740991,
  example: 2,
  default: 1,
})

export const PaginationLimitParamsSchema = t.Integer({ maximum: 30, example: 15, default: 10 })

export const EventIdParamsSchema = t.String({
  format: 'uuid',
  example: 'dad4bce8-f5cb-4078-a211-995864315e39',
})

export const StartDateParamsSchema = t.Date({ example: '2023-02-23' })

export const EndDateParamsSchema = t.Date({ example: '2023-04-18' })

export const TicketIdParamsSchema = t.String({
  format: 'uuid',
  example: 'a54a57ca-36f8-421b-a6b4-2e8f26858a4c',
})
