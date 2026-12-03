import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BundleDownloadEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleDownloadsRouter = t.router({
  getBundleDownloads: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'bundle_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bundle_registration_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BundleDownloadEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
