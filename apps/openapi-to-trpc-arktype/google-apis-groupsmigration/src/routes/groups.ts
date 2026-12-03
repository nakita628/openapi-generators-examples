import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupsSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  postGroupsV1GroupsGroupIdArchive: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        groupId: 'string',
      }),
    )
    .output(GroupsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
