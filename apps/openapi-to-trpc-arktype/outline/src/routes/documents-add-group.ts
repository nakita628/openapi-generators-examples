import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const documentsAddGroupRouter = t.router({
  postDocumentsAddGroup: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        groupId: 'string.uuid',
        'permission?': PermissionSchema,
      }),
    )
    .output(
      type({
        'data?': type({ 'groupMemberships?': type(CollectionGroupMembershipSchema).array() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
