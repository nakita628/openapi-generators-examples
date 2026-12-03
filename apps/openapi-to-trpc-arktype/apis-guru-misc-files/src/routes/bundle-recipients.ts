import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BundleRecipientEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleRecipientsRouter = t.router({
  getBundleRecipients: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        bundle_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BundleRecipientEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundleRecipients: t.procedure.output(BundleRecipientEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
