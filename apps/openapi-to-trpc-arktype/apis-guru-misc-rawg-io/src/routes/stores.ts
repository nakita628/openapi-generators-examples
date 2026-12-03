import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoreSchema, StoreSingleSchema } from '../components'

const t = initTRPC.create()

export const storesRouter = t.router({
  getStores: t.procedure
    .input(
      type({ 'ordering?': 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(StoreSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(StoreSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
