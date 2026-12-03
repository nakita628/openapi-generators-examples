import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditEventSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  EventTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'event_type?': EventTypesSchema,
        'date_from?': 'string',
        'date_to?': 'string',
        'search_text?': 'string',
        'page?': 'string',
        'size?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(AuditRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsEvents: t.procedure.output(AuditEventTypesRespSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
