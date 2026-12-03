import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionIDsSchema, ListTemplateActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTemplateActionsRouter = t.router({
  postListTemplateActions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'actionIDs?': type(ActionIDsSchema).and(
            type('unknown').describe(
              'Action IDs to filter template post migration custom actions by.',
            ),
          ),
        }).describe('Template post migration custom action filters.'),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Launch configuration template ID.'),
      }),
    )
    .output(ListTemplateActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
