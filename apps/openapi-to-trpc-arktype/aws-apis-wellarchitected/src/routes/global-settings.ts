import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const globalSettingsRouter = t.router({
  patchGlobalSettings: t.procedure
    .input(
      type({
        'OrganizationSharingStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'The status of organization sharing settings.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
