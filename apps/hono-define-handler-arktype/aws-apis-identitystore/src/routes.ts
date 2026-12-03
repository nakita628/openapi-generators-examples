import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceIdSchema = type('string')
  .and(
    /([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 47 || ctx.mustBe('at most 47 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const IdentityStoreIdSchema = type('string')
  .and(/d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type IdentityStoreId = typeof IdentityStoreIdSchema.infer

export const CreateGroupResponseSchema = type({
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the newly created group in the identity store.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const GroupDisplayNameSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  ]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GroupDisplayName = typeof GroupDisplayNameSchema.infer

export const SensitiveStringTypeSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  　]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SensitiveStringType = typeof SensitiveStringTypeSchema.infer

export const CreateGroupRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  'DisplayName?': type(GroupDisplayNameSchema).and(
    type('unknown').describe(
      'A string containing the name of the group. This value is commonly displayed when the group is referenced. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
    ),
  ),
  'Description?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing the description of the group.'),
  ),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const CreateGroupMembershipResponseSchema = type({
  MembershipId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a newly created <code>GroupMembership</code> in an identity store.',
    ),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type CreateGroupMembershipResponse = typeof CreateGroupMembershipResponseSchema.infer

export const MemberIdSchema = type({
  'UserId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'An object containing the identifiers of resources that can be members.',
    ),
  ),
}).describe('An object containing the identifier of a group member.')

export type MemberId = typeof MemberIdSchema.infer

export const CreateGroupMembershipRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  MemberId: type(MemberIdSchema).and(
    type('unknown').describe(
      'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    ),
  ),
})

export type CreateGroupMembershipRequest = typeof CreateGroupMembershipRequestSchema.infer

export const CreateUserResponseSchema = type({
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the newly created user in the identity store.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserName = typeof UserNameSchema.infer

export const NameSchema = type({
  'Formatted?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a formatted version of the name for display.'),
  ),
  'FamilyName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The family name of the user.'),
  ),
  'GivenName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The given name of the user.'),
  ),
  'MiddleName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The middle name of the user.'),
  ),
  'HonorificPrefix?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The honorific prefix of the user. For example, "Dr."'),
  ),
  'HonorificSuffix?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The honorific suffix of the user. For example, "M.D."'),
  ),
}).describe('The full name of the user.')

export type Name = typeof NameSchema.infer

export const SensitiveBooleanTypeSchema = type('boolean')

export type SensitiveBooleanType = typeof SensitiveBooleanTypeSchema.infer

export const EmailSchema = type({
  'Value?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing an email address. For example, "johndoe@amazon.com."',
    ),
  ),
  'Type?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string representing the type of address. For example, "Work."'),
  ),
  'Primary?': type(SensitiveBooleanTypeSchema).and(
    type('unknown').describe(
      'A Boolean value representing whether this is the primary email address for the associated resource.',
    ),
  ),
}).describe('The email address associated with the user.')

export type Email = typeof EmailSchema.infer

export const EmailsSchema = type(type(EmailSchema).array()).and(type('unknown[] == 1'))

export type Emails = typeof EmailsSchema.infer

export const AddressSchema = type({
  'StreetAddress?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The street of the address.'),
  ),
  'Locality?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string of the address locality.'),
  ),
  'Region?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The region of the address.'),
  ),
  'PostalCode?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The postal code of the address.'),
  ),
  'Country?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The country of the address.'),
  ),
  'Formatted?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a formatted version of the address for display.'),
  ),
  'Type?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string representing the type of address. For example, "Home."'),
  ),
  'Primary?': type(SensitiveBooleanTypeSchema).and(
    type('unknown').describe(
      'A Boolean value representing whether this is the primary address for the associated resource.',
    ),
  ),
}).describe('The address associated with the specified user.')

export type Address = typeof AddressSchema.infer

export const AddressesSchema = type(type(AddressSchema).array()).and(type('unknown[] == 1'))

export type Addresses = typeof AddressesSchema.infer

export const PhoneNumberSchema = type({
  'Value?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing a phone number. For example, "8675309" or "+1 (800) 123-4567".',
    ),
  ),
  'Type?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string representing the type of a phone number. For example, "Mobile."',
    ),
  ),
  'Primary?': type(SensitiveBooleanTypeSchema).and(
    type('unknown').describe(
      'A Boolean value representing whether this is the primary phone number for the associated resource.',
    ),
  ),
}).describe('The phone number associated with the user.')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const PhoneNumbersSchema = type(type(PhoneNumberSchema).array()).and(type('unknown[] == 1'))

export type PhoneNumbers = typeof PhoneNumbersSchema.infer

export const CreateUserRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('An object containing the name of the user.'),
  ),
  'DisplayName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the name of the user. This value is typically formatted for display when the user is referenced. For example, "John Doe." ',
    ),
  ),
  'NickName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing an alternate name for the user.'),
  ),
  'ProfileUrl?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a URL that might be associated with the user.'),
  ),
  'Emails?': type(EmailsSchema).and(
    type('unknown').describe(
      'A list of <code>Email</code> objects containing email addresses associated with the user.',
    ),
  ),
  'Addresses?': type(AddressesSchema).and(
    type('unknown').describe(
      'A list of <code>Address</code> objects containing addresses associated with the user.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumbersSchema).and(
    type('unknown').describe(
      'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
    ),
  ),
  'UserType?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
    ),
  ),
  'Title?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
    ),
  ),
  'PreferredLanguage?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the preferred language of the user. For example, "American English" or "en-us."',
    ),
  ),
  'Locale?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the geographical region or location of the user.',
    ),
  ),
  'Timezone?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing the time zone of the user.'),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const DeleteGroupResponseSchema = type({})

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const DeleteGroupRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteGroupMembershipResponseSchema = type({})

export type DeleteGroupMembershipResponse = typeof DeleteGroupMembershipResponseSchema.infer

export const DeleteGroupMembershipRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  MembershipId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a <code>GroupMembership</code> in an identity store.',
    ),
  ),
})

export type DeleteGroupMembershipRequest = typeof DeleteGroupMembershipRequestSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const DeleteUserRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const ExternalIdIssuerSchema = type('string')
  .and(/\(\?!\(\?i\)\(arn\|aws\):\)[\p\{L\}\p\{M\}\p\{S\}\p\{N\}\p\{P\}]\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ExternalIdIssuer = typeof ExternalIdIssuerSchema.infer

export const ExternalIdIdentifierSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExternalIdIdentifier = typeof ExternalIdIdentifierSchema.infer

export const ExternalIdSchema = type({
  Issuer: type(ExternalIdIssuerSchema).and(
    type('unknown').describe('The issuer for an external identifier.'),
  ),
  Id: type(ExternalIdIdentifierSchema).and(
    type('unknown').describe(
      'The identifier issued to this resource by an external identity provider.',
    ),
  ),
}).describe('The identifier issued to this resource by an external identity provider.')

export type ExternalId = typeof ExternalIdSchema.infer

export const ExternalIdsSchema = type(type(ExternalIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ExternalIds = typeof ExternalIdsSchema.infer

export const DescribeGroupResponseSchema = type({
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  'DisplayName?': type(GroupDisplayNameSchema).and(
    type('unknown').describe(
      'The group’s display name value. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time that the group is created and stored as an attribute of the group object in the identity store.',
    ),
  ),
  'ExternalIds?': type(ExternalIdsSchema).and(
    type('unknown').describe(
      'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
    ),
  ),
  'Description?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a description of the group.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type DescribeGroupResponse = typeof DescribeGroupResponseSchema.infer

export const DescribeGroupRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe(
      'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    ),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
})

export type DescribeGroupRequest = typeof DescribeGroupRequestSchema.infer

export const DescribeGroupMembershipResponseSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  MembershipId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a <code>GroupMembership</code> in an identity store.',
    ),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  MemberId: MemberIdSchema,
})

export type DescribeGroupMembershipResponse = typeof DescribeGroupMembershipResponseSchema.infer

export const DescribeGroupMembershipRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  MembershipId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a <code>GroupMembership</code> in an identity store.',
    ),
  ),
})

export type DescribeGroupMembershipRequest = typeof DescribeGroupMembershipRequestSchema.infer

export const DescribeUserResponseSchema = type({
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
    ),
  ),
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
  'ExternalIds?': type(ExternalIdsSchema).and(
    type('unknown').describe(
      'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
    ),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the user.')),
  'DisplayName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The display name of the user.'),
  ),
  'NickName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('An alternative descriptive name for the user.'),
  ),
  'ProfileUrl?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe("A URL link for the user's profile."),
  ),
  'Emails?': type(EmailsSchema).and(type('unknown').describe('The email address of the user.')),
  'Addresses?': type(AddressesSchema).and(
    type('unknown').describe('The physical address of the user.'),
  ),
  'PhoneNumbers?': type(PhoneNumbersSchema).and(
    type('unknown').describe('A list of <code>PhoneNumber</code> objects associated with a user.'),
  ),
  'UserType?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string indicating the type of user.'),
  ),
  'Title?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing the title of the user.'),
  ),
  'PreferredLanguage?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The preferred language of the user.'),
  ),
  'Locale?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the geographical region or location of the user.',
    ),
  ),
  'Timezone?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('The time zone for a user.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type DescribeUserResponse = typeof DescribeUserResponseSchema.infer

export const DescribeUserRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe(
      'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    ),
  ),
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
})

export type DescribeUserRequest = typeof DescribeUserRequestSchema.infer

export const GetGroupIdResponseSchema = type({
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type GetGroupIdResponse = typeof GetGroupIdResponseSchema.infer

export const AttributePathSchema = type('string')
  .and(/\p{L}+(?:\.\p{L}+){0,2}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AttributePath = typeof AttributePathSchema.infer

export const AttributeValueSchema = type({}).describe(
  'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const UniqueAttributeSchema = type({
  AttributePath: type(AttributePathSchema).and(
    type('unknown').describe(
      'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
    ),
  ),
  AttributeValue: type(AttributeValueSchema).and(
    type('unknown').describe(
      'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
    ),
  ),
}).describe("An entity attribute that's unique to a specific entity.")

export type UniqueAttribute = typeof UniqueAttributeSchema.infer

export const AlternateIdentifierSchema = type({
  'ExternalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      'The identifier issued to this resource by an external identity provider.',
    ),
  ),
  'UniqueAttribute?': type(UniqueAttributeSchema).and(
    type('unknown').describe("An entity attribute that's unique to a specific entity."),
  ),
}).describe(
  'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute.',
)

export type AlternateIdentifier = typeof AlternateIdentifierSchema.infer

export const GetGroupIdRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  AlternateIdentifier: type(AlternateIdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid path is <code>displayName</code>.',
    ),
  ),
})

export type GetGroupIdRequest = typeof GetGroupIdRequestSchema.infer

export const GetGroupMembershipIdResponseSchema = type({
  MembershipId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a <code>GroupMembership</code> in an identity store.',
    ),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type GetGroupMembershipIdResponse = typeof GetGroupMembershipIdResponseSchema.infer

export const GetGroupMembershipIdRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  MemberId: type(MemberIdSchema).and(
    type('unknown').describe(
      'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    ),
  ),
})

export type GetGroupMembershipIdRequest = typeof GetGroupMembershipIdRequestSchema.infer

export const GetUserIdResponseSchema = type({
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
})

export type GetUserIdResponse = typeof GetUserIdResponseSchema.infer

export const GetUserIdRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  AlternateIdentifier: type(AlternateIdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid paths are <code>userName</code> and <code>emails.value</code>.',
    ),
  ),
})

export type GetUserIdRequest = typeof GetUserIdRequestSchema.infer

export const GroupMembershipExistenceResultSchema = type({
  'GroupId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  'MemberId?': type(MemberIdSchema).and(
    type('unknown').describe(
      'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    ),
  ),
  'MembershipExists?': type(SensitiveBooleanTypeSchema).and(
    type('unknown').describe('Indicates whether a membership relation exists or not.'),
  ),
}).describe('Indicates whether a resource is a member of a group in the identity store.')

export type GroupMembershipExistenceResult = typeof GroupMembershipExistenceResultSchema.infer

export const GroupMembershipExistenceResultsSchema = type(
  GroupMembershipExistenceResultSchema,
).array()

export type GroupMembershipExistenceResults = typeof GroupMembershipExistenceResultsSchema.infer

export const IsMemberInGroupsResponseSchema = type({
  Results: type(GroupMembershipExistenceResultsSchema).and(
    type('unknown').describe('A list containing the results of membership existence checks.'),
  ),
})

export type IsMemberInGroupsResponse = typeof IsMemberInGroupsResponseSchema.infer

export const GroupIdsSchema = type(type(ResourceIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type GroupIds = typeof GroupIdsSchema.infer

export const IsMemberInGroupsRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  MemberId: type(MemberIdSchema).and(
    type('unknown').describe('An object containing the identifier of a group member.'),
  ),
  GroupIds: type(GroupIdsSchema).and(
    type('unknown').describe('A list of identifiers for groups in the identity store.'),
  ),
})

export type IsMemberInGroupsRequest = typeof IsMemberInGroupsRequestSchema.infer

export const GroupMembershipSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  'MembershipId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The identifier for a <code>GroupMembership</code> object in an identity store.',
    ),
  ),
  'GroupId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  'MemberId?': type(MemberIdSchema).and(
    type('unknown').describe(
      'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    ),
  ),
}).describe(
  'Contains the identifiers for a group, a group member, and a <code>GroupMembership</code> object in the identity store.',
)

export type GroupMembership = typeof GroupMembershipSchema.infer

export const GroupMembershipsSchema = type(GroupMembershipSchema).array()

export type GroupMemberships = typeof GroupMembershipsSchema.infer

export const NextTokenSchema = type('string')
  .and(/[-a-zA-Z0-9+=\/:]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListGroupMembershipsResponseSchema = type({
  GroupMemberships: type(GroupMembershipsSchema).and(
    type('unknown').describe('A list of <code>GroupMembership</code> objects in the group.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
})

export type ListGroupMembershipsResponse = typeof ListGroupMembershipsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListGroupMembershipsRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned per request. This parameter is used in all <code>List</code> requests to specify how many results to return in one page.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code> and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
})

export type ListGroupMembershipsRequest = typeof ListGroupMembershipsRequestSchema.infer

export const ListGroupMembershipsForMemberResponseSchema = type({
  GroupMemberships: type(GroupMembershipsSchema).and(
    type('unknown').describe(
      'A list of <code>GroupMembership</code> objects in the group for a specified member.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page. ',
    ),
  ),
})

export type ListGroupMembershipsForMemberResponse =
  typeof ListGroupMembershipsForMemberResponseSchema.infer

export const ListGroupMembershipsForMemberRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  MemberId: type(MemberIdSchema).and(
    type('unknown').describe(
      'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
})

export type ListGroupMembershipsForMemberRequest =
  typeof ListGroupMembershipsForMemberRequestSchema.infer

export const GroupSchema = type({
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  'DisplayName?': type(GroupDisplayNameSchema).and(
    type('unknown').describe(
      'The display name value for the group. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time the group is created and stored as an attribute of the group object in the identity store.',
    ),
  ),
  'ExternalIds?': type(ExternalIdsSchema).and(
    type('unknown').describe(
      'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
    ),
  ),
  'Description?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a description of the specified group.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
}).describe('A group object that contains the metadata and attributes for a specified group.')

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type(GroupSchema).array()

export type Groups = typeof GroupsSchema.infer

export const ListGroupsResponseSchema = type({
  Groups: type(GroupsSchema).and(
    type('unknown').describe('A list of <code>Group</code> objects in the identity store.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it1 is used in the API request to search for the next page.',
    ),
  ),
})

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const FilterSchema = type({
  AttributePath: type(AttributePathSchema).and(
    type('unknown').describe(
      'The attribute path that is used to specify which attribute name to search. Length limit is 255 characters. For example, <code>UserName</code> is a valid attribute path for the <code>ListUsers</code> API, and <code>DisplayName</code> is a valid attribute path for the <code>ListGroups</code> API.',
    ),
  ),
  AttributeValue: type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'Represents the data for an attribute. Each attribute value is described as a name-value pair. ',
    ),
  ),
}).describe(
  'A query filter used by <code>ListUsers</code> and <code>ListGroups</code>. This filter object provides the attribute name and attribute value to search users or groups.',
)

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(type(FilterSchema).array()).and(type('0 <= unknown[] <= 1'))

export type Filters = typeof FiltersSchema.infer

export const ListGroupsRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe(
      'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
    ),
  ),
})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const UserSchema = type({
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
    ),
  ),
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
  'ExternalIds?': type(ExternalIdsSchema).and(
    type('unknown').describe(
      'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('An object containing the name of the user.'),
  ),
  'DisplayName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the name of the user that is formatted for display when the user is referenced. For example, "John Doe."',
    ),
  ),
  'NickName?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing an alternate name for the user.'),
  ),
  'ProfileUrl?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing a URL that might be associated with the user.'),
  ),
  'Emails?': type(EmailsSchema).and(
    type('unknown').describe(
      'A list of <code>Email</code> objects containing email addresses associated with the user.',
    ),
  ),
  'Addresses?': type(AddressesSchema).and(
    type('unknown').describe(
      'A list of <code>Address</code> objects containing addresses associated with the user.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumbersSchema).and(
    type('unknown').describe(
      'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
    ),
  ),
  'UserType?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
    ),
  ),
  'Title?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
    ),
  ),
  'PreferredLanguage?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the preferred language of the user. For example, "American English" or "en-us."',
    ),
  ),
  'Locale?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'A string containing the geographical region or location of the user.',
    ),
  ),
  'Timezone?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe('A string containing the time zone of the user.'),
  ),
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
}).describe('A user object that contains the metadata and attributes for a specified user.')

export type User = typeof UserSchema.infer

export const UsersSchema = type(UserSchema).array()

export type Users = typeof UsersSchema.infer

export const ListUsersResponseSchema = type({
  Users: type(UsersSchema).and(
    type('unknown').describe('A list of <code>User</code> objects in the identity store.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const ListUsersRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe(
      'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
    ),
  ),
})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const UpdateGroupResponseSchema = type({})

export type UpdateGroupResponse = typeof UpdateGroupResponseSchema.infer

export const AttributeOperationSchema = type({
  AttributePath: type(AttributePathSchema).and(
    type('unknown').describe(
      'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
    ),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe(
      'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
    ),
  ),
}).describe(
  'An operation that applies to the requested group. This operation might add, replace, or remove an attribute.',
)

export type AttributeOperation = typeof AttributeOperationSchema.infer

export const AttributeOperationsSchema = type(type(AttributeOperationSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type AttributeOperations = typeof AttributeOperationsSchema.infer

export const UpdateGroupRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  GroupId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a group in the identity store.'),
  ),
  Operations: type(AttributeOperationsSchema).and(
    type('unknown').describe(
      'A list of <code>AttributeOperation</code> objects to apply to the requested group. These operations might add, replace, or remove an attribute.',
    ),
  ),
})

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateUserResponseSchema = type({})

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const UpdateUserRequestSchema = type({
  IdentityStoreId: type(IdentityStoreIdSchema).and(
    type('unknown').describe('The globally unique identifier for the identity store.'),
  ),
  UserId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier for a user in the identity store.'),
  ),
  Operations: type(AttributeOperationsSchema).and(
    type('unknown').describe(
      'A list of <code>AttributeOperation</code> objects to apply to the requested user. These operations might add, replace, or remove an attribute.',
    ),
  ),
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSIdentityStoreCreateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.CreateGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateGroupRequestSchema['~standard'] },
  response: { '~standard': CreateGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreCreateGroupMembershipHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.CreateGroupMembership'",
    })['~standard'],
  },
  json: { '~standard': CreateGroupMembershipRequestSchema['~standard'] },
  response: { '~standard': CreateGroupMembershipResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDeleteGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DeleteGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDeleteGroupMembershipHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DeleteGroupMembership'",
    })['~standard'],
  },
  json: { '~standard': DeleteGroupMembershipRequestSchema['~standard'] },
  response: { '~standard': DeleteGroupMembershipResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
  response: { '~standard': DeleteUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDescribeGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DescribeGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeGroupRequestSchema['~standard'] },
  response: { '~standard': DescribeGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDescribeGroupMembershipHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DescribeGroupMembership'",
    })['~standard'],
  },
  json: { '~standard': DescribeGroupMembershipRequestSchema['~standard'] },
  response: { '~standard': DescribeGroupMembershipResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreDescribeUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.DescribeUser'",
    })['~standard'],
  },
  json: { '~standard': DescribeUserRequestSchema['~standard'] },
  response: { '~standard': DescribeUserResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreGetGroupIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.GetGroupId'",
    })['~standard'],
  },
  json: { '~standard': GetGroupIdRequestSchema['~standard'] },
  response: { '~standard': GetGroupIdResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreGetGroupMembershipIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.GetGroupMembershipId'",
    })['~standard'],
  },
  json: { '~standard': GetGroupMembershipIdRequestSchema['~standard'] },
  response: { '~standard': GetGroupMembershipIdResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreGetUserIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.GetUserId'",
    })['~standard'],
  },
  json: { '~standard': GetUserIdRequestSchema['~standard'] },
  response: { '~standard': GetUserIdResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreIsMemberInGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.IsMemberInGroups'",
    })['~standard'],
  },
  json: { '~standard': IsMemberInGroupsRequestSchema['~standard'] },
  response: { '~standard': IsMemberInGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreListGroupMembershipsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.ListGroupMemberships'",
    })['~standard'],
  },
  json: { '~standard': ListGroupMembershipsRequestSchema['~standard'] },
  response: { '~standard': ListGroupMembershipsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.ListGroupMembershipsForMember'",
    })['~standard'],
  },
  json: { '~standard': ListGroupMembershipsForMemberRequestSchema['~standard'] },
  response: { '~standard': ListGroupMembershipsForMemberResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreListGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.ListGroups'",
    })['~standard'],
  },
  json: { '~standard': ListGroupsRequestSchema['~standard'] },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreListUsersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.ListUsers'",
    })['~standard'],
  },
  json: { '~standard': ListUsersRequestSchema['~standard'] },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreUpdateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.UpdateGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSIdentityStoreUpdateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIdentityStore.UpdateUser'",
    })['~standard'],
  },
  json: { '~standard': UpdateUserRequestSchema['~standard'] },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})
