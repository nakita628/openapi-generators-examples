import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelTypeSchema,
  ConversationIdSchema,
  LegIdSchema,
  LegStateSchema,
  PageSizeSchema,
  RecordIndexSchema,
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
} from '../components'

const t = initTRPC.create()

export const legsRouter = t.router({
  getLegs: t.procedure
    .output(
      type({
        _embedded: type({
          legs: type(
            type({
              '_embedded?': type({}),
              '_links?': type({}),
              'conversation_uuid?': ConversationIdSchema,
              'from?': type({}),
              'start_end?': TimestampLegEndTimeSchema,
              'start_time?': TimestampLegStartTimeSchema,
              'state?': LegStateSchema,
              'to?': type({}),
              'type?': ChannelTypeSchema,
              uuid: LegIdSchema,
              name: 'unknown',
              href: 'unknown',
            }),
          ).array(),
        }).describe(
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
        ),
        _links: type({ self: type({ 'href?': 'string' }) }),
        count: type('number').describe('The total number of records returned by your request.'),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }).describe('List Legs Response Payload Object'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegsLegId: t.procedure
    .input(type({ leg_id: 'string' }))
    .output(type({}).describe('Empty JSON payload'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
