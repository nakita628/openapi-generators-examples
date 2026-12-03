import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MarketplaceNoteSchema } from '../components'

const t = initTRPC.create()

export const privateauctionRouter = t.router({
  postPrivateauctionPrivateAuctionIdUpdateproposal: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        privateAuctionId: 'string',
        'externalDealId?': type('string').describe('The externalDealId of the deal to be updated.'),
        'note?': MarketplaceNoteSchema.describe('Optional note to be added.'),
        'proposalRevisionNumber?': type('string').describe(
          'The current revision number of the proposal to be updated.',
        ),
        'updateAction?': type('string').describe(
          'The proposed action on the private auction proposal.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
