import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        resource: 'string',
        'sync?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'action' | 'change' | 'change.action' | 'change.added_value' | 'change.field' | 'change.new_value' | 'change.removed_value' | 'created_at' | 'parent' | 'parent.name' | 'resource' | 'resource.name' | 'type' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(
      type({
        'data?': type(EventResponseSchema).array(),
        'sync?': type('string').describe(
          'A sync token to be used with the next call to the /events endpoint.',
        ),
        'has_more?': type('boolean').describe('Indicates whether there are more events to pull.'),
      }).describe(
        'The full record for all events that have occurred since the sync token was created.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
