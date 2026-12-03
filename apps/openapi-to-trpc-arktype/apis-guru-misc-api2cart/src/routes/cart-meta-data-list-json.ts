import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCartMetaDataListSchema } from '../components'

const t = initTRPC.create()

export const cartMetaDataListJsonRouter = t.router({
  getCartMetaDataListJson: t.procedure
    .input(
      type({
        entity_id: 'string',
        'entity?': 'string',
        'store_id?': 'string',
        'key?': 'string',
        'count?': 'number.integer',
        'page_cursor?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseCartMetaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
