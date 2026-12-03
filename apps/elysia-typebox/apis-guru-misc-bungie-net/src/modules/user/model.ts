import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  UserGetBungieNetUserByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserGetCredentialTypesForTargetAccountParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserGetMembershipFromHardLinkedCredentialParams: t.Object({
    credential: t.String(),
    crType: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  UserGetMembershipDataByIdParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserGetSanitizedPlatformDisplayNamesParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserSearchByGlobalNamePostParams: t.Object({
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserSearchByGlobalNamePrefixParams: t.Object({
    displayNamePrefix: t.String(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
