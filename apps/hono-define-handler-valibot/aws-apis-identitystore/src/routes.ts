import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(47),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const IdentityStoreIdSchema = v.pipe(
  v.string(),
  v.regex(/d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type IdentityStoreId = v.InferOutput<typeof IdentityStoreIdSchema>

export const CreateGroupResponseSchema = v.object({
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the newly created group in the identity store.'),
    ),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const GroupDisplayNameSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  ]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type GroupDisplayName = v.InferOutput<typeof GroupDisplayNameSchema>

export const SensitiveStringTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  　]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type SensitiveStringType = v.InferOutput<typeof SensitiveStringTypeSchema>

export const CreateGroupRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      GroupDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string containing the name of the group. This value is commonly displayed when the group is referenced. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string containing the description of the group.')),
    ]),
  ),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CreateGroupMembershipResponseSchema = v.object({
  MembershipId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for a newly created <code>GroupMembership</code> in an identity store.',
      ),
    ),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type CreateGroupMembershipResponse = v.InferOutput<
  typeof CreateGroupMembershipResponseSchema
>

export const MemberIdSchema = v.pipe(
  v.partial(
    v.object({
      UserId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('An object containing the identifiers of resources that can be members.'),
        ),
      ]),
    }),
  ),
  v.description('An object containing the identifier of a group member.'),
)

export type MemberId = v.InferOutput<typeof MemberIdSchema>

export const CreateGroupMembershipRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  MemberId: v.intersect([
    MemberIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
      ),
    ),
  ]),
})

export type CreateGroupMembershipRequest = v.InferOutput<typeof CreateGroupMembershipRequestSchema>

export const CreateUserResponseSchema = v.object({
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the newly created user in the identity store.'),
    ),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const UserNameSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const NameSchema = v.pipe(
  v.partial(
    v.object({
      Formatted: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string containing a formatted version of the name for display.'),
        ),
      ]),
      FamilyName: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The family name of the user.')),
      ]),
      GivenName: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The given name of the user.')),
      ]),
      MiddleName: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The middle name of the user.')),
      ]),
      HonorificPrefix: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The honorific prefix of the user. For example, "Dr."')),
      ]),
      HonorificSuffix: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The honorific suffix of the user. For example, "M.D."')),
      ]),
    }),
  ),
  v.description('The full name of the user.'),
)

export type Name = v.InferOutput<typeof NameSchema>

export const SensitiveBooleanTypeSchema = v.boolean()

export type SensitiveBooleanType = v.InferOutput<typeof SensitiveBooleanTypeSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string containing an email address. For example, "johndoe@amazon.com."'),
        ),
      ]),
      Type: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string representing the type of address. For example, "Work."'),
        ),
      ]),
      Primary: v.intersect([
        SensitiveBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value representing whether this is the primary email address for the associated resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The email address associated with the user.'),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EmailsSchema = v.pipe(v.array(EmailSchema), v.length(1))

export type Emails = v.InferOutput<typeof EmailsSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      StreetAddress: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The street of the address.')),
      ]),
      Locality: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('A string of the address locality.')),
      ]),
      Region: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The region of the address.')),
      ]),
      PostalCode: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The postal code of the address.')),
      ]),
      Country: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('The country of the address.')),
      ]),
      Formatted: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string containing a formatted version of the address for display.'),
        ),
      ]),
      Type: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string representing the type of address. For example, "Home."'),
        ),
      ]),
      Primary: v.intersect([
        SensitiveBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value representing whether this is the primary address for the associated resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The address associated with the specified user.'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressesSchema = v.pipe(v.array(AddressSchema), v.length(1))

export type Addresses = v.InferOutput<typeof AddressesSchema>

export const PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string containing a phone number. For example, "8675309" or "+1 (800) 123-4567".',
          ),
        ),
      ]),
      Type: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string representing the type of a phone number. For example, "Mobile."'),
        ),
      ]),
      Primary: v.intersect([
        SensitiveBooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value representing whether this is the primary phone number for the associated resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The phone number associated with the user.'),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumbersSchema = v.pipe(v.array(PhoneNumberSchema), v.length(1))

export type PhoneNumbers = v.InferOutput<typeof PhoneNumbersSchema>

export const CreateUserRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  UserName: v.optional(
    v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('An object containing the name of the user.')),
    ]),
  ),
  DisplayName: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string containing the name of the user. This value is typically formatted for display when the user is referenced. For example, "John Doe." ',
        ),
      ),
    ]),
  ),
  NickName: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string containing an alternate name for the user.')),
    ]),
  ),
  ProfileUrl: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description('A string containing a URL that might be associated with the user.'),
      ),
    ]),
  ),
  Emails: v.optional(
    v.intersect([
      EmailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>Email</code> objects containing email addresses associated with the user.',
        ),
      ),
    ]),
  ),
  Addresses: v.optional(
    v.intersect([
      AddressesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>Address</code> objects containing addresses associated with the user.',
        ),
      ),
    ]),
  ),
  PhoneNumbers: v.optional(
    v.intersect([
      PhoneNumbersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
        ),
      ),
    ]),
  ),
  UserType: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
        ),
      ),
    ]),
  ),
  Title: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
        ),
      ),
    ]),
  ),
  PreferredLanguage: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string containing the preferred language of the user. For example, "American English" or "en-us."',
        ),
      ),
    ]),
  ),
  Locale: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description('A string containing the geographical region or location of the user.'),
      ),
    ]),
  ),
  Timezone: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string containing the time zone of the user.')),
    ]),
  ),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const DeleteGroupResponseSchema = v.partial(v.object({}))

export type DeleteGroupResponse = v.InferOutput<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
})

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteGroupMembershipResponseSchema = v.partial(v.object({}))

export type DeleteGroupMembershipResponse = v.InferOutput<
  typeof DeleteGroupMembershipResponseSchema
>

export const DeleteGroupMembershipRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  MembershipId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for a <code>GroupMembership</code> in an identity store.'),
    ),
  ]),
})

export type DeleteGroupMembershipRequest = v.InferOutput<typeof DeleteGroupMembershipRequestSchema>

export const DeleteUserResponseSchema = v.partial(v.object({}))

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
  ]),
})

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const ExternalIdIssuerSchema = v.pipe(
  v.string(),
  v.regex(/\(\?!\(\?i\)\(arn\|aws\):\)[\p\{L\}\p\{M\}\p\{S\}\p\{N\}\p\{P\}]\+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ExternalIdIssuer = v.InferOutput<typeof ExternalIdIssuerSchema>

export const ExternalIdIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ExternalIdIdentifier = v.InferOutput<typeof ExternalIdIdentifierSchema>

export const ExternalIdSchema = v.pipe(
  v.object({
    Issuer: v.intersect([
      ExternalIdIssuerSchema,
      v.pipe(v.any(), v.description('The issuer for an external identifier.')),
    ]),
    Id: v.intersect([
      ExternalIdIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The identifier issued to this resource by an external identity provider.'),
      ),
    ]),
  }),
  v.description('The identifier issued to this resource by an external identity provider.'),
)

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const ExternalIdsSchema = v.pipe(v.array(ExternalIdSchema), v.minLength(1), v.maxLength(10))

export type ExternalIds = v.InferOutput<typeof ExternalIdsSchema>

export const DescribeGroupResponseSchema = v.object({
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      GroupDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The group’s display name value. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time that the group is created and stored as an attribute of the group object in the identity store.',
        ),
      ),
    ]),
  ),
  ExternalIds: v.optional(
    v.intersect([
      ExternalIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string containing a description of the group.')),
    ]),
  ),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type DescribeGroupResponse = v.InferOutput<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
      ),
    ),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
})

export type DescribeGroupRequest = v.InferOutput<typeof DescribeGroupRequestSchema>

export const DescribeGroupMembershipResponseSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  MembershipId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for a <code>GroupMembership</code> in an identity store.'),
    ),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  MemberId: MemberIdSchema,
})

export type DescribeGroupMembershipResponse = v.InferOutput<
  typeof DescribeGroupMembershipResponseSchema
>

export const DescribeGroupMembershipRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  MembershipId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for a <code>GroupMembership</code> in an identity store.'),
    ),
  ]),
})

export type DescribeGroupMembershipRequest = v.InferOutput<
  typeof DescribeGroupMembershipRequestSchema
>

export const DescribeUserResponseSchema = v.object({
  UserName: v.optional(
    v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
        ),
      ),
    ]),
  ),
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
  ]),
  ExternalIds: v.optional(
    v.intersect([
      ExternalIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the user.'))]),
  ),
  DisplayName: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('The display name of the user.')),
    ]),
  ),
  NickName: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('An alternative descriptive name for the user.')),
    ]),
  ),
  ProfileUrl: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description("A URL link for the user's profile.")),
    ]),
  ),
  Emails: v.optional(
    v.intersect([EmailsSchema, v.pipe(v.any(), v.description('The email address of the user.'))]),
  ),
  Addresses: v.optional(
    v.intersect([
      AddressesSchema,
      v.pipe(v.any(), v.description('The physical address of the user.')),
    ]),
  ),
  PhoneNumbers: v.optional(
    v.intersect([
      PhoneNumbersSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>PhoneNumber</code> objects associated with a user.'),
      ),
    ]),
  ),
  UserType: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string indicating the type of user.')),
    ]),
  ),
  Title: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('A string containing the title of the user.')),
    ]),
  ),
  PreferredLanguage: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('The preferred language of the user.')),
    ]),
  ),
  Locale: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description('A string containing the geographical region or location of the user.'),
      ),
    ]),
  ),
  Timezone: v.optional(
    v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(v.any(), v.description('The time zone for a user.')),
    ]),
  ),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type DescribeUserResponse = v.InferOutput<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
      ),
    ),
  ]),
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
  ]),
})

export type DescribeUserRequest = v.InferOutput<typeof DescribeUserRequestSchema>

export const GetGroupIdResponseSchema = v.object({
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type GetGroupIdResponse = v.InferOutput<typeof GetGroupIdResponseSchema>

export const AttributePathSchema = v.pipe(
  v.string(),
  v.regex(/\p{L}+(?:\.\p{L}+){0,2}/u),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AttributePath = v.InferOutput<typeof AttributePathSchema>

export const AttributeValueSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
  ),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const UniqueAttributeSchema = v.pipe(
  v.object({
    AttributePath: v.intersect([
      AttributePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
        ),
      ),
    ]),
    AttributeValue: v.intersect([
      AttributeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
        ),
      ),
    ]),
  }),
  v.description("An entity attribute that's unique to a specific entity."),
)

export type UniqueAttribute = v.InferOutput<typeof UniqueAttributeSchema>

export const AlternateIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      ExternalId: v.intersect([
        ExternalIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier issued to this resource by an external identity provider.'),
        ),
      ]),
      UniqueAttribute: v.intersect([
        UniqueAttributeSchema,
        v.pipe(v.any(), v.description("An entity attribute that's unique to a specific entity.")),
      ]),
    }),
  ),
  v.description(
    'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute.',
  ),
)

export type AlternateIdentifier = v.InferOutput<typeof AlternateIdentifierSchema>

export const GetGroupIdRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  AlternateIdentifier: v.intersect([
    AlternateIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid path is <code>displayName</code>.',
      ),
    ),
  ]),
})

export type GetGroupIdRequest = v.InferOutput<typeof GetGroupIdRequestSchema>

export const GetGroupMembershipIdResponseSchema = v.object({
  MembershipId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for a <code>GroupMembership</code> in an identity store.'),
    ),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type GetGroupMembershipIdResponse = v.InferOutput<typeof GetGroupMembershipIdResponseSchema>

export const GetGroupMembershipIdRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  MemberId: v.intersect([
    MemberIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
      ),
    ),
  ]),
})

export type GetGroupMembershipIdRequest = v.InferOutput<typeof GetGroupMembershipIdRequestSchema>

export const GetUserIdResponseSchema = v.object({
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
  ]),
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
})

export type GetUserIdResponse = v.InferOutput<typeof GetUserIdResponseSchema>

export const GetUserIdRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  AlternateIdentifier: v.intersect([
    AlternateIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid paths are <code>userName</code> and <code>emails.value</code>.',
      ),
    ),
  ]),
})

export type GetUserIdRequest = v.InferOutput<typeof GetUserIdRequestSchema>

export const GroupMembershipExistenceResultSchema = v.pipe(
  v.partial(
    v.object({
      GroupId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
      ]),
      MemberId: v.intersect([
        MemberIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          ),
        ),
      ]),
      MembershipExists: v.intersect([
        SensitiveBooleanTypeSchema,
        v.pipe(v.any(), v.description('Indicates whether a membership relation exists or not.')),
      ]),
    }),
  ),
  v.description('Indicates whether a resource is a member of a group in the identity store.'),
)

export type GroupMembershipExistenceResult = v.InferOutput<
  typeof GroupMembershipExistenceResultSchema
>

export const GroupMembershipExistenceResultsSchema = v.array(GroupMembershipExistenceResultSchema)

export type GroupMembershipExistenceResults = v.InferOutput<
  typeof GroupMembershipExistenceResultsSchema
>

export const IsMemberInGroupsResponseSchema = v.object({
  Results: v.intersect([
    GroupMembershipExistenceResultsSchema,
    v.pipe(v.any(), v.description('A list containing the results of membership existence checks.')),
  ]),
})

export type IsMemberInGroupsResponse = v.InferOutput<typeof IsMemberInGroupsResponseSchema>

export const GroupIdsSchema = v.pipe(v.array(ResourceIdSchema), v.minLength(1), v.maxLength(100))

export type GroupIds = v.InferOutput<typeof GroupIdsSchema>

export const IsMemberInGroupsRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  MemberId: v.intersect([
    MemberIdSchema,
    v.pipe(v.any(), v.description('An object containing the identifier of a group member.')),
  ]),
  GroupIds: v.intersect([
    GroupIdsSchema,
    v.pipe(v.any(), v.description('A list of identifiers for groups in the identity store.')),
  ]),
})

export type IsMemberInGroupsRequest = v.InferOutput<typeof IsMemberInGroupsRequestSchema>

export const GroupMembershipSchema = v.pipe(
  v.object({
    IdentityStoreId: v.intersect([
      IdentityStoreIdSchema,
      v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
    ]),
    MembershipId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for a <code>GroupMembership</code> object in an identity store.',
          ),
        ),
      ]),
    ),
    GroupId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
      ]),
    ),
    MemberId: v.optional(
      v.intersect([
        MemberIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the identifiers for a group, a group member, and a <code>GroupMembership</code> object in the identity store.',
  ),
)

export type GroupMembership = v.InferOutput<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = v.array(GroupMembershipSchema)

export type GroupMemberships = v.InferOutput<typeof GroupMembershipsSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[-a-zA-Z0-9+=\/:]*/),
  v.minCodePoints(1),
  v.maxCodePoints(65535),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListGroupMembershipsResponseSchema = v.object({
  GroupMemberships: v.intersect([
    GroupMembershipsSchema,
    v.pipe(v.any(), v.description('A list of <code>GroupMembership</code> objects in the group.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
})

export type ListGroupMembershipsResponse = v.InferOutput<typeof ListGroupMembershipsResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListGroupMembershipsRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned per request. This parameter is used in all <code>List</code> requests to specify how many results to return in one page.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code> and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
})

export type ListGroupMembershipsRequest = v.InferOutput<typeof ListGroupMembershipsRequestSchema>

export const ListGroupMembershipsForMemberResponseSchema = v.object({
  GroupMemberships: v.intersect([
    GroupMembershipsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of <code>GroupMembership</code> objects in the group for a specified member.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page. ',
        ),
      ),
    ]),
  ),
})

export type ListGroupMembershipsForMemberResponse = v.InferOutput<
  typeof ListGroupMembershipsForMemberResponseSchema
>

export const ListGroupMembershipsForMemberRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  MemberId: v.intersect([
    MemberIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
})

export type ListGroupMembershipsForMemberRequest = v.InferOutput<
  typeof ListGroupMembershipsForMemberRequestSchema
>

export const GroupSchema = v.pipe(
  v.object({
    GroupId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
    ]),
    DisplayName: v.optional(
      v.intersect([
        GroupDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The display name value for the group. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time the group is created and stored as an attribute of the group object in the identity store.',
          ),
        ),
      ]),
    ),
    ExternalIds: v.optional(
      v.intersect([
        ExternalIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('A string containing a description of the specified group.')),
      ]),
    ),
    IdentityStoreId: v.intersect([
      IdentityStoreIdSchema,
      v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
    ]),
  }),
  v.description('A group object that contains the metadata and attributes for a specified group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.array(GroupSchema)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const ListGroupsResponseSchema = v.object({
  Groups: v.intersect([
    GroupsSchema,
    v.pipe(v.any(), v.description('A list of <code>Group</code> objects in the identity store.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it1 is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
})

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const FilterSchema = v.pipe(
  v.object({
    AttributePath: v.intersect([
      AttributePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The attribute path that is used to specify which attribute name to search. Length limit is 255 characters. For example, <code>UserName</code> is a valid attribute path for the <code>ListUsers</code> API, and <code>DisplayName</code> is a valid attribute path for the <code>ListGroups</code> API.',
        ),
      ),
    ]),
    AttributeValue: v.intersect([
      SensitiveStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the data for an attribute. Each attribute value is described as a name-value pair. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A query filter used by <code>ListUsers</code> and <code>ListGroups</code>. This filter object provides the attribute name and attribute value to search users or groups.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(1))

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ListGroupsRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
})

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const UserSchema = v.pipe(
  v.object({
    UserName: v.optional(
      v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
          ),
        ),
      ]),
    ),
    UserId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
    ]),
    ExternalIds: v.optional(
      v.intersect([
        ExternalIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('An object containing the name of the user.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string containing the name of the user that is formatted for display when the user is referenced. For example, "John Doe."',
          ),
        ),
      ]),
    ),
    NickName: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('A string containing an alternate name for the user.')),
      ]),
    ),
    ProfileUrl: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string containing a URL that might be associated with the user.'),
        ),
      ]),
    ),
    Emails: v.optional(
      v.intersect([
        EmailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Email</code> objects containing email addresses associated with the user.',
          ),
        ),
      ]),
    ),
    Addresses: v.optional(
      v.intersect([
        AddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Address</code> objects containing addresses associated with the user.',
          ),
        ),
      ]),
    ),
    PhoneNumbers: v.optional(
      v.intersect([
        PhoneNumbersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
          ),
        ),
      ]),
    ),
    UserType: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
          ),
        ),
      ]),
    ),
    Title: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
          ),
        ),
      ]),
    ),
    PreferredLanguage: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string containing the preferred language of the user. For example, "American English" or "en-us."',
          ),
        ),
      ]),
    ),
    Locale: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description('A string containing the geographical region or location of the user.'),
        ),
      ]),
    ),
    Timezone: v.optional(
      v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(v.any(), v.description('A string containing the time zone of the user.')),
      ]),
    ),
    IdentityStoreId: v.intersect([
      IdentityStoreIdSchema,
      v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
    ]),
  }),
  v.description('A user object that contains the metadata and attributes for a specified user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.array(UserSchema)

export type Users = v.InferOutput<typeof UsersSchema>

export const ListUsersResponseSchema = v.object({
  Users: v.intersect([
    UsersSchema,
    v.pipe(v.any(), v.description('A list of <code>User</code> objects in the identity store.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
})

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
})

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const UpdateGroupResponseSchema = v.partial(v.object({}))

export type UpdateGroupResponse = v.InferOutput<typeof UpdateGroupResponseSchema>

export const AttributeOperationSchema = v.pipe(
  v.object({
    AttributePath: v.intersect([
      AttributePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
        ),
      ),
    ]),
    AttributeValue: v.optional(
      v.intersect([
        AttributeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An operation that applies to the requested group. This operation might add, replace, or remove an attribute.',
  ),
)

export type AttributeOperation = v.InferOutput<typeof AttributeOperationSchema>

export const AttributeOperationsSchema = v.pipe(
  v.array(AttributeOperationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type AttributeOperations = v.InferOutput<typeof AttributeOperationsSchema>

export const UpdateGroupRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  GroupId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
  ]),
  Operations: v.intersect([
    AttributeOperationsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of <code>AttributeOperation</code> objects to apply to the requested group. These operations might add, replace, or remove an attribute.',
      ),
    ),
  ]),
})

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateUserResponseSchema = v.partial(v.object({}))

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = v.object({
  IdentityStoreId: v.intersect([
    IdentityStoreIdSchema,
    v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
  ]),
  UserId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier for a user in the identity store.')),
  ]),
  Operations: v.intersect([
    AttributeOperationsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of <code>AttributeOperation</code> objects to apply to the requested user. These operations might add, replace, or remove an attribute.',
      ),
    ),
  ]),
})

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSIdentityStoreCreateGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.CreateGroup'),
  }),
  json: CreateGroupRequestSchema,
  response: CreateGroupResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreCreateGroupMembershipHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.CreateGroupMembership'),
  }),
  json: CreateGroupMembershipRequestSchema,
  response: CreateGroupMembershipResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreCreateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDeleteGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DeleteGroup'),
  }),
  json: DeleteGroupRequestSchema,
  response: DeleteGroupResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDeleteGroupMembershipHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DeleteGroupMembership'),
  }),
  json: DeleteGroupMembershipRequestSchema,
  response: DeleteGroupMembershipResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
  response: DeleteUserResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDescribeGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DescribeGroup'),
  }),
  json: DescribeGroupRequestSchema,
  response: DescribeGroupResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDescribeGroupMembershipHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DescribeGroupMembership'),
  }),
  json: DescribeGroupMembershipRequestSchema,
  response: DescribeGroupMembershipResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreDescribeUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.DescribeUser'),
  }),
  json: DescribeUserRequestSchema,
  response: DescribeUserResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreGetGroupIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.GetGroupId'),
  }),
  json: GetGroupIdRequestSchema,
  response: GetGroupIdResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreGetGroupMembershipIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.GetGroupMembershipId'),
  }),
  json: GetGroupMembershipIdRequestSchema,
  response: GetGroupMembershipIdResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreGetUserIdHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.GetUserId'),
  }),
  json: GetUserIdRequestSchema,
  response: GetUserIdResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreIsMemberInGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.IsMemberInGroups'),
  }),
  json: IsMemberInGroupsRequestSchema,
  response: IsMemberInGroupsResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreListGroupMembershipsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.ListGroupMemberships'),
  }),
  json: ListGroupMembershipsRequestSchema,
  response: ListGroupMembershipsResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.ListGroupMembershipsForMember'),
  }),
  json: ListGroupMembershipsForMemberRequestSchema,
  response: ListGroupMembershipsForMemberResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreListGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.ListGroups'),
  }),
  json: ListGroupsRequestSchema,
  response: ListGroupsResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreListUsersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreUpdateGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.UpdateGroup'),
  }),
  json: UpdateGroupRequestSchema,
  response: UpdateGroupResponseSchema,
})

export const postXAmzTargetAWSIdentityStoreUpdateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSIdentityStore.UpdateUser'),
  }),
  json: UpdateUserRequestSchema,
  response: UpdateUserResponseSchema,
})
