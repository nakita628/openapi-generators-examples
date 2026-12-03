import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WalletPassInstallUrlSchema, WalletPassRedeemResponseSchema } from '../components'

const t = initTRPC.create()

export const walletRouter = t.router({
  getWalletPassesPassIdInstallUrlContactId: t.procedure
    .input(type({ passId: 'string.uuid', contactId: 'string', 'byExtId?': 'boolean' }))
    .output(WalletPassInstallUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletPassesInstallationIdRedeem: t.procedure
    .input(
      type({
        installationId: 'string.uuid',
        'amountSpent?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
          ),
        'customData?': type({ '[string]': 'unknown' }).describe(
          "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
        ),
        'eventTag?': type('string').describe(
          'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
        ),
        'location?': type('string').describe(
          'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
        ),
      }),
    )
    .output(WalletPassRedeemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
