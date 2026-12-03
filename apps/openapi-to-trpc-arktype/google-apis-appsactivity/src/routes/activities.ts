import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListActivitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const activitiesRouter = t.router({
  getActivities: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'drive.ancestorId?': 'string',
        'drive.fileId?': 'string',
        'groupingStrategy?': "'driveUi' | 'none'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'source?': 'string',
        'userId?': 'string',
      }),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
