import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigUserThemeSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from '../../components/schemas'

export const UserModel = {
  UserGetBungieNetUserByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserGetBungieNetUserByIdResponse200: t.Object({
    Response: t.Optional(UserGeneralUserSchema),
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
  UserGetSanitizedPlatformDisplayNamesParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserGetSanitizedPlatformDisplayNamesResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), t.String())),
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
  UserGetCredentialTypesForTargetAccountParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UserGetCredentialTypesForTargetAccountResponse200: t.Object({
    Response: t.Optional(t.Array(UserModelsGetCredentialTypesForAccountResponseSchema)),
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
  UserGetAvailableThemesResponse200: t.Object({
    Response: t.Optional(t.Array(ConfigUserThemeSchema)),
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
  UserGetMembershipDataByIdParams: t.Object({
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  UserGetMembershipDataByIdResponse200: t.Object({
    Response: t.Optional(UserUserMembershipDataSchema),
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
  UserGetMembershipDataForCurrentUserResponse200: t.Object({
    Response: t.Optional(UserUserMembershipDataSchema),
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
  UserGetMembershipFromHardLinkedCredentialParams: t.Object({
    credential: t.String(),
    crType: t.Integer({
      format: 'byte',
      maximum: 9007199254740991,
      description:
        'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
    }),
  }),
  UserGetMembershipFromHardLinkedCredentialResponse200: t.Object({
    Response: t.Optional(UserHardLinkedUserMembershipSchema),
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
  UserSearchByGlobalNamePrefixParams: t.Object({
    displayNamePrefix: t.String(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserSearchByGlobalNamePrefixResponse200: t.Object({
    Response: t.Optional(UserUserSearchResponseSchema),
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
  UserSearchByGlobalNamePostParams: t.Object({
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UserSearchByGlobalNamePostResponse200: t.Object({
    Response: t.Optional(UserUserSearchResponseSchema),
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

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
