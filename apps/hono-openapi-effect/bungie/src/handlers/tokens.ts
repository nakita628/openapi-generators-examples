import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
    validator('json', Schema.toStandardSchemaV1(TokensPartnerOfferClaimRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partnerApplicationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          targetBnetMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partnerApplicationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          targetBnetMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partnerApplicationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          targetBnetMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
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
