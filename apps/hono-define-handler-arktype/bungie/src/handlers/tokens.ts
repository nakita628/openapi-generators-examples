import { Hono } from 'hono'
import {
  postTokensPartnerForceDropsRepairIndexHandler,
  postTokensPartnerClaimOfferIndexHandler,
  postTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexHandler,
  getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexHandler,
  getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexHandler,
  getTokensRewardsGetRewardsForUserMembershipIdIndexHandler,
  getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexHandler,
  getTokensRewardsBungieRewardsIndexHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .post(
    '/Tokens/Partner/ForceDropsRepair/',
    postTokensPartnerForceDropsRepairIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Tokens/Partner/ClaimOffer/',
    postTokensPartnerClaimOfferIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId/',
    postTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Tokens/Partner/History/:partnerApplicationId/:targetBnetMembershipId/',
    getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/Application/:partnerApplicationId/',
    getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Tokens/Rewards/GetRewardsForUser/:membershipId/',
    getTokensRewardsGetRewardsForUserMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType/',
    getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Tokens/Rewards/BungieRewards/',
    getTokensRewardsBungieRewardsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
