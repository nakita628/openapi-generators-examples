import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionGroupMembershipSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsAddGroupRouter = t.router({
  postCollectionsAddGroup: t.procedure
    .input(type({ id: 'string.uuid', groupId: 'string.uuid', 'permission?': PermissionSchema }))
    .output(
      type({
        'data?': type({
          'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
