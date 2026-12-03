import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': 'boolean',
        'limit?': 'number.integer',
        'populate?': 'string',
        'results_only?': 'boolean',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': 'number',
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'topic.resource_type?': EventTopicResourceTypeSchema,
        'topic.action?': EventTopicActionSchema,
        'topic.resource?': IdReadOnlySchema,
        'time_event?': TimeExpireSchema,
        'time_expire?': TimeExpireSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
