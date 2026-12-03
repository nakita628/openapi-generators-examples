import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TokensPartnerOfferClaimRequestSchema } from '../components'

export const tokensHandler = new Hono()
  .post('/Tokens/Partner/ForceDropsRepair/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Tokens/Partner/ClaimOffer/',
    sValidator('json', TokensPartnerOfferClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId/',
    sValidator(
      'param',
      z.object({
        partnerApplicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Partner/History/:partnerApplicationId/:targetBnetMembershipId/',
    sValidator(
      'param',
      z.object({
        partnerApplicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/Application/:partnerApplicationId/',
    sValidator(
      'param',
      z.object({
        partnerApplicationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForUser/:membershipId/',
    sValidator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType/',
    sValidator(
      'param',
      z.object({
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Tokens/Rewards/BungieRewards/', (c) => { throw new Error('Not implemented') })
