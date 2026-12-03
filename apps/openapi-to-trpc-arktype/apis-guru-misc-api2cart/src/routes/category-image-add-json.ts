import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryImageAddJsonRouter = t.router({
  postCategoryImageAddJson: t.procedure
    .input(
      type({
        category_id: 'string',
        image_name: 'string',
        url: 'string',
        'label?': 'string',
        'mime?': 'string',
        type: "'base' | 'thumbnail'",
        'position?': 'number.integer',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'image_path?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
