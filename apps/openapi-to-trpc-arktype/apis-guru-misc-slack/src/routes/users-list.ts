import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersListRouter = t.router({
  getUsersList: t.procedure
    .input(
      type({
        'token?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'include_locale?': 'boolean',
      }),
    )
    .output(
      type({
        cache_ts: 'number.integer',
        members: type(type(ObjsUserSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        'response_metadata?': ObjsResponseMetadataSchema,
        '+': 'reject',
      }).describe('Schema for successful response from users.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
