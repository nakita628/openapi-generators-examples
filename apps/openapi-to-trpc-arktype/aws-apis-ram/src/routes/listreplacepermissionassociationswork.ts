import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListReplacePermissionAssociationsWorkResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const listreplacepermissionassociationsworkRouter = t.router({
  postListreplacepermissionassociationswork: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'workIds?': type(StringSchema)
          .array()
          .describe(
            'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
          ),
        'status?': type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'").describe(
          'Specifies that you want to see only the details about requests with a status that matches this value.',
        ),
      }),
    )
    .output(ListReplacePermissionAssociationsWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
