import { Type, type Static } from 'typebox'

export const ResourceIdSchema = Type.String({
  pattern:
    '([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}',
  minLength: 1,
  maxLength: 47,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const IdentityStoreIdSchema = Type.String({
  pattern: 'd-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 1,
  maxLength: 36,
})

export type IdentityStoreId = Static<typeof IdentityStoreIdSchema>

export const CreateGroupResponseSchema = Type.Object({
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier of the newly created group in the identity store.' }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const GroupDisplayNameSchema = Type.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+',
  minLength: 1,
  maxLength: 1024,
})

export type GroupDisplayName = Static<typeof GroupDisplayNameSchema>

export const SensitiveStringTypeSchema = Type.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+',
  minLength: 1,
  maxLength: 1024,
})

export type SensitiveStringType = Static<typeof SensitiveStringTypeSchema>

export const CreateGroupRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      GroupDisplayNameSchema,
      Type.Any({
        description:
          'A string containing the name of the group. This value is commonly displayed when the group is referenced. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string containing the description of the group.' }),
    ]),
  ),
})

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const CreateGroupMembershipResponseSchema = Type.Object({
  MembershipId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({
      description:
        'The identifier for a newly created <code>GroupMembership</code> in an identity store.',
    }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type CreateGroupMembershipResponse = Static<typeof CreateGroupMembershipResponseSchema>

export const MemberIdSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'An object containing the identifiers of resources that can be members.',
        }),
      ]),
    ),
  },
  { description: 'An object containing the identifier of a group member.' },
)

export type MemberId = Static<typeof MemberIdSchema>

export const CreateGroupMembershipRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  MemberId: Type.Intersect([
    MemberIdSchema,
    Type.Any({
      description:
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    }),
  ]),
})

export type CreateGroupMembershipRequest = Static<typeof CreateGroupMembershipRequestSchema>

export const CreateUserResponseSchema = Type.Object({
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier of the newly created user in the identity store.' }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const UserNameSchema = Type.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export type UserName = Static<typeof UserNameSchema>

export const NameSchema = Type.Object(
  {
    Formatted: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string containing a formatted version of the name for display.',
        }),
      ]),
    ),
    FamilyName: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The family name of the user.' }),
      ]),
    ),
    GivenName: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The given name of the user.' }),
      ]),
    ),
    MiddleName: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The middle name of the user.' }),
      ]),
    ),
    HonorificPrefix: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The honorific prefix of the user. For example, "Dr."' }),
      ]),
    ),
    HonorificSuffix: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The honorific suffix of the user. For example, "M.D."' }),
      ]),
    ),
  },
  { description: 'The full name of the user.' },
)

export type Name = Static<typeof NameSchema>

export const SensitiveBooleanTypeSchema = Type.Boolean()

export type SensitiveBooleanType = Static<typeof SensitiveBooleanTypeSchema>

export const EmailSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string containing an email address. For example, "johndoe@amazon.com."',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string representing the type of address. For example, "Work."',
        }),
      ]),
    ),
    Primary: Type.Optional(
      Type.Intersect([
        SensitiveBooleanTypeSchema,
        Type.Any({
          description:
            'A Boolean value representing whether this is the primary email address for the associated resource.',
        }),
      ]),
    ),
  },
  { description: 'The email address associated with the user.' },
)

export type Email = Static<typeof EmailSchema>

export const EmailsSchema = Type.Array(EmailSchema, { minItems: 1, maxItems: 1 })

export type Emails = Static<typeof EmailsSchema>

export const AddressSchema = Type.Object(
  {
    StreetAddress: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The street of the address.' }),
      ]),
    ),
    Locality: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'A string of the address locality.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The region of the address.' }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The postal code of the address.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'The country of the address.' }),
      ]),
    ),
    Formatted: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string containing a formatted version of the address for display.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string representing the type of address. For example, "Home."',
        }),
      ]),
    ),
    Primary: Type.Optional(
      Type.Intersect([
        SensitiveBooleanTypeSchema,
        Type.Any({
          description:
            'A Boolean value representing whether this is the primary address for the associated resource.',
        }),
      ]),
    ),
  },
  { description: 'The address associated with the specified user.' },
)

export type Address = Static<typeof AddressSchema>

export const AddressesSchema = Type.Array(AddressSchema, { minItems: 1, maxItems: 1 })

export type Addresses = Static<typeof AddressesSchema>

export const PhoneNumberSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'A string containing a phone number. For example, "8675309" or "+1 (800) 123-4567".',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string representing the type of a phone number. For example, "Mobile."',
        }),
      ]),
    ),
    Primary: Type.Optional(
      Type.Intersect([
        SensitiveBooleanTypeSchema,
        Type.Any({
          description:
            'A Boolean value representing whether this is the primary phone number for the associated resource.',
        }),
      ]),
    ),
  },
  { description: 'The phone number associated with the user.' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhoneNumbersSchema = Type.Array(PhoneNumberSchema, { minItems: 1, maxItems: 1 })

export type PhoneNumbers = Static<typeof PhoneNumbersSchema>

export const CreateUserRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  UserName: Type.Optional(
    Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({ description: 'An object containing the name of the user.' }),
    ]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'A string containing the name of the user. This value is typically formatted for display when the user is referenced. For example, "John Doe." ',
      }),
    ]),
  ),
  NickName: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string containing an alternate name for the user.' }),
    ]),
  ),
  ProfileUrl: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description: 'A string containing a URL that might be associated with the user.',
      }),
    ]),
  ),
  Emails: Type.Optional(
    Type.Intersect([
      EmailsSchema,
      Type.Any({
        description:
          'A list of <code>Email</code> objects containing email addresses associated with the user.',
      }),
    ]),
  ),
  Addresses: Type.Optional(
    Type.Intersect([
      AddressesSchema,
      Type.Any({
        description:
          'A list of <code>Address</code> objects containing addresses associated with the user.',
      }),
    ]),
  ),
  PhoneNumbers: Type.Optional(
    Type.Intersect([
      PhoneNumbersSchema,
      Type.Any({
        description:
          'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
      }),
    ]),
  ),
  UserType: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
      }),
    ]),
  ),
  Title: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
      }),
    ]),
  ),
  PreferredLanguage: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'A string containing the preferred language of the user. For example, "American English" or "en-us."',
      }),
    ]),
  ),
  Locale: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description: 'A string containing the geographical region or location of the user.',
      }),
    ]),
  ),
  Timezone: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string containing the time zone of the user.' }),
    ]),
  ),
})

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const DeleteGroupResponseSchema = Type.Object({})

export type DeleteGroupResponse = Static<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
})

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteGroupMembershipResponseSchema = Type.Object({})

export type DeleteGroupMembershipResponse = Static<typeof DeleteGroupMembershipResponseSchema>

export const DeleteGroupMembershipRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  MembershipId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({
      description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
    }),
  ]),
})

export type DeleteGroupMembershipRequest = Static<typeof DeleteGroupMembershipRequestSchema>

export const DeleteUserResponseSchema = Type.Object({})

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a user in the identity store.' }),
  ]),
})

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const ExternalIdIssuerSchema = Type.String({
  pattern:
    '\\(\\?!\\(\\?i\\)\\(arn\\|aws\\):\\)[\\p\\{L\\}\\p\\{M\\}\\p\\{S\\}\\p\\{N\\}\\p\\{P\\}]\\+',
  minLength: 1,
  maxLength: 100,
})

export type ExternalIdIssuer = Static<typeof ExternalIdIssuerSchema>

export const ExternalIdIdentifierSchema = Type.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 256,
})

export type ExternalIdIdentifier = Static<typeof ExternalIdIdentifierSchema>

export const ExternalIdSchema = Type.Object(
  {
    Issuer: Type.Intersect([
      ExternalIdIssuerSchema,
      Type.Any({ description: 'The issuer for an external identifier.' }),
    ]),
    Id: Type.Intersect([
      ExternalIdIdentifierSchema,
      Type.Any({
        description: 'The identifier issued to this resource by an external identity provider.',
      }),
    ]),
  },
  { description: 'The identifier issued to this resource by an external identity provider.' },
)

export type ExternalId = Static<typeof ExternalIdSchema>

export const ExternalIdsSchema = Type.Array(ExternalIdSchema, { minItems: 1, maxItems: 10 })

export type ExternalIds = Static<typeof ExternalIdsSchema>

export const DescribeGroupResponseSchema = Type.Object({
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      GroupDisplayNameSchema,
      Type.Any({
        description:
          'The group’s display name value. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time that the group is created and stored as an attribute of the group object in the identity store.',
      }),
    ]),
  ),
  ExternalIds: Type.Optional(
    Type.Intersect([
      ExternalIdsSchema,
      Type.Any({
        description:
          'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string containing a description of the group.' }),
    ]),
  ),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type DescribeGroupResponse = Static<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({
      description:
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
})

export type DescribeGroupRequest = Static<typeof DescribeGroupRequestSchema>

export const DescribeGroupMembershipResponseSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  MembershipId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({
      description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
    }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  MemberId: MemberIdSchema,
})

export type DescribeGroupMembershipResponse = Static<typeof DescribeGroupMembershipResponseSchema>

export const DescribeGroupMembershipRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  MembershipId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({
      description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
    }),
  ]),
})

export type DescribeGroupMembershipRequest = Static<typeof DescribeGroupMembershipRequestSchema>

export const DescribeUserResponseSchema = Type.Object({
  UserName: Type.Optional(
    Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
      }),
    ]),
  ),
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a user in the identity store.' }),
  ]),
  ExternalIds: Type.Optional(
    Type.Intersect([
      ExternalIdsSchema,
      Type.Any({
        description:
          'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the user.' })]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'The display name of the user.' }),
    ]),
  ),
  NickName: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'An alternative descriptive name for the user.' }),
    ]),
  ),
  ProfileUrl: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: "A URL link for the user's profile." }),
    ]),
  ),
  Emails: Type.Optional(
    Type.Intersect([EmailsSchema, Type.Any({ description: 'The email address of the user.' })]),
  ),
  Addresses: Type.Optional(
    Type.Intersect([
      AddressesSchema,
      Type.Any({ description: 'The physical address of the user.' }),
    ]),
  ),
  PhoneNumbers: Type.Optional(
    Type.Intersect([
      PhoneNumbersSchema,
      Type.Any({
        description: 'A list of <code>PhoneNumber</code> objects associated with a user.',
      }),
    ]),
  ),
  UserType: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string indicating the type of user.' }),
    ]),
  ),
  Title: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'A string containing the title of the user.' }),
    ]),
  ),
  PreferredLanguage: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'The preferred language of the user.' }),
    ]),
  ),
  Locale: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description: 'A string containing the geographical region or location of the user.',
      }),
    ]),
  ),
  Timezone: Type.Optional(
    Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({ description: 'The time zone for a user.' }),
    ]),
  ),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({
      description:
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    }),
  ]),
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a user in the identity store.' }),
  ]),
})

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const GetGroupIdResponseSchema = Type.Object({
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type GetGroupIdResponse = Static<typeof GetGroupIdResponseSchema>

export const AttributePathSchema = Type.String({
  pattern: '\\p{L}+(?:\\.\\p{L}+){0,2}',
  minLength: 1,
  maxLength: 255,
})

export type AttributePath = Static<typeof AttributePathSchema>

export const AttributeValueSchema = Type.Object(
  {},
  {
    description:
      'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
  },
)

export type AttributeValue = Static<typeof AttributeValueSchema>

export const UniqueAttributeSchema = Type.Object(
  {
    AttributePath: Type.Intersect([
      AttributePathSchema,
      Type.Any({
        description:
          'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
      }),
    ]),
    AttributeValue: Type.Intersect([
      AttributeValueSchema,
      Type.Any({
        description:
          'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
      }),
    ]),
  },
  { description: "An entity attribute that's unique to a specific entity." },
)

export type UniqueAttribute = Static<typeof UniqueAttributeSchema>

export const AlternateIdentifierSchema = Type.Object(
  {
    ExternalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description: 'The identifier issued to this resource by an external identity provider.',
        }),
      ]),
    ),
    UniqueAttribute: Type.Optional(
      Type.Intersect([
        UniqueAttributeSchema,
        Type.Any({ description: "An entity attribute that's unique to a specific entity." }),
      ]),
    ),
  },
  {
    description:
      'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute.',
  },
)

export type AlternateIdentifier = Static<typeof AlternateIdentifierSchema>

export const GetGroupIdRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  AlternateIdentifier: Type.Intersect([
    AlternateIdentifierSchema,
    Type.Any({
      description:
        'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid path is <code>displayName</code>.',
    }),
  ]),
})

export type GetGroupIdRequest = Static<typeof GetGroupIdRequestSchema>

export const GetGroupMembershipIdResponseSchema = Type.Object({
  MembershipId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({
      description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
    }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type GetGroupMembershipIdResponse = Static<typeof GetGroupMembershipIdResponseSchema>

export const GetGroupMembershipIdRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  MemberId: Type.Intersect([
    MemberIdSchema,
    Type.Any({
      description:
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    }),
  ]),
})

export type GetGroupMembershipIdRequest = Static<typeof GetGroupMembershipIdRequestSchema>

export const GetUserIdResponseSchema = Type.Object({
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a user in the identity store.' }),
  ]),
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
})

export type GetUserIdResponse = Static<typeof GetUserIdResponseSchema>

export const GetUserIdRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  AlternateIdentifier: Type.Intersect([
    AlternateIdentifierSchema,
    Type.Any({
      description:
        'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid paths are <code>userName</code> and <code>emails.value</code>.',
    }),
  ]),
})

export type GetUserIdRequest = Static<typeof GetUserIdRequestSchema>

export const GroupMembershipExistenceResultSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The identifier for a group in the identity store.' }),
      ]),
    ),
    MemberId: Type.Optional(
      Type.Intersect([
        MemberIdSchema,
        Type.Any({
          description:
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        }),
      ]),
    ),
    MembershipExists: Type.Optional(
      Type.Intersect([
        SensitiveBooleanTypeSchema,
        Type.Any({ description: 'Indicates whether a membership relation exists or not.' }),
      ]),
    ),
  },
  { description: 'Indicates whether a resource is a member of a group in the identity store.' },
)

export type GroupMembershipExistenceResult = Static<typeof GroupMembershipExistenceResultSchema>

export const GroupMembershipExistenceResultsSchema = Type.Array(
  GroupMembershipExistenceResultSchema,
)

export type GroupMembershipExistenceResults = Static<typeof GroupMembershipExistenceResultsSchema>

export const IsMemberInGroupsResponseSchema = Type.Object({
  Results: Type.Intersect([
    GroupMembershipExistenceResultsSchema,
    Type.Any({ description: 'A list containing the results of membership existence checks.' }),
  ]),
})

export type IsMemberInGroupsResponse = Static<typeof IsMemberInGroupsResponseSchema>

export const GroupIdsSchema = Type.Array(ResourceIdSchema, { minItems: 1, maxItems: 100 })

export type GroupIds = Static<typeof GroupIdsSchema>

export const IsMemberInGroupsRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  MemberId: Type.Intersect([
    MemberIdSchema,
    Type.Any({ description: 'An object containing the identifier of a group member.' }),
  ]),
  GroupIds: Type.Intersect([
    GroupIdsSchema,
    Type.Any({ description: 'A list of identifiers for groups in the identity store.' }),
  ]),
})

export type IsMemberInGroupsRequest = Static<typeof IsMemberInGroupsRequestSchema>

export const GroupMembershipSchema = Type.Object(
  {
    IdentityStoreId: Type.Intersect([
      IdentityStoreIdSchema,
      Type.Any({ description: 'The globally unique identifier for the identity store.' }),
    ]),
    MembershipId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The identifier for a <code>GroupMembership</code> object in an identity store.',
        }),
      ]),
    ),
    GroupId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The identifier for a group in the identity store.' }),
      ]),
    ),
    MemberId: Type.Optional(
      Type.Intersect([
        MemberIdSchema,
        Type.Any({
          description:
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        }),
      ]),
    ),
  },
  {
    description:
      'Contains the identifiers for a group, a group member, and a <code>GroupMembership</code> object in the identity store.',
  },
)

export type GroupMembership = Static<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = Type.Array(GroupMembershipSchema)

export type GroupMemberships = Static<typeof GroupMembershipsSchema>

export const NextTokenSchema = Type.String({
  pattern: '[-a-zA-Z0-9+=/:]*',
  minLength: 1,
  maxLength: 65535,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListGroupMembershipsResponseSchema = Type.Object({
  GroupMemberships: Type.Intersect([
    GroupMembershipsSchema,
    Type.Any({ description: 'A list of <code>GroupMembership</code> objects in the group.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
})

export type ListGroupMembershipsResponse = Static<typeof ListGroupMembershipsResponseSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListGroupMembershipsRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to be returned per request. This parameter is used in all <code>List</code> requests to specify how many results to return in one page.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code> and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
})

export type ListGroupMembershipsRequest = Static<typeof ListGroupMembershipsRequestSchema>

export const ListGroupMembershipsForMemberResponseSchema = Type.Object({
  GroupMemberships: Type.Intersect([
    GroupMembershipsSchema,
    Type.Any({
      description:
        'A list of <code>GroupMembership</code> objects in the group for a specified member.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page. ',
      }),
    ]),
  ),
})

export type ListGroupMembershipsForMemberResponse = Static<
  typeof ListGroupMembershipsForMemberResponseSchema
>

export const ListGroupMembershipsForMemberRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  MemberId: Type.Intersect([
    MemberIdSchema,
    Type.Any({
      description:
        'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
})

export type ListGroupMembershipsForMemberRequest = Static<
  typeof ListGroupMembershipsForMemberRequestSchema
>

export const GroupSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier for a group in the identity store.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        GroupDisplayNameSchema,
        Type.Any({
          description:
            'The display name value for the group. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time the group is created and stored as an attribute of the group object in the identity store.',
        }),
      ]),
    ),
    ExternalIds: Type.Optional(
      Type.Intersect([
        ExternalIdsSchema,
        Type.Any({
          description:
            'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'A string containing a description of the specified group.' }),
      ]),
    ),
    IdentityStoreId: Type.Intersect([
      IdentityStoreIdSchema,
      Type.Any({ description: 'The globally unique identifier for the identity store.' }),
    ]),
  },
  {
    description: 'A group object that contains the metadata and attributes for a specified group.',
  },
)

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Array(GroupSchema)

export type Groups = Static<typeof GroupsSchema>

export const ListGroupsResponseSchema = Type.Object({
  Groups: Type.Intersect([
    GroupsSchema,
    Type.Any({ description: 'A list of <code>Group</code> objects in the identity store.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it1 is used in the API request to search for the next page.',
      }),
    ]),
  ),
})

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const FilterSchema = Type.Object(
  {
    AttributePath: Type.Intersect([
      AttributePathSchema,
      Type.Any({
        description:
          'The attribute path that is used to specify which attribute name to search. Length limit is 255 characters. For example, <code>UserName</code> is a valid attribute path for the <code>ListUsers</code> API, and <code>DisplayName</code> is a valid attribute path for the <code>ListGroups</code> API.',
      }),
    ]),
    AttributeValue: Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'Represents the data for an attribute. Each attribute value is described as a name-value pair. ',
      }),
    ]),
  },
  {
    description:
      'A query filter used by <code>ListUsers</code> and <code>ListGroups</code>. This filter object provides the attribute name and attribute value to search users or groups.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { minItems: 0, maxItems: 1 })

export type Filters = Static<typeof FiltersSchema>

export const ListGroupsRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({
      description:
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FiltersSchema,
      Type.Any({
        description:
          'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
        deprecated: true,
      }),
    ]),
  ),
})

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const UserSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
        }),
      ]),
    ),
    UserId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier for a user in the identity store.' }),
    ]),
    ExternalIds: Type.Optional(
      Type.Intersect([
        ExternalIdsSchema,
        Type.Any({
          description:
            'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'An object containing the name of the user.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'A string containing the name of the user that is formatted for display when the user is referenced. For example, "John Doe."',
        }),
      ]),
    ),
    NickName: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'A string containing an alternate name for the user.' }),
      ]),
    ),
    ProfileUrl: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string containing a URL that might be associated with the user.',
        }),
      ]),
    ),
    Emails: Type.Optional(
      Type.Intersect([
        EmailsSchema,
        Type.Any({
          description:
            'A list of <code>Email</code> objects containing email addresses associated with the user.',
        }),
      ]),
    ),
    Addresses: Type.Optional(
      Type.Intersect([
        AddressesSchema,
        Type.Any({
          description:
            'A list of <code>Address</code> objects containing addresses associated with the user.',
        }),
      ]),
    ),
    PhoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumbersSchema,
        Type.Any({
          description:
            'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
        }),
      ]),
    ),
    UserType: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
        }),
      ]),
    ),
    PreferredLanguage: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'A string containing the preferred language of the user. For example, "American English" or "en-us."',
        }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description: 'A string containing the geographical region or location of the user.',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({ description: 'A string containing the time zone of the user.' }),
      ]),
    ),
    IdentityStoreId: Type.Intersect([
      IdentityStoreIdSchema,
      Type.Any({ description: 'The globally unique identifier for the identity store.' }),
    ]),
  },
  { description: 'A user object that contains the metadata and attributes for a specified user.' },
)

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Array(UserSchema)

export type Users = Static<typeof UsersSchema>

export const ListUsersResponseSchema = Type.Object({
  Users: Type.Intersect([
    UsersSchema,
    Type.Any({ description: 'A list of <code>User</code> objects in the identity store.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
})

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({
      description:
        'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FiltersSchema,
      Type.Any({
        description:
          'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
        deprecated: true,
      }),
    ]),
  ),
})

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const UpdateGroupResponseSchema = Type.Object({})

export type UpdateGroupResponse = Static<typeof UpdateGroupResponseSchema>

export const AttributeOperationSchema = Type.Object(
  {
    AttributePath: Type.Intersect([
      AttributePathSchema,
      Type.Any({
        description:
          'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
      }),
    ]),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({
          description:
            'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
        }),
      ]),
    ),
  },
  {
    description:
      'An operation that applies to the requested group. This operation might add, replace, or remove an attribute.',
  },
)

export type AttributeOperation = Static<typeof AttributeOperationSchema>

export const AttributeOperationsSchema = Type.Array(AttributeOperationSchema, {
  minItems: 1,
  maxItems: 100,
})

export type AttributeOperations = Static<typeof AttributeOperationsSchema>

export const UpdateGroupRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  GroupId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a group in the identity store.' }),
  ]),
  Operations: Type.Intersect([
    AttributeOperationsSchema,
    Type.Any({
      description:
        'A list of <code>AttributeOperation</code> objects to apply to the requested group. These operations might add, replace, or remove an attribute.',
    }),
  ]),
})

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateUserResponseSchema = Type.Object({})

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = Type.Object({
  IdentityStoreId: Type.Intersect([
    IdentityStoreIdSchema,
    Type.Any({ description: 'The globally unique identifier for the identity store.' }),
  ]),
  UserId: Type.Intersect([
    ResourceIdSchema,
    Type.Any({ description: 'The identifier for a user in the identity store.' }),
  ]),
  Operations: Type.Intersect([
    AttributeOperationsSchema,
    Type.Any({
      description:
        'A list of <code>AttributeOperation</code> objects to apply to the requested user. These operations might add, replace, or remove an attribute.',
    }),
  ]),
})

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
