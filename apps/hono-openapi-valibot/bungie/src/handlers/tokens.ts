import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TokensPartnerOfferClaimRequestSchema,
  BooleanResponse,
  CEListOfPartnerOfferSkuHistoryResponseResponse,
  TokensPartnerRewardHistoryResponseResponse,
  DictionaryOfstringAndBungieRewardDisplayResponse,
} from '../components'

export const tokensHandler = new Hono()
  .post(
    '/Tokens/Partner/ForceDropsRepair/',
    describeRoute({
      tags: ['Tokens'],
      description:
        'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
      operationId: 'Tokens.ForceDropsRepair',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Tokens/Partner/ClaimOffer/',
    describeRoute({
      tags: ['Tokens'],
      description: 'Claim a partner offer as the authenticated user.',
      operationId: 'Tokens.ClaimPartnerOffer',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    }),
    validator('json', TokensPartnerOfferClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId/',
    describeRoute({
      tags: ['Tokens'],
      description:
        'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
      operationId: 'Tokens.ApplyMissingPartnerOffersWithoutClaim',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    }),
    validator(
      'param',
      v.object({
        partnerApplicationId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetBnetMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Partner/History/:partnerApplicationId/:targetBnetMembershipId/',
    describeRoute({
      tags: ['Tokens'],
      description:
        'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
      operationId: 'Tokens.GetPartnerOfferSkuHistory',
      responses: { '200': CEListOfPartnerOfferSkuHistoryResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    }),
    validator(
      'param',
      v.object({
        partnerApplicationId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetBnetMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/Application/:partnerApplicationId/',
    describeRoute({
      tags: ['Tokens'],
      description:
        'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
      operationId: 'Tokens.GetPartnerRewardHistory',
      responses: { '200': TokensPartnerRewardHistoryResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    }),
    validator(
      'param',
      v.object({
        partnerApplicationId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        targetBnetMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForUser/:membershipId/',
    describeRoute({
      tags: ['Tokens'],
      description: 'Returns the bungie rewards for the targeted user.',
      operationId: 'Tokens.GetBungieRewardsForUser',
      responses: { '200': DictionaryOfstringAndBungieRewardDisplayResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
    }),
    validator(
      'param',
      v.object({
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType/',
    describeRoute({
      tags: ['Tokens'],
      description:
        'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
      operationId: 'Tokens.GetBungieRewardsForPlatformUser',
      responses: { '200': DictionaryOfstringAndBungieRewardDisplayResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
    }),
    validator(
      'param',
      v.object({
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/BungieRewards/',
    describeRoute({
      tags: ['Tokens'],
      description: 'Returns a list of the current bungie rewards',
      operationId: 'Tokens.GetBungieRewardsList',
      responses: { '200': DictionaryOfstringAndBungieRewardDisplayResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
