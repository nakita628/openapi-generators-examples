import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsHubList: t.procedure
    .output(
      type({
        'apps?': type(
          type({
            id: 'number',
            app_id: 'number',
            summary: 'string',
            apps: 'string[]',
            approved: 'boolean',
            votes: 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ app: type({ summary: 'string', value: 'unknown' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetRawId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ app: type({ summary: 'string', value: 'unknown' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
