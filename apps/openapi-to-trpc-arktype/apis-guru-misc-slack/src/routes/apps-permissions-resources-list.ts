import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsResourcesListRouter = t.router({
  getAppsPermissionsResourcesList: t.procedure
    .input(type({ token: 'string', 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        resources: type(type({ 'id?': 'string', 'type?': 'string' })).array(),
        'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
        '+': 'delete',
      }).describe('Schema for successful response apps.permissions.resources.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
