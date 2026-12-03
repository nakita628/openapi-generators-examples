import { t, type UnwrapSchema } from 'elysia'
import {
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
} from '../../components/schemas'

export const TokensModel = {
  TokensForceDropsRepairResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensClaimPartnerOfferResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensApplyMissingPartnerOffersWithoutClaimParams: t.Object({
    partnerApplicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensApplyMissingPartnerOffersWithoutClaimResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensGetPartnerOfferSkuHistoryParams: t.Object({
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetPartnerOfferSkuHistoryResponse200: t.Object({
    Response: t.Optional(t.Array(TokensPartnerOfferSkuHistoryResponseSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensGetPartnerRewardHistoryParams: t.Object({
    partnerApplicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetPartnerRewardHistoryResponse200: t.Object({
    Response: t.Optional(TokensPartnerRewardHistoryResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensGetBungieRewardsForUserParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetBungieRewardsForUserResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), TokensBungieRewardDisplaySchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensGetBungieRewardsForPlatformUserParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  TokensGetBungieRewardsForPlatformUserResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), TokensBungieRewardDisplaySchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TokensGetBungieRewardsListResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), TokensBungieRewardDisplaySchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
