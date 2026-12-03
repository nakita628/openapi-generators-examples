import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionIDsSchema, ListSourceServerActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListSourceServerActionsRouter = t.router({
  postListSourceServerActions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'actionIDs?': type(ActionIDsSchema).and(
            type('unknown').describe(
              'Action IDs to filter source server post migration custom actions by.',
            ),
          ),
        }).describe('Source server post migration custom action filters.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Source server ID.'),
      }),
    )
    .output(ListSourceServerActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
