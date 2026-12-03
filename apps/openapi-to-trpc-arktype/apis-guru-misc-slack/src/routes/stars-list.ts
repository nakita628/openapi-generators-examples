import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  getStarsList: t.procedure
    .input(
      type({
        'token?': 'string',
        'count?': 'string',
        'page?': 'string',
        'cursor?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        items: 'unknown[]',
        ok: DefsOkTrueSchema,
        'paging?': ObjsPagingSchema,
        '+': 'reject',
      }).describe('Schema for successful response from stars.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
