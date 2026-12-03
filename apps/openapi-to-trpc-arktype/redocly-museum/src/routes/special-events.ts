import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventDatesSchema,
  EventDescriptionSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventCollectionSchema,
  SpecialEventSchema,
} from '../components'

const t = initTRPC.create()

export const specialEventsRouter = t.router({
  getSpecialEvents: t.procedure
    .input(
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer <= 30',
      }),
    )
    .output(SpecialEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpecialEvents: t.procedure
    .input(SpecialEventSchema)
    .output(SpecialEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecialEventsEventId: t.procedure
    .input(type({ eventId: 'string.uuid' }))
    .output(SpecialEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpecialEventsEventId: t.procedure.input(type({ eventId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSpecialEventsEventId: t.procedure
    .input(
      type({
        eventId: 'string.uuid',
        'name?': EventNameSchema,
        'location?': EventLocationSchema,
        'eventDescription?': EventDescriptionSchema,
        'dates?': EventDatesSchema,
        'price?': EventPriceSchema,
      }),
    )
    .output(SpecialEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
