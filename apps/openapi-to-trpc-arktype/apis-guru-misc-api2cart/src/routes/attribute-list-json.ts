import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseAttributeListSchema } from '../components'

const t = initTRPC.create()

export const attributeListJsonRouter = t.router({
  getAttributeListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'type?': 'string',
        'attribute_ids?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
        'visible?': 'boolean',
        'required?': 'boolean',
        'system?': 'boolean',
      }),
    )
    .output(ModelResponseAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
