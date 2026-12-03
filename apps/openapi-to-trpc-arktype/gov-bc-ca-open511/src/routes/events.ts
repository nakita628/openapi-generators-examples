import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'format?': "'json' | 'xml'",
        'status?': "'ALL' | 'ACTIVE' | 'ARCHIVED'",
        'severity?': 'string',
        'jurisdiction?': 'string',
        'event_type?':
          "'CONSTRUCTION' | 'SPECIAL_EVENT' | 'INCIDENT' | 'WEATHER_CONDITION' | 'ROAD_CONDITION'",
        'created?': 'string',
        'updated?': 'string',
        'road_name?': 'string',
        'area_id?': 'string',
        'bbox?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
