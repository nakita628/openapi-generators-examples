import { t, type UnwrapSchema } from 'elysia'

export const TokensModel = {
  TokensApplyMissingPartnerOffersWithoutClaimParams: t.Object({
    partnerApplicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetPartnerOfferSkuHistoryParams: t.Object({
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetPartnerRewardHistoryParams: t.Object({
    partnerApplicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    targetBnetMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  TokensGetBungieRewardsForPlatformUserParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TokensGetBungieRewardsForUserParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type TokensModel = { [k in keyof typeof TokensModel]: UnwrapSchema<(typeof TokensModel)[k]> }
