import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeIdSchema,
  AttributeRestSearchFilterSchema,
  AttributeValueSchema,
  EventIdSchema,
  NullableTimestampSchema,
  SightingIdSchema,
  SightingSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sightingsRouter = t.router({
  getSightingsIndexEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(type(SightingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAdd: t.procedure
    .input(
      type({
        'values?': type(AttributeValueSchema).array(),
        'timestamp?': NullableTimestampSchema,
        'filters?': AttributeRestSearchFilterSchema,
      }),
    )
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAddAttributeId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsDeleteSightingId: t.procedure
    .input(type({ sightingId: SightingIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
