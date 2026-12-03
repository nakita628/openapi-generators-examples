import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceIdSchema = z
  .string()
  .regex(
    /([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}/,
  )
  .min(1)
  .max(47)
  .meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const IdentityStoreIdSchema = z
  .string()
  .regex(/d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .min(1)
  .max(36)
  .meta({ ref: 'IdentityStoreId' })

export type IdentityStoreId = z.infer<typeof IdentityStoreIdSchema>

export const CreateGroupResponseSchema = z
  .object({
    GroupId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the newly created group in the identity store.' }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'CreateGroupResponse' })

export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>

export const GroupDisplayNameSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  ]+/u)
  .min(1)
  .max(1024)
  .meta({ ref: 'GroupDisplayName' })

export type GroupDisplayName = z.infer<typeof GroupDisplayNameSchema>

export const SensitiveStringTypeSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}\t\n\r  　]+/u)
  .min(1)
  .max(1024)
  .meta({ ref: 'SensitiveStringType' })

export type SensitiveStringType = z.infer<typeof SensitiveStringTypeSchema>

export const CreateGroupRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    DisplayName: z
      .intersection(
        GroupDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the name of the group. This value is commonly displayed when the group is referenced. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing the description of the group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupRequest' })

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const CreateGroupMembershipResponseSchema = z
  .object({
    MembershipId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for a newly created <code>GroupMembership</code> in an identity store.',
        }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'CreateGroupMembershipResponse' })

export type CreateGroupMembershipResponse = z.infer<typeof CreateGroupMembershipResponseSchema>

export const MemberIdSchema = z
  .object({
    UserId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'An object containing the identifiers of resources that can be members.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object containing the identifier of a group member.' })
  .meta({ ref: 'MemberId' })

export type MemberId = z.infer<typeof MemberIdSchema>

export const CreateGroupMembershipRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    MemberId: z.intersection(
      MemberIdSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        }),
    ),
  })
  .meta({ ref: 'CreateGroupMembershipRequest' })

export type CreateGroupMembershipRequest = z.infer<typeof CreateGroupMembershipRequestSchema>

export const CreateUserResponseSchema = z
  .object({
    UserId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the newly created user in the identity store.' }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'CreateUserResponse' })

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const UserNameSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(128)
  .meta({ ref: 'UserName' })

export type UserName = z.infer<typeof UserNameSchema>

export const NameSchema = z
  .object({
    Formatted: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing a formatted version of the name for display.',
          }),
      )
      .exactOptional(),
    FamilyName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The family name of the user.' }),
      )
      .exactOptional(),
    GivenName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The given name of the user.' }),
      )
      .exactOptional(),
    MiddleName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The middle name of the user.' }),
      )
      .exactOptional(),
    HonorificPrefix: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The honorific prefix of the user. For example, "Dr."' }),
      )
      .exactOptional(),
    HonorificSuffix: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The honorific suffix of the user. For example, "M.D."' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The full name of the user.' })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const SensitiveBooleanTypeSchema = z.boolean().meta({ ref: 'SensitiveBooleanType' })

export type SensitiveBooleanType = z.infer<typeof SensitiveBooleanTypeSchema>

export const EmailSchema = z
  .object({
    Value: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing an email address. For example, "johndoe@amazon.com."',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({ description: 'A string representing the type of address. For example, "Work."' }),
      )
      .exactOptional(),
    Primary: z
      .intersection(
        SensitiveBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value representing whether this is the primary email address for the associated resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The email address associated with the user.' })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const EmailsSchema = z.array(EmailSchema).length(1).meta({ ref: 'Emails' })

export type Emails = z.infer<typeof EmailsSchema>

export const AddressSchema = z
  .object({
    StreetAddress: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The street of the address.' }),
      )
      .exactOptional(),
    Locality: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string of the address locality.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The region of the address.' }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The postal code of the address.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The country of the address.' }),
      )
      .exactOptional(),
    Formatted: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing a formatted version of the address for display.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({ description: 'A string representing the type of address. For example, "Home."' }),
      )
      .exactOptional(),
    Primary: z
      .intersection(
        SensitiveBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value representing whether this is the primary address for the associated resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The address associated with the specified user.' })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AddressesSchema = z.array(AddressSchema).length(1).meta({ ref: 'Addresses' })

export type Addresses = z.infer<typeof AddressesSchema>

export const PhoneNumberSchema = z
  .object({
    Value: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing a phone number. For example, "8675309" or "+1 (800) 123-4567".',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string representing the type of a phone number. For example, "Mobile."',
          }),
      )
      .exactOptional(),
    Primary: z
      .intersection(
        SensitiveBooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value representing whether this is the primary phone number for the associated resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The phone number associated with the user.' })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhoneNumbersSchema = z.array(PhoneNumberSchema).length(1).meta({ ref: 'PhoneNumbers' })

export type PhoneNumbers = z.infer<typeof PhoneNumbersSchema>

export const CreateUserRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store. "Administrator" and "AWSAdministrators" are reserved names and can\'t be used for users or groups.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'An object containing the name of the user.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the name of the user. This value is typically formatted for display when the user is referenced. For example, "John Doe." ',
          }),
      )
      .exactOptional(),
    NickName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing an alternate name for the user.' }),
      )
      .exactOptional(),
    ProfileUrl: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing a URL that might be associated with the user.',
          }),
      )
      .exactOptional(),
    Emails: z
      .intersection(
        EmailsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Email</code> objects containing email addresses associated with the user.',
          }),
      )
      .exactOptional(),
    Addresses: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Address</code> objects containing addresses associated with the user.',
          }),
      )
      .exactOptional(),
    PhoneNumbers: z
      .intersection(
        PhoneNumbersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
          }),
      )
      .exactOptional(),
    UserType: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
          }),
      )
      .exactOptional(),
    PreferredLanguage: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the preferred language of the user. For example, "American English" or "en-us."',
          }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing the geographical region or location of the user.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing the time zone of the user.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserRequest' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const DeleteGroupResponseSchema = z.object({}).meta({ ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = z.infer<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
  })
  .meta({ ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteGroupMembershipResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteGroupMembershipResponse' })

export type DeleteGroupMembershipResponse = z.infer<typeof DeleteGroupMembershipResponseSchema>

export const DeleteGroupMembershipRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MembershipId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
        }),
    ),
  })
  .meta({ ref: 'DeleteGroupMembershipRequest' })

export type DeleteGroupMembershipRequest = z.infer<typeof DeleteGroupMembershipRequestSchema>

export const DeleteUserResponseSchema = z.object({}).meta({ ref: 'DeleteUserResponse' })

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
  })
  .meta({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const ExternalIdIssuerSchema = z
  .string()
  .regex(/\(\?!\(\?i\)\(arn\|aws\):\)[\p\{L\}\p\{M\}\p\{S\}\p\{N\}\p\{P\}]\+/)
  .min(1)
  .max(100)
  .meta({ ref: 'ExternalIdIssuer' })

export type ExternalIdIssuer = z.infer<typeof ExternalIdIssuerSchema>

export const ExternalIdIdentifierSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(256)
  .meta({ ref: 'ExternalIdIdentifier' })

export type ExternalIdIdentifier = z.infer<typeof ExternalIdIdentifierSchema>

export const ExternalIdSchema = z
  .object({
    Issuer: z.intersection(
      ExternalIdIssuerSchema,
      z.any().meta({ description: 'The issuer for an external identifier.' }),
    ),
    Id: z.intersection(
      ExternalIdIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The identifier issued to this resource by an external identity provider.',
        }),
    ),
  })
  .meta({ description: 'The identifier issued to this resource by an external identity provider.' })
  .meta({ ref: 'ExternalId' })

export type ExternalId = z.infer<typeof ExternalIdSchema>

export const ExternalIdsSchema = z
  .array(ExternalIdSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'ExternalIds' })

export type ExternalIds = z.infer<typeof ExternalIdsSchema>

export const DescribeGroupResponseSchema = z
  .object({
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    DisplayName: z
      .intersection(
        GroupDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The group’s display name value. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time that the group is created and stored as an attribute of the group object in the identity store.',
          }),
      )
      .exactOptional(),
    ExternalIds: z
      .intersection(
        ExternalIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing a description of the group.' }),
      )
      .exactOptional(),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'DescribeGroupResponse' })

export type DescribeGroupResponse = z.infer<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
        }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
  })
  .meta({ ref: 'DescribeGroupRequest' })

export type DescribeGroupRequest = z.infer<typeof DescribeGroupRequestSchema>

export const DescribeGroupMembershipResponseSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MembershipId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
        }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    MemberId: MemberIdSchema,
  })
  .meta({ ref: 'DescribeGroupMembershipResponse' })

export type DescribeGroupMembershipResponse = z.infer<typeof DescribeGroupMembershipResponseSchema>

export const DescribeGroupMembershipRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MembershipId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
        }),
    ),
  })
  .meta({ ref: 'DescribeGroupMembershipRequest' })

export type DescribeGroupMembershipRequest = z.infer<typeof DescribeGroupMembershipRequestSchema>

export const DescribeUserResponseSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
          }),
      )
      .exactOptional(),
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
    ExternalIds: z
      .intersection(
        ExternalIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The display name of the user.' }),
      )
      .exactOptional(),
    NickName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'An alternative descriptive name for the user.' }),
      )
      .exactOptional(),
    ProfileUrl: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: "A URL link for the user's profile." }),
      )
      .exactOptional(),
    Emails: z
      .intersection(EmailsSchema, z.any().meta({ description: 'The email address of the user.' }))
      .exactOptional(),
    Addresses: z
      .intersection(
        AddressesSchema,
        z.any().meta({ description: 'The physical address of the user.' }),
      )
      .exactOptional(),
    PhoneNumbers: z
      .intersection(
        PhoneNumbersSchema,
        z
          .any()
          .meta({
            description: 'A list of <code>PhoneNumber</code> objects associated with a user.',
          }),
      )
      .exactOptional(),
    UserType: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string indicating the type of user.' }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing the title of the user.' }),
      )
      .exactOptional(),
    PreferredLanguage: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The preferred language of the user.' }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing the geographical region or location of the user.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'The time zone for a user.' }),
      )
      .exactOptional(),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'DescribeUserResponse' })

export type DescribeUserResponse = z.infer<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
        }),
    ),
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
  })
  .meta({ ref: 'DescribeUserRequest' })

export type DescribeUserRequest = z.infer<typeof DescribeUserRequestSchema>

export const GetGroupIdResponseSchema = z
  .object({
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'GetGroupIdResponse' })

export type GetGroupIdResponse = z.infer<typeof GetGroupIdResponseSchema>

export const AttributePathSchema = z
  .string()
  .regex(/\p{L}+(?:\.\p{L}+){0,2}/u)
  .min(1)
  .max(255)
  .meta({ ref: 'AttributePath' })

export type AttributePath = z.infer<typeof AttributePathSchema>

export const AttributeValueSchema = z
  .object({})
  .meta({
    description:
      'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
  })
  .meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const UniqueAttributeSchema = z
  .object({
    AttributePath: z.intersection(
      AttributePathSchema,
      z
        .any()
        .meta({
          description:
            'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
        }),
    ),
    AttributeValue: z.intersection(
      AttributeValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
        }),
    ),
  })
  .meta({ description: "An entity attribute that's unique to a specific entity." })
  .meta({ ref: 'UniqueAttribute' })

export type UniqueAttribute = z.infer<typeof UniqueAttributeSchema>

export const AlternateIdentifierSchema = z
  .object({
    ExternalId: z
      .intersection(
        ExternalIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier issued to this resource by an external identity provider.',
          }),
      )
      .exactOptional(),
    UniqueAttribute: z
      .intersection(
        UniqueAttributeSchema,
        z.any().meta({ description: "An entity attribute that's unique to a specific entity." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute.',
  })
  .meta({ ref: 'AlternateIdentifier' })

export type AlternateIdentifier = z.infer<typeof AlternateIdentifierSchema>

export const GetGroupIdRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    AlternateIdentifier: z.intersection(
      AlternateIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid path is <code>displayName</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetGroupIdRequest' })

export type GetGroupIdRequest = z.infer<typeof GetGroupIdRequestSchema>

export const GetGroupMembershipIdResponseSchema = z
  .object({
    MembershipId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for a <code>GroupMembership</code> in an identity store.',
        }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'GetGroupMembershipIdResponse' })

export type GetGroupMembershipIdResponse = z.infer<typeof GetGroupMembershipIdResponseSchema>

export const GetGroupMembershipIdRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    MemberId: z.intersection(
      MemberIdSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        }),
    ),
  })
  .meta({ ref: 'GetGroupMembershipIdRequest' })

export type GetGroupMembershipIdRequest = z.infer<typeof GetGroupMembershipIdRequestSchema>

export const GetUserIdResponseSchema = z
  .object({
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({ ref: 'GetUserIdResponse' })

export type GetUserIdResponse = z.infer<typeof GetUserIdResponseSchema>

export const GetUserIdRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    AlternateIdentifier: z.intersection(
      AlternateIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid paths are <code>userName</code> and <code>emails.value</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetUserIdRequest' })

export type GetUserIdRequest = z.infer<typeof GetUserIdRequestSchema>

export const GroupMembershipExistenceResultSchema = z
  .object({
    GroupId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier for a group in the identity store.' }),
      )
      .exactOptional(),
    MemberId: z
      .intersection(
        MemberIdSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          }),
      )
      .exactOptional(),
    MembershipExists: z
      .intersection(
        SensitiveBooleanTypeSchema,
        z.any().meta({ description: 'Indicates whether a membership relation exists or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Indicates whether a resource is a member of a group in the identity store.',
  })
  .meta({ ref: 'GroupMembershipExistenceResult' })

export type GroupMembershipExistenceResult = z.infer<typeof GroupMembershipExistenceResultSchema>

export const GroupMembershipExistenceResultsSchema = z
  .array(GroupMembershipExistenceResultSchema)
  .meta({ ref: 'GroupMembershipExistenceResults' })

export type GroupMembershipExistenceResults = z.infer<typeof GroupMembershipExistenceResultsSchema>

export const IsMemberInGroupsResponseSchema = z
  .object({
    Results: z.intersection(
      GroupMembershipExistenceResultsSchema,
      z
        .any()
        .meta({ description: 'A list containing the results of membership existence checks.' }),
    ),
  })
  .meta({ ref: 'IsMemberInGroupsResponse' })

export type IsMemberInGroupsResponse = z.infer<typeof IsMemberInGroupsResponseSchema>

export const GroupIdsSchema = z.array(ResourceIdSchema).min(1).max(100).meta({ ref: 'GroupIds' })

export type GroupIds = z.infer<typeof GroupIdsSchema>

export const IsMemberInGroupsRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MemberId: z.intersection(
      MemberIdSchema,
      z.any().meta({ description: 'An object containing the identifier of a group member.' }),
    ),
    GroupIds: z.intersection(
      GroupIdsSchema,
      z.any().meta({ description: 'A list of identifiers for groups in the identity store.' }),
    ),
  })
  .meta({ ref: 'IsMemberInGroupsRequest' })

export type IsMemberInGroupsRequest = z.infer<typeof IsMemberInGroupsRequestSchema>

export const GroupMembershipSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MembershipId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for a <code>GroupMembership</code> object in an identity store.',
          }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier for a group in the identity store.' }),
      )
      .exactOptional(),
    MemberId: z
      .intersection(
        MemberIdSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the identifiers for a group, a group member, and a <code>GroupMembership</code> object in the identity store.',
  })
  .meta({ ref: 'GroupMembership' })

export type GroupMembership = z.infer<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = z
  .array(GroupMembershipSchema)
  .meta({ ref: 'GroupMemberships' })

export type GroupMemberships = z.infer<typeof GroupMembershipsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[-a-zA-Z0-9+=\/:]*/)
  .min(1)
  .max(65535)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListGroupMembershipsResponseSchema = z
  .object({
    GroupMemberships: z.intersection(
      GroupMembershipsSchema,
      z.any().meta({ description: 'A list of <code>GroupMembership</code> objects in the group.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembershipsResponse' })

export type ListGroupMembershipsResponse = z.infer<typeof ListGroupMembershipsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListGroupMembershipsRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to be returned per request. This parameter is used in all <code>List</code> requests to specify how many results to return in one page.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code> and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembershipsRequest' })

export type ListGroupMembershipsRequest = z.infer<typeof ListGroupMembershipsRequestSchema>

export const ListGroupMembershipsForMemberResponseSchema = z
  .object({
    GroupMemberships: z.intersection(
      GroupMembershipsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>GroupMembership</code> objects in the group for a specified member.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembershipsForMemberResponse' })

export type ListGroupMembershipsForMemberResponse = z.infer<
  typeof ListGroupMembershipsForMemberResponseSchema
>

export const ListGroupMembershipsForMemberRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    MemberId: z.intersection(
      MemberIdSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembershipsForMemberRequest' })

export type ListGroupMembershipsForMemberRequest = z.infer<
  typeof ListGroupMembershipsForMemberRequestSchema
>

export const GroupSchema = z
  .object({
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    DisplayName: z
      .intersection(
        GroupDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The display name value for the group. The length limit is 1,024 characters. This value can consist of letters, accented characters, symbols, numbers, punctuation, tab, new line, carriage return, space, and nonbreaking space in this attribute. This value is specified at the time the group is created and stored as an attribute of the group object in the identity store.',
          }),
      )
      .exactOptional(),
    ExternalIds: z
      .intersection(
        ExternalIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing a description of the specified group.' }),
      )
      .exactOptional(),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({
    description: 'A group object that contains the metadata and attributes for a specified group.',
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z.array(GroupSchema).meta({ ref: 'Groups' })

export type Groups = z.infer<typeof GroupsSchema>

export const ListGroupsResponseSchema = z
  .object({
    Groups: z.intersection(
      GroupsSchema,
      z.any().meta({ description: 'A list of <code>Group</code> objects in the identity store.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it1 is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupsResponse' })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const FilterSchema = z
  .object({
    AttributePath: z.intersection(
      AttributePathSchema,
      z
        .any()
        .meta({
          description:
            'The attribute path that is used to specify which attribute name to search. Length limit is 255 characters. For example, <code>UserName</code> is a valid attribute path for the <code>ListUsers</code> API, and <code>DisplayName</code> is a valid attribute path for the <code>ListGroups</code> API.',
        }),
    ),
    AttributeValue: z.intersection(
      SensitiveStringTypeSchema,
      z
        .any()
        .meta({
          description:
            'Represents the data for an attribute. Each attribute value is described as a name-value pair. ',
        }),
    ),
  })
  .meta({
    description:
      'A query filter used by <code>ListUsers</code> and <code>ListGroups</code>. This filter object provides the attribute name and attribute value to search users or groups.',
  })
  .meta({ ref: 'Filter' })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema).min(0).max(1).meta({ ref: 'Filters' })

export type Filters = z.infer<typeof FiltersSchema>

export const ListGroupsRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupsRequest' })

export type ListGroupsRequest = z.infer<typeof ListGroupsRequestSchema>

export const UserSchema = z
  .object({
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store.',
          }),
      )
      .exactOptional(),
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
    ExternalIds: z
      .intersection(
        ExternalIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>ExternalId</code> objects that contains the identifiers issued to this resource by an external identity provider.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'An object containing the name of the user.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the name of the user that is formatted for display when the user is referenced. For example, "John Doe."',
          }),
      )
      .exactOptional(),
    NickName: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing an alternate name for the user.' }),
      )
      .exactOptional(),
    ProfileUrl: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing a URL that might be associated with the user.',
          }),
      )
      .exactOptional(),
    Emails: z
      .intersection(
        EmailsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Email</code> objects containing email addresses associated with the user.',
          }),
      )
      .exactOptional(),
    Addresses: z
      .intersection(
        AddressesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Address</code> objects containing addresses associated with the user.',
          }),
      )
      .exactOptional(),
    PhoneNumbers: z
      .intersection(
        PhoneNumbersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.',
          }),
      )
      .exactOptional(),
    UserType: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.',
          }),
      )
      .exactOptional(),
    PreferredLanguage: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'A string containing the preferred language of the user. For example, "American English" or "en-us."',
          }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description: 'A string containing the geographical region or location of the user.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        SensitiveStringTypeSchema,
        z.any().meta({ description: 'A string containing the time zone of the user.' }),
      )
      .exactOptional(),
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
  })
  .meta({
    description: 'A user object that contains the metadata and attributes for a specified user.',
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.array(UserSchema).meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

export const ListUsersResponseSchema = z
  .object({
    Users: z.intersection(
      UsersSchema,
      z.any().meta({ description: 'A list of <code>User</code> objects in the identity store.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsersResponse' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsersRequest' })

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const UpdateGroupResponseSchema = z.object({}).meta({ ref: 'UpdateGroupResponse' })

export type UpdateGroupResponse = z.infer<typeof UpdateGroupResponseSchema>

export const AttributeOperationSchema = z
  .object({
    AttributePath: z.intersection(
      AttributePathSchema,
      z
        .any()
        .meta({
          description:
            'A string representation of the path to a given attribute or sub-attribute. Supports JMESPath.',
        }),
    ),
    AttributeValue: z
      .intersection(
        AttributeValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the attribute. This is a <code>Document</code> type. This type is not supported by Java V1, Go V1, and older versions of the AWS CLI.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An operation that applies to the requested group. This operation might add, replace, or remove an attribute.',
  })
  .meta({ ref: 'AttributeOperation' })

export type AttributeOperation = z.infer<typeof AttributeOperationSchema>

export const AttributeOperationsSchema = z
  .array(AttributeOperationSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'AttributeOperations' })

export type AttributeOperations = z.infer<typeof AttributeOperationsSchema>

export const UpdateGroupRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    GroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a group in the identity store.' }),
    ),
    Operations: z.intersection(
      AttributeOperationsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>AttributeOperation</code> objects to apply to the requested group. These operations might add, replace, or remove an attribute.',
        }),
    ),
  })
  .meta({ ref: 'UpdateGroupRequest' })

export type UpdateGroupRequest = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateUserResponseSchema = z.object({}).meta({ ref: 'UpdateUserResponse' })

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = z
  .object({
    IdentityStoreId: z.intersection(
      IdentityStoreIdSchema,
      z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
    ),
    UserId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier for a user in the identity store.' }),
    ),
    Operations: z.intersection(
      AttributeOperationsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>AttributeOperation</code> objects to apply to the requested user. These operations might add, replace, or remove an attribute.',
        }),
    ),
  })
  .meta({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
