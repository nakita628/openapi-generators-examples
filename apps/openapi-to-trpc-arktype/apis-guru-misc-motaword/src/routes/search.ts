import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        query: 'string',
        'include[]?': type("'projects' | 'documents' | 'strings'").array(),
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SearchEverywhereResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchDocumentsReindex: t.procedure.output(AsyncOperationStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchDocumentsReindexStatus: t.procedure
    .input(type({ async_request_key: 'string' }))
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
