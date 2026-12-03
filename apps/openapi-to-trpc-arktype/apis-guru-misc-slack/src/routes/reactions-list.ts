import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  getReactionsList: t.procedure
    .input(
      type({
        token: 'string',
        'user?': 'string',
        'full?': 'boolean',
        'count?': 'number.integer',
        'page?': 'number.integer',
        'cursor?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(
      type({
        items: 'unknown[]',
        ok: DefsOkTrueSchema,
        'paging?': ObjsPagingSchema,
        'response_metadata?': ObjsResponseMetadataSchema,
        '+': 'reject',
      }).describe('Schema for successful response from reactions.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
