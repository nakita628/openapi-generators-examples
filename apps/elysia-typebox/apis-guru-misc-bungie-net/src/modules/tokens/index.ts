import { Elysia, t } from 'elysia'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensApplyMissingPartnerOffersWithoutClaimParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        description:
          'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
        operationId: 'Tokens.ApplyMissingPartnerOffersWithoutClaim',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .post('/Tokens/Partner/ClaimOffer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tokens'],
      description: 'Claim a partner offer as the authenticated user.',
      operationId: 'Tokens.ClaimPartnerOffer',
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    },
  })
  .post('/Tokens/Partner/ForceDropsRepair', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tokens'],
      description:
        'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
      operationId: 'Tokens.ForceDropsRepair',
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    },
  })
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/:targetBnetMembershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetPartnerOfferSkuHistoryParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
        operationId: 'Tokens.GetPartnerOfferSkuHistory',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/Application/:partnerApplicationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetPartnerRewardHistoryParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
        operationId: 'Tokens.GetPartnerRewardHistory',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .get('/Tokens/Rewards/BungieRewards', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tokens'],
      description: 'Returns a list of the current bungie rewards',
      operationId: 'Tokens.GetBungieRewardsList',
    },
  })
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetBungieRewardsForPlatformUserParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
        operationId: 'Tokens.GetBungieRewardsForPlatformUser',
        security: [{ oauth2: ['ReadAndApplyTokens'] }],
      },
    },
  )
  .get('/Tokens/Rewards/GetRewardsForUser/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.TokensGetBungieRewardsForUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tokens'],
      description: 'Returns the bungie rewards for the targeted user.',
      operationId: 'Tokens.GetBungieRewardsForUser',
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
    },
  })
