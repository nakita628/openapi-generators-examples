import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
} from '../components'

export const tokensHandler = new Hono()
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
      operationId: 'Tokens.ApplyMissingPartnerOffersWithoutClaim',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.boolean().exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['PartnerOfferGrant'] }],
      tags: ['Tokens'],
    }),
    validator(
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
  .post(
    '/Tokens/Partner/ClaimOffer/',
    describeRoute({
      deprecated: false,
      description: 'Claim a partner offer as the authenticated user.',
      operationId: 'Tokens.ClaimPartnerOffer',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.boolean().exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['PartnerOfferGrant'] }],
      tags: ['Tokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Tokens/Partner/ForceDropsRepair/',
    describeRoute({
      deprecated: false,
      description:
        'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
      operationId: 'Tokens.ForceDropsRepair',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.boolean().exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['PartnerOfferGrant'] }],
      tags: ['Tokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Partner/History/:partnerApplicationId/:targetBnetMembershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
      operationId: 'Tokens.GetPartnerOfferSkuHistory',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.array(TokensPartnerOfferSkuHistoryResponseSchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['PartnerOfferGrant'] }],
      tags: ['Tokens'],
    }),
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
      operationId: 'Tokens.GetPartnerRewardHistory',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: TokensPartnerRewardHistoryResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['PartnerOfferGrant'] }],
      tags: ['Tokens'],
    }),
    validator(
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
    '/Tokens/Rewards/BungieRewards/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of the current bungie rewards',
      operationId: 'Tokens.GetBungieRewardsList',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Tokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType/',
    describeRoute({
      deprecated: false,
      description:
        'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
      operationId: 'Tokens.GetBungieRewardsForPlatformUser',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
      tags: ['Tokens'],
    }),
    validator(
      'param',
      z.object({
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Tokens/Rewards/GetRewardsForUser/:membershipId/',
    describeRoute({
      deprecated: false,
      description: 'Returns the bungie rewards for the targeted user.',
      operationId: 'Tokens.GetBungieRewardsForUser',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
      tags: ['Tokens'],
    }),
    validator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
