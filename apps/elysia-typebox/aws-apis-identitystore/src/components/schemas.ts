import { t } from 'elysia'

export const ResourceIdSchema = t.String({
  pattern:
    '([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}',
  minLength: 1,
  maxLength: 47,
})

export const IdentityStoreIdSchema = t.String({
  pattern: 'd-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 1,
  maxLength: 36,
})

export const CreateGroupResponseSchema = t.Object({
  GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const GroupDisplayNameSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+',
  minLength: 1,
  maxLength: 1024,
})

export const SensitiveStringTypeSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+',
  minLength: 1,
  maxLength: 1024,
})

export const CreateGroupRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([GroupDisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const CreateGroupMembershipResponseSchema = t.Object({
  MembershipId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const MemberIdSchema = t.Object(
  { UserId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])) },
  { description: 'An object containing the identifier of a group member.' },
)

export const CreateGroupMembershipRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MemberId: t.Intersect([MemberIdSchema, t.Unknown()]),
  },
  { title: 'CreateGroupMembershipRequest' },
)

export const CreateUserResponseSchema = t.Object({
  UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const UserNameSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export const NameSchema = t.Object(
  {
    Formatted: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    FamilyName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    GivenName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    MiddleName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    HonorificPrefix: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    HonorificSuffix: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  },
  { description: 'The full name of the user.' },
)

export const SensitiveBooleanTypeSchema = t.Boolean()

export const EmailSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Primary: t.Optional(t.Intersect([SensitiveBooleanTypeSchema, t.Unknown()])),
  },
  { description: 'The email address associated with the user.' },
)

export const EmailsSchema = t.Array(EmailSchema, { minItems: 1, maxItems: 1 })

export const AddressSchema = t.Object(
  {
    StreetAddress: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Locality: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Formatted: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Primary: t.Optional(t.Intersect([SensitiveBooleanTypeSchema, t.Unknown()])),
  },
  { description: 'The address associated with the specified user.' },
)

export const AddressesSchema = t.Array(AddressSchema, { minItems: 1, maxItems: 1 })

export const PhoneNumberSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Primary: t.Optional(t.Intersect([SensitiveBooleanTypeSchema, t.Unknown()])),
  },
  { description: 'The phone number associated with the user.' },
)

export const PhoneNumbersSchema = t.Array(PhoneNumberSchema, { minItems: 1, maxItems: 1 })

export const CreateUserRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    NickName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    ProfileUrl: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Emails: t.Optional(t.Intersect([EmailsSchema, t.Unknown()])),
    Addresses: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumbersSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    PreferredLanguage: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const DeleteGroupResponseSchema = t.Object({})

export const DeleteGroupRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteGroupRequest' },
)

export const DeleteGroupMembershipResponseSchema = t.Object({})

export const DeleteGroupMembershipRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MembershipId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteGroupMembershipRequest' },
)

export const DeleteUserResponseSchema = t.Object({})

export const DeleteUserRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteUserRequest' },
)

export const ExternalIdIssuerSchema = t.String({
  pattern:
    '\\(\\?!\\(\\?i\\)\\(arn\\|aws\\):\\)[\\p\\{L\\}\\p\\{M\\}\\p\\{S\\}\\p\\{N\\}\\p\\{P\\}]\\+',
  minLength: 1,
  maxLength: 100,
})

export const ExternalIdIdentifierSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 256,
})

export const ExternalIdSchema = t.Object(
  {
    Issuer: t.Intersect([ExternalIdIssuerSchema, t.Unknown()]),
    Id: t.Intersect([ExternalIdIdentifierSchema, t.Unknown()]),
  },
  { description: 'The identifier issued to this resource by an external identity provider.' },
)

export const ExternalIdsSchema = t.Array(ExternalIdSchema, { minItems: 1, maxItems: 10 })

export const DescribeGroupResponseSchema = t.Object({
  GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  DisplayName: t.Optional(t.Intersect([GroupDisplayNameSchema, t.Unknown()])),
  ExternalIds: t.Optional(t.Intersect([ExternalIdsSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const DescribeGroupRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DescribeGroupRequest' },
)

export const DescribeGroupMembershipResponseSchema = t.Object({
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
  MembershipId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  MemberId: MemberIdSchema,
})

export const DescribeGroupMembershipRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MembershipId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DescribeGroupMembershipRequest' },
)

export const DescribeUserResponseSchema = t.Object({
  UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
  UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  ExternalIds: t.Optional(t.Intersect([ExternalIdsSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  NickName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  ProfileUrl: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  Emails: t.Optional(t.Intersect([EmailsSchema, t.Unknown()])),
  Addresses: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
  PhoneNumbers: t.Optional(t.Intersect([PhoneNumbersSchema, t.Unknown()])),
  UserType: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  Title: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  PreferredLanguage: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  Locale: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  Timezone: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const DescribeUserRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DescribeUserRequest' },
)

export const GetGroupIdResponseSchema = t.Object({
  GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const AttributePathSchema = t.String({
  pattern: '\\p{L}+(?:\\.\\p{L}+){0,2}',
  minLength: 1,
  maxLength: 255,
})

export const AttributeValueSchema = t.Object(
  {},
  {
    description:
      'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
  },
)

export const UniqueAttributeSchema = t.Object(
  {
    AttributePath: t.Intersect([AttributePathSchema, t.Unknown()]),
    AttributeValue: t.Intersect([AttributeValueSchema, t.Unknown()]),
  },
  { description: "An entity attribute that's unique to a specific entity." },
)

export const AlternateIdentifierSchema = t.Object(
  {
    ExternalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
    UniqueAttribute: t.Optional(t.Intersect([UniqueAttributeSchema, t.Unknown()])),
  },
  {
    description:
      'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute.',
  },
)

export const GetGroupIdRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    AlternateIdentifier: t.Intersect([AlternateIdentifierSchema, t.Unknown()]),
  },
  { title: 'GetGroupIdRequest' },
)

export const GetGroupMembershipIdResponseSchema = t.Object({
  MembershipId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const GetGroupMembershipIdRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MemberId: t.Intersect([MemberIdSchema, t.Unknown()]),
  },
  { title: 'GetGroupMembershipIdRequest' },
)

export const GetUserIdResponseSchema = t.Object({
  UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
})

export const GetUserIdRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    AlternateIdentifier: t.Intersect([AlternateIdentifierSchema, t.Unknown()]),
  },
  { title: 'GetUserIdRequest' },
)

export const GroupMembershipExistenceResultSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    MemberId: t.Optional(t.Intersect([MemberIdSchema, t.Unknown()])),
    MembershipExists: t.Optional(t.Intersect([SensitiveBooleanTypeSchema, t.Unknown()])),
  },
  { description: 'Indicates whether a resource is a member of a group in the identity store.' },
)

export const GroupMembershipExistenceResultsSchema = t.Array(GroupMembershipExistenceResultSchema)

export const IsMemberInGroupsResponseSchema = t.Object({
  Results: t.Intersect([GroupMembershipExistenceResultsSchema, t.Unknown()]),
})

export const GroupIdsSchema = t.Array(ResourceIdSchema, { minItems: 1, maxItems: 100 })

export const IsMemberInGroupsRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MemberId: t.Intersect([MemberIdSchema, t.Unknown()]),
    GroupIds: t.Intersect([GroupIdsSchema, t.Unknown()]),
  },
  { title: 'IsMemberInGroupsRequest' },
)

export const GroupMembershipSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MembershipId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    MemberId: t.Optional(t.Intersect([MemberIdSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the identifiers for a group, a group member, and a <code>GroupMembership</code> object in the identity store.',
  },
)

export const GroupMembershipsSchema = t.Array(GroupMembershipSchema)

export const NextTokenSchema = t.String({
  pattern: '[-a-zA-Z0-9+=/:]*',
  minLength: 1,
  maxLength: 65535,
})

export const ListGroupMembershipsResponseSchema = t.Object({
  GroupMemberships: t.Intersect([GroupMembershipsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListGroupMembershipsRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListGroupMembershipsRequest' },
)

export const ListGroupMembershipsForMemberResponseSchema = t.Object({
  GroupMemberships: t.Intersect([GroupMembershipsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListGroupMembershipsForMemberRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MemberId: t.Intersect([MemberIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListGroupMembershipsForMemberRequest' },
)

export const GroupSchema = t.Object(
  {
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([GroupDisplayNameSchema, t.Unknown()])),
    ExternalIds: t.Optional(t.Intersect([ExternalIdsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
  },
  {
    description: 'A group object that contains the metadata and attributes for a specified group.',
  },
)

export const GroupsSchema = t.Array(GroupSchema)

export const ListGroupsResponseSchema = t.Object({
  Groups: t.Intersect([GroupsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterSchema = t.Object(
  {
    AttributePath: t.Intersect([AttributePathSchema, t.Unknown()]),
    AttributeValue: t.Intersect([SensitiveStringTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A query filter used by <code>ListUsers</code> and <code>ListGroups</code>. This filter object provides the attribute name and attribute value to search users or groups.',
  },
)

export const FiltersSchema = t.Array(FilterSchema, { minItems: 0, maxItems: 1 })

export const ListGroupsRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListGroupsRequest' },
)

export const UserSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ExternalIds: t.Optional(t.Intersect([ExternalIdsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    NickName: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    ProfileUrl: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Emails: t.Optional(t.Intersect([EmailsSchema, t.Unknown()])),
    Addresses: t.Optional(t.Intersect([AddressesSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumbersSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    PreferredLanguage: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
  },
  { description: 'A user object that contains the metadata and attributes for a specified user.' },
)

export const UsersSchema = t.Array(UserSchema)

export const ListUsersResponseSchema = t.Object({
  Users: t.Intersect([UsersSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListUsersRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListUsersRequest' },
)

export const UpdateGroupResponseSchema = t.Object({})

export const AttributeOperationSchema = t.Object(
  {
    AttributePath: t.Intersect([AttributePathSchema, t.Unknown()]),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'An operation that applies to the requested group. This operation might add, replace, or remove an attribute.',
  },
)

export const AttributeOperationsSchema = t.Array(AttributeOperationSchema, {
  minItems: 1,
  maxItems: 100,
})

export const UpdateGroupRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    GroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Operations: t.Intersect([AttributeOperationsSchema, t.Unknown()]),
  },
  { title: 'UpdateGroupRequest' },
)

export const UpdateUserResponseSchema = t.Object({})

export const UpdateUserRequestSchema = t.Object(
  {
    IdentityStoreId: t.Intersect([IdentityStoreIdSchema, t.Unknown()]),
    UserId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Operations: t.Intersect([AttributeOperationsSchema, t.Unknown()]),
  },
  { title: 'UpdateUserRequest' },
)
