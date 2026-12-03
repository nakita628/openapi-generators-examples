import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostEventTriggerRequestSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventTriggers: t.procedure
    .input(
      type({
        'baseObject?': 'string',
        'eventTypeName?': 'string',
        'active?': 'string',
        'start?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventTriggers: t.procedure.input(PostEventTriggerRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsEventTriggersId: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEventsEventTriggersId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'active?': type('boolean').describe('The status of the trigger.'),
        'condition?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'The JEXL expression to be evaluated against object changes. See above for more information and an example.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the trigger.'),
        'eventType?': type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description for the event type.'),
          'displayName?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
            .describe('The display name for the event type.'),
        }).describe('The type of events to be triggered.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventTriggersId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
