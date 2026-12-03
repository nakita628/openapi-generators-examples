import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

const t = initTRPC.create()

export const teamProfileGetRouter = t.router({
  getTeamProfileGet: t.procedure
    .input(type({ token: 'string', 'visibility?': 'string' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        profile: type({
          fields: type(ObjsTeamProfileFieldSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('Schema for successful response from team.profile.get method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
