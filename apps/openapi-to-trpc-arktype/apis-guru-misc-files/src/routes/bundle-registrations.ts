import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BundleRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleRegistrationsRouter = t.router({
  getBundleRegistrations: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bundle_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BundleRegistrationEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
