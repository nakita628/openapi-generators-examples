import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociatePhoneNumberWithUserResponseSchema = z.object({})

export type AssociatePhoneNumberWithUserResponse = z.infer<
  typeof AssociatePhoneNumberWithUserResponseSchema
>

export const UnauthorizedClientExceptionSchema = z.any()

export type UnauthorizedClientException = z.infer<typeof UnauthorizedClientExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottledClientExceptionSchema = z.any()

export type ThrottledClientException = z.infer<typeof ThrottledClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ServiceFailureExceptionSchema = z.any()

export type ServiceFailureException = z.infer<typeof ServiceFailureExceptionSchema>

export const NonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ErrorCodeSchema = z.enum([
  'BadRequest',
  'Conflict',
  'Forbidden',
  'NotFound',
  'PreconditionFailed',
  'ResourceLimitExceeded',
  'ServiceFailure',
  'AccessDenied',
  'ServiceUnavailable',
  'Throttled',
  'Throttling',
  'Unauthorized',
  'Unprocessable',
  'VoiceConnectorGroupAssociationsExist',
  'PhoneNumberAssociationsExist',
])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const PhoneNumberErrorSchema = z
  .object({
    PhoneNumberId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The phone number ID for which the action failed.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
  })

export type PhoneNumberError = z.infer<typeof PhoneNumberErrorSchema>

export const PhoneNumberErrorListSchema = z.array(PhoneNumberErrorSchema)

export type PhoneNumberErrorList = z.infer<typeof PhoneNumberErrorListSchema>

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type AssociatePhoneNumbersWithVoiceConnectorResponse = z.infer<
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema
>

export const E164PhoneNumberSchema = z.string().regex(/^\+?[1-9]\d{1,14}$/)

export type E164PhoneNumber = z.infer<typeof E164PhoneNumberSchema>

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponse = z.infer<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema
>

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = z.object({})

export type AssociateSigninDelegateGroupsWithAccountResponse = z.infer<
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema
>

export const SigninDelegateGroupSchema = z
  .object({
    GroupName: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The group name.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An Active Directory (AD) group whose members are granted permission to act as delegates.',
  })

export type SigninDelegateGroup = z.infer<typeof SigninDelegateGroupSchema>

export const ExternalUserIdTypeSchema = z.string().min(2).max(64)

export type ExternalUserIdType = z.infer<typeof ExternalUserIdTypeSchema>

export const GuidStringSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/)

export type GuidString = z.infer<typeof GuidStringSchema>

export const JoinTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+\/]+$/)
  .min(2)
  .max(2048)

export type JoinTokenString = z.infer<typeof JoinTokenStringSchema>

export const AttendeeSchema = z
  .object({
    ExternalUserId: z
      .intersection(
        ExternalUserIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          }),
      )
      .exactOptional(),
    AttendeeId: z
      .intersection(
        GuidStringSchema,
        z.any().meta({ description: 'The Amazon Chime SDK attendee ID.' }),
      )
      .exactOptional(),
    JoinToken: z
      .intersection(
        JoinTokenStringSchema,
        z.any().meta({ description: 'The join token used by the Amazon Chime SDK attendee.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
  })

export type Attendee = z.infer<typeof AttendeeSchema>

export const AttendeeListSchema = z.array(AttendeeSchema)

export type AttendeeList = z.infer<typeof AttendeeListSchema>

export const CreateAttendeeErrorSchema = z
  .object({
    ExternalUserId: z
      .intersection(
        ExternalUserIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
  })

export type CreateAttendeeError = z.infer<typeof CreateAttendeeErrorSchema>

export const BatchCreateAttendeeErrorListSchema = z.array(CreateAttendeeErrorSchema)

export type BatchCreateAttendeeErrorList = z.infer<typeof BatchCreateAttendeeErrorListSchema>

export const BatchCreateAttendeeResponseSchema = z.object({
  Attendees: z
    .intersection(
      AttendeeListSchema,
      z
        .any()
        .meta({
          description: 'The attendee information, including attendees IDs and join tokens.',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchCreateAttendeeErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchCreateAttendeeResponse = z.infer<typeof BatchCreateAttendeeResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({ description: 'Describes a tag applied to a resource.' })

export type Tag = z.infer<typeof TagSchema>

export const AttendeeTagListSchema = z.array(TagSchema).min(1).max(10)

export type AttendeeTagList = z.infer<typeof AttendeeTagListSchema>

export const CreateAttendeeRequestItemSchema = z
  .object({
    ExternalUserId: z.intersection(
      ExternalUserIdTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        }),
    ),
    Tags: z
      .intersection(
        AttendeeTagListSchema,
        z.any().meta({ description: 'The tag key-value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
  })

export type CreateAttendeeRequestItem = z.infer<typeof CreateAttendeeRequestItemSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const ChimeArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(5)
  .max(1600)

export type ChimeArn = z.infer<typeof ChimeArnSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(256)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const IdentitySchema = z
  .object({
    Arn: z
      .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN in an Identity.' }))
      .exactOptional(),
    Name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name in an Identity.' }))
      .exactOptional(),
  })
  .meta({ description: 'The details of a user.' })

export type Identity = z.infer<typeof IdentitySchema>

export const ChannelMembershipTypeSchema = z.enum(['DEFAULT', 'HIDDEN'])

export type ChannelMembershipType = z.infer<typeof ChannelMembershipTypeSchema>

export const MembersSchema = z.array(IdentitySchema)

export type Members = z.infer<typeof MembersSchema>

export const BatchChannelMembershipsSchema = z
  .object({
    InvitedBy: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The identifier of the member who invited another member.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ChannelMembershipTypeSchema,
        z.any().meta({ description: 'The membership types set for the channel users.' }),
      )
      .exactOptional(),
    Members: z
      .intersection(
        MembersSchema,
        z.any().meta({ description: 'The users successfully added to the request.' }),
      )
      .exactOptional(),
    ChannelArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: "The ARN of the channel to which you're adding users." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The membership information, including member ARNs, the channel ARN, and membership types.',
  })

export type BatchChannelMemberships = z.infer<typeof BatchChannelMembershipsSchema>

export const BatchCreateChannelMembershipErrorSchema = z
  .object({
    MemberArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: "The ARN of the member that the service couldn't add." }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'A list of failed member ARNs, error codes, and error messages.' })

export type BatchCreateChannelMembershipError = z.infer<
  typeof BatchCreateChannelMembershipErrorSchema
>

export const BatchCreateChannelMembershipErrorsSchema = z.array(
  BatchCreateChannelMembershipErrorSchema,
)

export type BatchCreateChannelMembershipErrors = z.infer<
  typeof BatchCreateChannelMembershipErrorsSchema
>

export const BatchCreateChannelMembershipResponseSchema = z.object({
  BatchChannelMemberships: z
    .intersection(
      BatchChannelMembershipsSchema,
      z.any().meta({ description: 'The list of channel memberships in the response.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchCreateChannelMembershipErrorsSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the memberships in the request, a list of the memberships is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchCreateChannelMembershipResponse = z.infer<
  typeof BatchCreateChannelMembershipResponseSchema
>

export const MemberErrorSchema = z
  .object({
    MemberId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The member ID.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'The list of errors returned when a member action results in an error.' })

export type MemberError = z.infer<typeof MemberErrorSchema>

export const MemberErrorListSchema = z.array(MemberErrorSchema)

export type MemberErrorList = z.infer<typeof MemberErrorListSchema>

export const BatchCreateRoomMembershipResponseSchema = z.object({
  Errors: z
    .intersection(
      MemberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchCreateRoomMembershipResponse = z.infer<
  typeof BatchCreateRoomMembershipResponseSchema
>

export const RoomMembershipRoleSchema = z.enum(['Administrator', 'Member'])

export type RoomMembershipRole = z.infer<typeof RoomMembershipRoleSchema>

export const MembershipItemSchema = z
  .object({
    MemberId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The member ID.' }))
      .exactOptional(),
    Role: z
      .intersection(RoomMembershipRoleSchema, z.any().meta({ description: 'The member role.' }))
      .exactOptional(),
  })
  .meta({ description: 'Membership details, such as member ID and member role.' })

export type MembershipItem = z.infer<typeof MembershipItemSchema>

export const BatchDeletePhoneNumberResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchDeletePhoneNumberResponse = z.infer<typeof BatchDeletePhoneNumberResponseSchema>

export const UserErrorSchema = z
  .object({
    UserId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The user ID for which the action failed.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
  })

export type UserError = z.infer<typeof UserErrorSchema>

export const UserErrorListSchema = z.array(UserErrorSchema)

export type UserErrorList = z.infer<typeof UserErrorListSchema>

export const BatchSuspendUserResponseSchema = z.object({
  UserErrors: z
    .intersection(
      UserErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchSuspendUserResponse = z.infer<typeof BatchSuspendUserResponseSchema>

export const BatchUnsuspendUserResponseSchema = z.object({
  UserErrors: z
    .intersection(
      UserErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchUnsuspendUserResponse = z.infer<typeof BatchUnsuspendUserResponseSchema>

export const BatchUpdatePhoneNumberResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchUpdatePhoneNumberResponse = z.infer<typeof BatchUpdatePhoneNumberResponseSchema>

export const PhoneNumberProductTypeSchema = z.enum([
  'BusinessCalling',
  'VoiceConnector',
  'SipMediaApplicationDialIn',
])

export type PhoneNumberProductType = z.infer<typeof PhoneNumberProductTypeSchema>

export const CallingNameSchema = z.string().regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)

export type CallingName = z.infer<typeof CallingNameSchema>

export const UpdatePhoneNumberRequestItemSchema = z
  .object({
    PhoneNumberId: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The phone number ID to update.' }),
    ),
    ProductType: z
      .intersection(
        PhoneNumberProductTypeSchema,
        z.any().meta({ description: 'The product type to update.' }),
      )
      .exactOptional(),
    CallingName: z
      .intersection(
        CallingNameSchema,
        z.any().meta({ description: 'The outbound calling name to update.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
  })

export type UpdatePhoneNumberRequestItem = z.infer<typeof UpdatePhoneNumberRequestItemSchema>

export const BatchUpdateUserResponseSchema = z.object({
  UserErrors: z
    .intersection(
      UserErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type BatchUpdateUserResponse = z.infer<typeof BatchUpdateUserResponseSchema>

export const LicenseSchema = z.enum(['Basic', 'Plus', 'Pro', 'ProTrial'])

export type License = z.infer<typeof LicenseSchema>

export const UserTypeSchema = z.enum(['PrivateUser', 'SharedDevice'])

export type UserType = z.infer<typeof UserTypeSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const AlexaForBusinessMetadataSchema = z
  .object({
    IsAlexaForBusinessEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Starts or stops Alexa for Business.' }),
      )
      .exactOptional(),
    AlexaForBusinessRoomArn: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The ARN of the room resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
  })

export type AlexaForBusinessMetadata = z.infer<typeof AlexaForBusinessMetadataSchema>

export const UpdateUserRequestItemSchema = z
  .object({
    UserId: z.intersection(NonEmptyStringSchema, z.any().meta({ description: 'The user ID.' })),
    LicenseType: z
      .intersection(LicenseSchema, z.any().meta({ description: 'The user license type.' }))
      .exactOptional(),
    UserType: z
      .intersection(UserTypeSchema, z.any().meta({ description: 'The user type.' }))
      .exactOptional(),
    AlexaForBusinessMetadata: z
      .intersection(
        AlexaForBusinessMetadataSchema,
        z.any().meta({ description: 'The Alexa for Business metadata.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.',
  })

export type UpdateUserRequestItem = z.infer<typeof UpdateUserRequestItemSchema>

export const AccountTypeSchema = z.enum([
  'Team',
  'EnterpriseDirectory',
  'EnterpriseLWA',
  'EnterpriseOIDC',
])

export type AccountType = z.infer<typeof AccountTypeSchema>

export const Iso8601TimestampSchema = z.iso.datetime({ offset: true })

export type Iso8601Timestamp = z.infer<typeof Iso8601TimestampSchema>

export const LicenseListSchema = z.array(LicenseSchema)

export type LicenseList = z.infer<typeof LicenseListSchema>

export const AccountStatusSchema = z.enum(['Suspended', 'Active'])

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const SigninDelegateGroupListSchema = z.array(SigninDelegateGroupSchema)

export type SigninDelegateGroupList = z.infer<typeof SigninDelegateGroupListSchema>

export const AccountSchema = z
  .object({
    AwsAccountId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The AWS account ID.' }),
    ),
    AccountId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Chime account ID.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Chime account name.' }),
    ),
    AccountType: z
      .intersection(
        AccountTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Chime account type. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Chime account creation timestamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    DefaultLicense: z
      .intersection(
        LicenseSchema,
        z.any().meta({ description: 'The default license for the Amazon Chime account.' }),
      )
      .exactOptional(),
    SupportedLicenses: z
      .intersection(
        LicenseListSchema,
        z.any().meta({ description: 'Supported licenses for the Amazon Chime account.' }),
      )
      .exactOptional(),
    AccountStatus: z
      .intersection(
        AccountStatusSchema,
        z.any().meta({ description: 'The status of the account.' }),
      )
      .exactOptional(),
    SigninDelegateGroups: z
      .intersection(
        SigninDelegateGroupListSchema,
        z.any().meta({ description: 'The sign-in delegate groups associated with the account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
  })

export type Account = z.infer<typeof AccountSchema>

export const CreateAccountResponseSchema = z.object({
  Account: z
    .intersection(AccountSchema, z.any().meta({ description: 'The Amazon Chime account details.' }))
    .exactOptional(),
})

export type CreateAccountResponse = z.infer<typeof CreateAccountResponseSchema>

export const CreateAppInstanceResponseSchema = z.object({
  AppInstanceArn: z
    .intersection(
      ChimeArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Number (ARN) of the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
})

export type CreateAppInstanceResponse = z.infer<typeof CreateAppInstanceResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateAppInstanceAdminResponseSchema = z.object({
  AppInstanceAdmin: z
    .intersection(
      IdentitySchema,
      z
        .any()
        .meta({ description: 'The name and ARN of the admin for the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
  AppInstanceArn: z
    .intersection(
      ChimeArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the of the admin for the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
})

export type CreateAppInstanceAdminResponse = z.infer<typeof CreateAppInstanceAdminResponseSchema>

export const CreateAppInstanceUserResponseSchema = z.object({
  AppInstanceUserArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: "The user's ARN." }))
    .exactOptional(),
})

export type CreateAppInstanceUserResponse = z.infer<typeof CreateAppInstanceUserResponseSchema>

export const CreateAttendeeResponseSchema = z.object({
  Attendee: z
    .intersection(
      AttendeeSchema,
      z
        .any()
        .meta({ description: 'The attendee information, including attendee ID and join token.' }),
    )
    .exactOptional(),
})

export type CreateAttendeeResponse = z.infer<typeof CreateAttendeeResponseSchema>

export const BotTypeSchema = z.literal('ChatBot')

export type BotType = z.infer<typeof BotTypeSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const BotSchema = z
  .object({
    BotId: z
      .intersection(StringSchema, z.any().meta({ description: 'The bot ID.' }))
      .exactOptional(),
    UserId: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID for the bot user.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The bot display name.' }))
      .exactOptional(),
    BotType: z
      .intersection(BotTypeSchema, z.any().meta({ description: 'The bot type.' }))
      .exactOptional(),
    Disabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'When true, the bot is stopped from running in your account.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The bot creation timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The updated bot timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    BotEmail: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The bot email address.' }))
      .exactOptional(),
    SecurityToken: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The security token used to authenticate Amazon Chime with the outgoing event endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
  })

export type Bot = z.infer<typeof BotSchema>

export const CreateBotResponseSchema = z.object({
  Bot: z.intersection(BotSchema, z.any().meta({ description: 'The bot details.' })).exactOptional(),
})

export type CreateBotResponse = z.infer<typeof CreateBotResponseSchema>

export const CreateChannelResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
})

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const CreateChannelBanResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the response to the ban request.' }),
    )
    .exactOptional(),
  Member: z
    .intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
        }),
    )
    .exactOptional(),
})

export type CreateChannelBanResponse = z.infer<typeof CreateChannelBanResponseSchema>

export const CreateChannelMembershipResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  Member: z
    .intersection(
      IdentitySchema,
      z.any().meta({ description: 'The ARN and metadata of the member being added.' }),
    )
    .exactOptional(),
})

export type CreateChannelMembershipResponse = z.infer<typeof CreateChannelMembershipResponseSchema>

export const CreateChannelModeratorResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  ChannelModerator: z
    .intersection(
      IdentitySchema,
      z.any().meta({ description: 'The ARNs of the channel and the moderator.' }),
    )
    .exactOptional(),
})

export type CreateChannelModeratorResponse = z.infer<typeof CreateChannelModeratorResponseSchema>

export const MediaPipelineSourceTypeSchema = z.literal('ChimeSdkMeeting')

export type MediaPipelineSourceType = z.infer<typeof MediaPipelineSourceTypeSchema>

export const ArnSchema = z
  .string()
  .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
  .min(1)
  .max(1024)

export type Arn = z.infer<typeof ArnSchema>

export const MediaPipelineStatusSchema = z.enum([
  'Initializing',
  'InProgress',
  'Failed',
  'Stopping',
  'Stopped',
])

export type MediaPipelineStatus = z.infer<typeof MediaPipelineStatusSchema>

export const MediaPipelineSinkTypeSchema = z.literal('S3Bucket')

export type MediaPipelineSinkType = z.infer<typeof MediaPipelineSinkTypeSchema>

export const AttendeeIdListSchema = z.array(GuidStringSchema).min(1)

export type AttendeeIdList = z.infer<typeof AttendeeIdListSchema>

export const ExternalUserIdListSchema = z.array(ExternalUserIdTypeSchema).min(1)

export type ExternalUserIdList = z.infer<typeof ExternalUserIdListSchema>

export const SelectedVideoStreamsSchema = z
  .object({
    AttendeeIds: z
      .intersection(
        AttendeeIdListSchema,
        z
          .any()
          .meta({
            description: 'The attendee IDs of the streams selected for a media capture pipeline. ',
          }),
      )
      .exactOptional(),
    ExternalUserIds: z
      .intersection(
        ExternalUserIdListSchema,
        z
          .any()
          .meta({
            description:
              'The external user IDs of the streams selected for a media capture pipeline.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
  })

export type SelectedVideoStreams = z.infer<typeof SelectedVideoStreamsSchema>

export const SourceConfigurationSchema = z
  .object({
    SelectedVideoStreams: z
      .intersection(
        SelectedVideoStreamsSchema,
        z
          .any()
          .meta({
            description:
              "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Source configuration for a specified media capture pipeline.' })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const AudioMuxTypeSchema = z.enum(['AudioOnly', 'AudioWithActiveSpeakerVideo'])

export type AudioMuxType = z.infer<typeof AudioMuxTypeSchema>

export const AudioArtifactsConfigurationSchema = z
  .object({
    MuxType: z.intersection(
      AudioMuxTypeSchema,
      z.any().meta({ description: 'The MUX type of the audio artifact configuration object.' }),
    ),
  })
  .meta({ description: 'The audio artifact configuration object.' })

export type AudioArtifactsConfiguration = z.infer<typeof AudioArtifactsConfigurationSchema>

export const ArtifactsStateSchema = z.enum(['Enabled', 'Disabled'])

export type ArtifactsState = z.infer<typeof ArtifactsStateSchema>

export const VideoMuxTypeSchema = z.literal('VideoOnly')

export type VideoMuxType = z.infer<typeof VideoMuxTypeSchema>

export const VideoArtifactsConfigurationSchema = z
  .object({
    State: z.intersection(
      ArtifactsStateSchema,
      z.any().meta({ description: 'Indicates whether the video artifact is enabled or disabled.' }),
    ),
    MuxType: z
      .intersection(
        VideoMuxTypeSchema,
        z.any().meta({ description: 'The MUX type of the video artifact configuration object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The video artifact configuration object.' })

export type VideoArtifactsConfiguration = z.infer<typeof VideoArtifactsConfigurationSchema>

export const ContentMuxTypeSchema = z.literal('ContentOnly')

export type ContentMuxType = z.infer<typeof ContentMuxTypeSchema>

export const ContentArtifactsConfigurationSchema = z
  .object({
    State: z.intersection(
      ArtifactsStateSchema,
      z
        .any()
        .meta({ description: 'Indicates whether the content artifact is enabled or disabled.' }),
    ),
    MuxType: z
      .intersection(
        ContentMuxTypeSchema,
        z.any().meta({ description: 'The MUX type of the artifact configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The content artifact object.' })

export type ContentArtifactsConfiguration = z.infer<typeof ContentArtifactsConfigurationSchema>

export const ArtifactsConfigurationSchema = z
  .object({
    Audio: z.intersection(
      AudioArtifactsConfigurationSchema,
      z.any().meta({ description: 'The configuration for the audio artifacts.' }),
    ),
    Video: z.intersection(
      VideoArtifactsConfigurationSchema,
      z.any().meta({ description: 'The configuration for the video artifacts.' }),
    ),
    Content: z.intersection(
      ContentArtifactsConfigurationSchema,
      z.any().meta({ description: 'The configuration for the content artifacts.' }),
    ),
  })
  .meta({ description: 'The configuration for the artifacts.' })

export type ArtifactsConfiguration = z.infer<typeof ArtifactsConfigurationSchema>

export const ChimeSdkMeetingConfigurationSchema = z
  .object({
    SourceConfiguration: z
      .intersection(
        SourceConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The source configuration for a specified media capture pipeline.',
          }),
      )
      .exactOptional(),
    ArtifactsConfiguration: z
      .intersection(
        ArtifactsConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration for the artifacts in an Amazon Chime SDK meeting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
  })

export type ChimeSdkMeetingConfiguration = z.infer<typeof ChimeSdkMeetingConfigurationSchema>

export const MediaCapturePipelineSchema = z
  .object({
    MediaPipelineId: z
      .intersection(
        GuidStringSchema,
        z.any().meta({ description: 'The ID of a media capture pipeline.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        MediaPipelineSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Source type from which media artifacts are saved. You must use <code>ChimeMeeting</code>.',
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'ARN of the source from which the media artifacts will be saved.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MediaPipelineStatusSchema,
        z.any().meta({ description: 'The status of the media capture pipeline.' }),
      )
      .exactOptional(),
    SinkType: z
      .intersection(
        MediaPipelineSinkTypeSchema,
        z
          .any()
          .meta({
            description:
              'Destination type to which the media artifacts are saved. You must use an S3 Bucket.',
          }),
      )
      .exactOptional(),
    SinkArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'ARN of the destination to which the media artifacts are saved.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the capture pipeline was created, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the capture pipeline was updated, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    ChimeSdkMeetingConfiguration: z
      .intersection(
        ChimeSdkMeetingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
  })

export type MediaCapturePipeline = z.infer<typeof MediaCapturePipelineSchema>

export const CreateMediaCapturePipelineResponseSchema = z.object({
  MediaCapturePipeline: z
    .intersection(
      MediaCapturePipelineSchema,
      z
        .any()
        .meta({
          description:
            'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
        }),
    )
    .exactOptional(),
})

export type CreateMediaCapturePipelineResponse = z.infer<
  typeof CreateMediaCapturePipelineResponseSchema
>

export const ExternalMeetingIdTypeSchema = z.string().min(2).max(64)

export type ExternalMeetingIdType = z.infer<typeof ExternalMeetingIdTypeSchema>

export const UriTypeSchema = z.string().max(4096)

export type UriType = z.infer<typeof UriTypeSchema>

export const MediaPlacementSchema = z
  .object({
    AudioHostUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The audio host URL.' }))
      .exactOptional(),
    AudioFallbackUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The audio fallback URL.' }))
      .exactOptional(),
    ScreenDataUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The screen data URL.' }))
      .exactOptional(),
    ScreenSharingUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The screen sharing URL.' }))
      .exactOptional(),
    ScreenViewingUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The screen viewing URL.' }))
      .exactOptional(),
    SignalingUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The signaling URL.' }))
      .exactOptional(),
    TurnControlUrl: z
      .intersection(UriTypeSchema, z.any().meta({ description: 'The turn control URL.' }))
      .exactOptional(),
    EventIngestionUrl: z
      .intersection(
        UriTypeSchema,
        z
          .any()
          .meta({
            description: 'The event ingestion URL to which you send client meeting events.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
  })

export type MediaPlacement = z.infer<typeof MediaPlacementSchema>

export const MeetingSchema = z
  .object({
    MeetingId: z
      .intersection(
        GuidStringSchema,
        z.any().meta({ description: 'The Amazon Chime SDK meeting ID.' }),
      )
      .exactOptional(),
    ExternalMeetingId: z
      .intersection(
        ExternalMeetingIdTypeSchema,
        z.any().meta({ description: 'The external meeting ID.' }),
      )
      .exactOptional(),
    MediaPlacement: z
      .intersection(
        MediaPlacementSchema,
        z.any().meta({ description: 'The media placement for the meeting.' }),
      )
      .exactOptional(),
    MediaRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Region in which you create the meeting. Available values: <code>af-south-1</code>, <code>ap-northeast-1</code>, <code>ap-northeast-2</code>, <code>ap-south-1</code>, <code>ap-southeast-1</code>, <code>ap-southeast-2</code>, <code>ca-central-1</code>, <code>eu-central-1</code>, <code>eu-north-1</code>, <code>eu-south-1</code>, <code>eu-west-1</code>, <code>eu-west-2</code>, <code>eu-west-3</code>, <code>sa-east-1</code>, <code>us-east-1</code>, <code>us-east-2</code>, <code>us-west-1</code>, <code>us-west-2</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A meeting created using the Amazon Chime SDK.' })

export type Meeting = z.infer<typeof MeetingSchema>

export const CreateMeetingResponseSchema = z.object({
  Meeting: z
    .intersection(
      MeetingSchema,
      z
        .any()
        .meta({
          description:
            ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
        }),
    )
    .exactOptional(),
})

export type CreateMeetingResponse = z.infer<typeof CreateMeetingResponseSchema>

export const CreateMeetingDialOutResponseSchema = z.object({
  TransactionId: z
    .intersection(
      GuidStringSchema,
      z.any().meta({ description: 'Unique ID that tracks API calls.' }),
    )
    .exactOptional(),
})

export type CreateMeetingDialOutResponse = z.infer<typeof CreateMeetingDialOutResponseSchema>

export const CreateMeetingWithAttendeesResponseSchema = z.object({
  Meeting: z
    .intersection(
      MeetingSchema,
      z.any().meta({ description: 'A meeting created using the Amazon Chime SDK.' }),
    )
    .exactOptional(),
  Attendees: z
    .intersection(
      AttendeeListSchema,
      z
        .any()
        .meta({
          description: 'The attendee information, including attendees IDs and join tokens.',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchCreateAttendeeErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type CreateMeetingWithAttendeesResponse = z.infer<
  typeof CreateMeetingWithAttendeesResponseSchema
>

export const PhoneNumberOrderStatusSchema = z.enum([
  'Processing',
  'Successful',
  'Failed',
  'Partial',
])

export type PhoneNumberOrderStatus = z.infer<typeof PhoneNumberOrderStatusSchema>

export const OrderedPhoneNumberStatusSchema = z.enum(['Processing', 'Acquired', 'Failed'])

export type OrderedPhoneNumberStatus = z.infer<typeof OrderedPhoneNumberStatusSchema>

export const OrderedPhoneNumberSchema = z
  .object({
    E164PhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z.any().meta({ description: 'The phone number, in E.164 format.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OrderedPhoneNumberStatusSchema,
        z.any().meta({ description: 'The phone number status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A phone number for which an order has been placed.' })

export type OrderedPhoneNumber = z.infer<typeof OrderedPhoneNumberSchema>

export const OrderedPhoneNumberListSchema = z.array(OrderedPhoneNumberSchema)

export type OrderedPhoneNumberList = z.infer<typeof OrderedPhoneNumberListSchema>

export const PhoneNumberOrderSchema = z
  .object({
    PhoneNumberOrderId: z
      .intersection(GuidStringSchema, z.any().meta({ description: 'The phone number order ID.' }))
      .exactOptional(),
    ProductType: z
      .intersection(
        PhoneNumberProductTypeSchema,
        z.any().meta({ description: 'The phone number order product type.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        PhoneNumberOrderStatusSchema,
        z.any().meta({ description: 'The status of the phone number order.' }),
      )
      .exactOptional(),
    OrderedPhoneNumbers: z
      .intersection(
        OrderedPhoneNumberListSchema,
        z
          .any()
          .meta({
            description:
              'The ordered phone number details, such as the phone number in E.164 format and the phone number status.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({ description: 'The phone number order creation time stamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({ description: 'The updated phone number order time stamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a phone number order created for Amazon Chime.' })

export type PhoneNumberOrder = z.infer<typeof PhoneNumberOrderSchema>

export const CreatePhoneNumberOrderResponseSchema = z.object({
  PhoneNumberOrder: z
    .intersection(
      PhoneNumberOrderSchema,
      z.any().meta({ description: 'The phone number order details.' }),
    )
    .exactOptional(),
})

export type CreatePhoneNumberOrderResponse = z.infer<typeof CreatePhoneNumberOrderResponseSchema>

export const NonEmptyString128Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type NonEmptyString128 = z.infer<typeof NonEmptyString128Schema>

export const String128Schema = z.string().max(128)

export type String128 = z.infer<typeof String128Schema>

export const ProxySessionStatusSchema = z.enum(['Open', 'InProgress', 'Closed'])

export type ProxySessionStatus = z.infer<typeof ProxySessionStatusSchema>

export const PositiveIntegerSchema = z.int().min(1)

export type PositiveInteger = z.infer<typeof PositiveIntegerSchema>

export const CapabilitySchema = z.enum(['Voice', 'SMS'])

export type Capability = z.infer<typeof CapabilitySchema>

export const CapabilityListSchema = z.array(CapabilitySchema)

export type CapabilityList = z.infer<typeof CapabilityListSchema>

export const ParticipantSchema = z
  .object({
    PhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z.any().meta({ description: "The participant's phone number." }),
      )
      .exactOptional(),
    ProxyPhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z.any().meta({ description: "The participant's proxy phone number." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
  })

export type Participant = z.infer<typeof ParticipantSchema>

export const ParticipantsSchema = z.array(ParticipantSchema)

export type Participants = z.infer<typeof ParticipantsSchema>

export const NumberSelectionBehaviorSchema = z.enum(['PreferSticky', 'AvoidSticky'])

export type NumberSelectionBehavior = z.infer<typeof NumberSelectionBehaviorSchema>

export const GeoMatchLevelSchema = z.enum(['Country', 'AreaCode'])

export type GeoMatchLevel = z.infer<typeof GeoMatchLevelSchema>

export const CountrySchema = z.string().regex(/^$|^[A-Z]{2,2}$/)

export type Country = z.infer<typeof CountrySchema>

export const AreaCodeSchema = z.string().regex(/^$|^[0-9]{3,3}$/)

export type AreaCode = z.infer<typeof AreaCodeSchema>

export const GeoMatchParamsSchema = z
  .object({
    Country: z.intersection(CountrySchema, z.any().meta({ description: 'The country.' })),
    AreaCode: z.intersection(AreaCodeSchema, z.any().meta({ description: 'The area code.' })),
  })
  .meta({
    description: 'The country and area code for a proxy phone number in a proxy phone session.',
  })

export type GeoMatchParams = z.infer<typeof GeoMatchParamsSchema>

export const ProxySessionSchema = z
  .object({
    VoiceConnectorId: z
      .intersection(
        NonEmptyString128Schema,
        z.any().meta({ description: 'The Amazon Chime voice connector ID.' }),
      )
      .exactOptional(),
    ProxySessionId: z
      .intersection(NonEmptyString128Schema, z.any().meta({ description: 'The proxy session ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        String128Schema,
        z.any().meta({ description: 'The name of the proxy session.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProxySessionStatusSchema,
        z.any().meta({ description: 'The status of the proxy session.' }),
      )
      .exactOptional(),
    ExpiryMinutes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'The number of minutes allowed for the proxy session.' }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        CapabilityListSchema,
        z.any().meta({ description: 'The proxy session capabilities.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The created time stamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The updated time stamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    EndedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The ended time stamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    Participants: z
      .intersection(
        ParticipantsSchema,
        z.any().meta({ description: 'The proxy session participants.' }),
      )
      .exactOptional(),
    NumberSelectionBehavior: z
      .intersection(
        NumberSelectionBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
          }),
      )
      .exactOptional(),
    GeoMatchLevel: z
      .intersection(
        GeoMatchLevelSchema,
        z
          .any()
          .meta({
            description:
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
          }),
      )
      .exactOptional(),
    GeoMatchParams: z
      .intersection(
        GeoMatchParamsSchema,
        z.any().meta({ description: 'The country and area code for the proxy phone number.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The proxy session for an Amazon Chime Voice Connector.' })

export type ProxySession = z.infer<typeof ProxySessionSchema>

export const CreateProxySessionResponseSchema = z.object({
  ProxySession: z
    .intersection(ProxySessionSchema, z.any().meta({ description: 'The proxy session details.' }))
    .exactOptional(),
})

export type CreateProxySessionResponse = z.infer<typeof CreateProxySessionResponseSchema>

export const RoomSchema = z
  .object({
    RoomId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The room ID.' }))
      .exactOptional(),
    Name: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The room name.' }))
      .exactOptional(),
    AccountId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Chime account ID.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The identifier of the room creator.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The room creation timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The room update timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Amazon Chime chat room details.' })

export type Room = z.infer<typeof RoomSchema>

export const CreateRoomResponseSchema = z.object({
  Room: z
    .intersection(RoomSchema, z.any().meta({ description: 'The room details.' }))
    .exactOptional(),
})

export type CreateRoomResponse = z.infer<typeof CreateRoomResponseSchema>

export const MemberTypeSchema = z.enum(['User', 'Bot', 'Webhook'])

export type MemberType = z.infer<typeof MemberTypeSchema>

export const MemberSchema = z
  .object({
    MemberId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The member ID (user ID or bot ID).' }),
      )
      .exactOptional(),
    MemberType: z
      .intersection(MemberTypeSchema, z.any().meta({ description: 'The member type.' }))
      .exactOptional(),
    Email: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The member email address.' }),
      )
      .exactOptional(),
    FullName: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The member name.' }))
      .exactOptional(),
    AccountId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Chime account ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The member details, such as email address, name, member ID, and member type.',
  })

export type Member = z.infer<typeof MemberSchema>

export const RoomMembershipSchema = z
  .object({
    RoomId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The room ID.' }))
      .exactOptional(),
    Member: z
      .intersection(
        MemberSchema,
        z
          .any()
          .meta({
            description:
              'The member details, such as email address, name, member ID, and member type.',
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(RoomMembershipRoleSchema, z.any().meta({ description: 'The membership role.' }))
      .exactOptional(),
    InvitedBy: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The identifier of the user that invited the room member.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The room membership update timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The room membership details.' })

export type RoomMembership = z.infer<typeof RoomMembershipSchema>

export const CreateRoomMembershipResponseSchema = z.object({
  RoomMembership: z
    .intersection(
      RoomMembershipSchema,
      z.any().meta({ description: 'The room membership details.' }),
    )
    .exactOptional(),
})

export type CreateRoomMembershipResponse = z.infer<typeof CreateRoomMembershipResponseSchema>

export const SipMediaApplicationNameSchema = z.string().min(1).max(256)

export type SipMediaApplicationName = z.infer<typeof SipMediaApplicationNameSchema>

export const FunctionArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .max(10000)

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const SipMediaApplicationEndpointSchema = z
  .object({
    LambdaArn: z
      .intersection(
        FunctionArnSchema,
        z
          .any()
          .meta({
            description:
              'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The endpoint assigned to the SIP media application.' })

export type SipMediaApplicationEndpoint = z.infer<typeof SipMediaApplicationEndpointSchema>

export const SipMediaApplicationEndpointListSchema = z
  .array(SipMediaApplicationEndpointSchema)
  .length(1)

export type SipMediaApplicationEndpointList = z.infer<typeof SipMediaApplicationEndpointListSchema>

export const SipMediaApplicationSchema = z
  .object({
    SipMediaApplicationId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The SIP media application ID.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The AWS Region in which the SIP media application is created.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        SipMediaApplicationNameSchema,
        z.any().meta({ description: 'The name of the SIP media application.' }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        SipMediaApplicationEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'List of endpoints for SIP media application. Currently, only one endpoint per SIP media application is permitted.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The SIP media application creation timestamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The SIP media application updated timestamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
  })

export type SipMediaApplication = z.infer<typeof SipMediaApplicationSchema>

export const CreateSipMediaApplicationResponseSchema = z.object({
  SipMediaApplication: z
    .intersection(
      SipMediaApplicationSchema,
      z.any().meta({ description: 'The SIP media application details.' }),
    )
    .exactOptional(),
})

export type CreateSipMediaApplicationResponse = z.infer<
  typeof CreateSipMediaApplicationResponseSchema
>

export const SipMediaApplicationCallSchema = z
  .object({
    TransactionId: z
      .intersection(
        GuidStringSchema,
        z.any().meta({ description: 'The transaction ID of a call.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A <code>Call</code> instance for a SIP media application.' })

export type SipMediaApplicationCall = z.infer<typeof SipMediaApplicationCallSchema>

export const CreateSipMediaApplicationCallResponseSchema = z.object({
  SipMediaApplicationCall: z
    .intersection(SipMediaApplicationCallSchema, z.any().meta({ description: 'The actual call.' }))
    .exactOptional(),
})

export type CreateSipMediaApplicationCallResponse = z.infer<
  typeof CreateSipMediaApplicationCallResponseSchema
>

export const SipRuleNameSchema = z.string().min(1).max(256)

export type SipRuleName = z.infer<typeof SipRuleNameSchema>

export const SipRuleTriggerTypeSchema = z.enum(['ToPhoneNumber', 'RequestUriHostname'])

export type SipRuleTriggerType = z.infer<typeof SipRuleTriggerTypeSchema>

export const SipApplicationPrioritySchema = z.int().min(1)

export type SipApplicationPriority = z.infer<typeof SipApplicationPrioritySchema>

export const SipRuleTargetApplicationSchema = z
  .object({
    SipMediaApplicationId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The SIP media application ID.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        SipApplicationPrioritySchema,
        z.any().meta({ description: 'Priority of the SIP media application in the target list.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The AWS Region of the target application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
  })

export type SipRuleTargetApplication = z.infer<typeof SipRuleTargetApplicationSchema>

export const SipRuleTargetApplicationListSchema = z
  .array(SipRuleTargetApplicationSchema)
  .min(1)
  .max(25)

export type SipRuleTargetApplicationList = z.infer<typeof SipRuleTargetApplicationListSchema>

export const SipRuleSchema = z
  .object({
    SipRuleId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The SIP rule ID.' }))
      .exactOptional(),
    Name: z
      .intersection(SipRuleNameSchema, z.any().meta({ description: 'The name of the SIP rule.' }))
      .exactOptional(),
    Disabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the SIP rule is enabled or disabled. You must disable a rule before you can delete it.',
          }),
      )
      .exactOptional(),
    TriggerType: z
      .intersection(
        SipRuleTriggerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
          }),
      )
      .exactOptional(),
    TriggerValue: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>TriggerType</code> is <code>RequestUriHostname</code>, then the value can be the outbound host name of the Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, then the value can be a customer-owned phone number in E164 format. <code>SipRule</code> is triggered when a SIP rule requests host name or <code>ToPhoneNumber</code> matches in the incoming SIP request.',
          }),
      )
      .exactOptional(),
    TargetApplications: z
      .intersection(
        SipRuleTargetApplicationListSchema,
        z
          .any()
          .meta({
            description:
              'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({ description: 'The time at which the SIP rule was created, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the SIP rule was last updated, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
  })

export type SipRule = z.infer<typeof SipRuleSchema>

export const CreateSipRuleResponseSchema = z.object({
  SipRule: z
    .intersection(
      SipRuleSchema,
      z
        .any()
        .meta({
          description:
            'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
        }),
    )
    .exactOptional(),
})

export type CreateSipRuleResponse = z.infer<typeof CreateSipRuleResponseSchema>

export const EmailAddressSchema = z.string().regex(/.+@.+\..+/)

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const RegistrationStatusSchema = z.enum(['Unregistered', 'Registered', 'Suspended'])

export type RegistrationStatus = z.infer<typeof RegistrationStatusSchema>

export const InviteStatusSchema = z.enum(['Pending', 'Accepted', 'Failed'])

export type InviteStatus = z.infer<typeof InviteStatusSchema>

export const UserSchema = z
  .object({
    UserId: z.intersection(StringSchema, z.any().meta({ description: 'The user ID.' })),
    AccountId: z
      .intersection(StringSchema, z.any().meta({ description: 'The Amazon Chime account ID.' }))
      .exactOptional(),
    PrimaryEmail: z
      .intersection(
        EmailAddressSchema,
        z.any().meta({ description: 'The primary email address of the user.' }),
      )
      .exactOptional(),
    PrimaryProvisionedNumber: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The primary phone number associated with the user.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The display name of the user.' }),
      )
      .exactOptional(),
    LicenseType: z
      .intersection(LicenseSchema, z.any().meta({ description: 'The license type for the user.' }))
      .exactOptional(),
    UserType: z
      .intersection(UserTypeSchema, z.any().meta({ description: 'The user type.' }))
      .exactOptional(),
    UserRegistrationStatus: z
      .intersection(
        RegistrationStatusSchema,
        z.any().meta({ description: 'The user registration status.' }),
      )
      .exactOptional(),
    UserInvitationStatus: z
      .intersection(InviteStatusSchema, z.any().meta({ description: 'The user invite status.' }))
      .exactOptional(),
    RegisteredOn: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({ description: 'Date and time when the user is registered, in ISO 8601 format.' }),
      )
      .exactOptional(),
    InvitedOn: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Date and time when the user is invited to the Amazon Chime account, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    AlexaForBusinessMetadata: z
      .intersection(
        AlexaForBusinessMetadataSchema,
        z.any().meta({ description: 'The Alexa for Business metadata.' }),
      )
      .exactOptional(),
    PersonalPIN: z
      .intersection(StringSchema, z.any().meta({ description: "The user's personal meeting PIN." }))
      .exactOptional(),
  })
  .meta({ description: 'The user on the Amazon Chime account.' })

export type User = z.infer<typeof UserSchema>

export const CreateUserResponseSchema = z.object({
  User: z
    .intersection(
      UserSchema,
      z.any().meta({ description: 'The user on the Amazon Chime account.' }),
    )
    .exactOptional(),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const VoiceConnectorAwsRegionSchema = z.enum(['us-east-1', 'us-west-2'])

export type VoiceConnectorAwsRegion = z.infer<typeof VoiceConnectorAwsRegionSchema>

export const VoiceConnectorNameSchema = z.string().min(1).max(256)

export type VoiceConnectorName = z.infer<typeof VoiceConnectorNameSchema>

export const VoiceConnectorSchema = z
  .object({
    VoiceConnectorId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Chime Voice Connector ID.' }),
      )
      .exactOptional(),
    AwsRegion: z
      .intersection(
        VoiceConnectorAwsRegionSchema,
        z
          .any()
          .meta({
            description:
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default: <code>us-east-1</code>. ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        VoiceConnectorNameSchema,
        z.any().meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
      )
      .exactOptional(),
    OutboundHostName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The outbound host name for the Amazon Chime Voice Connector.' }),
      )
      .exactOptional(),
    RequireEncryption: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Designates whether encryption is required for the Amazon Chime Voice Connector.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Chime Voice Connector creation timestamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The updated Amazon Chime Voice Connector timestamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    VoiceConnectorArn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ARN of the specified Amazon Chime Voice Connector.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
  })

export type VoiceConnector = z.infer<typeof VoiceConnectorSchema>

export const CreateVoiceConnectorResponseSchema = z.object({
  VoiceConnector: z
    .intersection(
      VoiceConnectorSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector details.' }),
    )
    .exactOptional(),
})

export type CreateVoiceConnectorResponse = z.infer<typeof CreateVoiceConnectorResponseSchema>

export const VoiceConnectorGroupNameSchema = z.string().min(1).max(256)

export type VoiceConnectorGroupName = z.infer<typeof VoiceConnectorGroupNameSchema>

export const VoiceConnectorItemPrioritySchema = z.int().min(1).max(99)

export type VoiceConnectorItemPriority = z.infer<typeof VoiceConnectorItemPrioritySchema>

export const VoiceConnectorItemSchema = z
  .object({
    VoiceConnectorId: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector ID.' }),
    ),
    Priority: z.intersection(
      VoiceConnectorItemPrioritySchema,
      z
        .any()
        .meta({
          description:
            'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
        }),
    ),
  })
  .meta({
    description:
      'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
  })

export type VoiceConnectorItem = z.infer<typeof VoiceConnectorItemSchema>

export const VoiceConnectorItemListSchema = z.array(VoiceConnectorItemSchema)

export type VoiceConnectorItemList = z.infer<typeof VoiceConnectorItemListSchema>

export const VoiceConnectorGroupSchema = z
  .object({
    VoiceConnectorGroupId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Chime Voice Connector group ID.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        VoiceConnectorGroupNameSchema,
        z.any().meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
      )
      .exactOptional(),
    VoiceConnectorItems: z
      .intersection(
        VoiceConnectorItemListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Chime Voice Connectors to which to route inbound calls.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Chime Voice Connector group creation time stamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The updated Amazon Chime Voice Connector group time stamp, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    VoiceConnectorGroupArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the specified Amazon Chime Voice Connector group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
  })

export type VoiceConnectorGroup = z.infer<typeof VoiceConnectorGroupSchema>

export const CreateVoiceConnectorGroupResponseSchema = z.object({
  VoiceConnectorGroup: z
    .intersection(
      VoiceConnectorGroupSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector group details.' }),
    )
    .exactOptional(),
})

export type CreateVoiceConnectorGroupResponse = z.infer<
  typeof CreateVoiceConnectorGroupResponseSchema
>

export const DeleteAccountResponseSchema = z.object({})

export type DeleteAccountResponse = z.infer<typeof DeleteAccountResponseSchema>

export const UnprocessableEntityExceptionSchema = z.any()

export type UnprocessableEntityException = z.infer<typeof UnprocessableEntityExceptionSchema>

export const NonEmptyResourceNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(256)

export type NonEmptyResourceName = z.infer<typeof NonEmptyResourceNameSchema>

export const MetadataSchema = z.string().regex(/.*/).min(0).max(1024)

export type Metadata = z.infer<typeof MetadataSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AppInstanceSchema = z
  .object({
    AppInstanceArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: 'The ARN of the messaging instance.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonEmptyResourceNameSchema,
        z.any().meta({ description: 'The name of an <code>AppInstance</code>.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'The metadata of an <code>AppInstance</code>.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which an <code>AppInstance</code> was created. In epoch milliseconds.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time an <code>AppInstance</code> was last updated. In epoch milliseconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
  })

export type AppInstance = z.infer<typeof AppInstanceSchema>

export const DescribeAppInstanceResponseSchema = z.object({
  AppInstance: z
    .intersection(
      AppInstanceSchema,
      z
        .any()
        .meta({
          description:
            'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
        }),
    )
    .exactOptional(),
})

export type DescribeAppInstanceResponse = z.infer<typeof DescribeAppInstanceResponseSchema>

export const AppInstanceAdminSchema = z
  .object({
    Admin: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The <code>AppInstanceAdmin</code> data.' }),
      )
      .exactOptional(),
    AppInstanceArn: z
      .intersection(
        ChimeArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the <code>AppInstance</code> for which the user is an administrator.',
          }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which an administrator was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of an <code>AppInstanceAdmin</code>.' })

export type AppInstanceAdmin = z.infer<typeof AppInstanceAdminSchema>

export const DescribeAppInstanceAdminResponseSchema = z.object({
  AppInstanceAdmin: z
    .intersection(
      AppInstanceAdminSchema,
      z
        .any()
        .meta({
          description:
            'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
        }),
    )
    .exactOptional(),
})

export type DescribeAppInstanceAdminResponse = z.infer<
  typeof DescribeAppInstanceAdminResponseSchema
>

export const UserNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(100)

export type UserName = z.infer<typeof UserNameSchema>

export const AppInstanceUserSchema = z
  .object({
    AppInstanceUserArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        UserNameSchema,
        z.any().meta({ description: 'The name of the <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time at which the <code>AppInstanceUser</code> was created.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the <code>AppInstanceUser</code> was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of an <code>AppInstanceUser</code>.' })

export type AppInstanceUser = z.infer<typeof AppInstanceUserSchema>

export const DescribeAppInstanceUserResponseSchema = z.object({
  AppInstanceUser: z
    .intersection(
      AppInstanceUserSchema,
      z.any().meta({ description: 'The name of the <code>AppInstanceUser</code>.' }),
    )
    .exactOptional(),
})

export type DescribeAppInstanceUserResponse = z.infer<typeof DescribeAppInstanceUserResponseSchema>

export const ChannelModeSchema = z.enum(['UNRESTRICTED', 'RESTRICTED'])

export type ChannelMode = z.infer<typeof ChannelModeSchema>

export const ChannelPrivacySchema = z.enum(['PUBLIC', 'PRIVATE'])

export type ChannelPrivacy = z.infer<typeof ChannelPrivacySchema>

export const ChannelSchema = z
  .object({
    Name: z
      .intersection(
        NonEmptyResourceNameSchema,
        z.any().meta({ description: 'The name of the channel.' }),
      )
      .exactOptional(),
    ChannelArn: z
      .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
      .exactOptional(),
    Mode: z
      .intersection(ChannelModeSchema, z.any().meta({ description: 'The mode of the channel.' }))
      .exactOptional(),
    Privacy: z
      .intersection(
        ChannelPrivacySchema,
        z.any().meta({ description: "The channel's privacy setting." }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(MetadataSchema, z.any().meta({ description: "The channel's metadata." }))
      .exactOptional(),
    CreatedBy: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The <code>AppInstanceUser</code> who created the channel.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the <code>AppInstanceUser</code> created the channel.',
          }),
      )
      .exactOptional(),
    LastMessageTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which a member sent the last message in the channel.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a channel was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a channel.' })

export type Channel = z.infer<typeof ChannelSchema>

export const DescribeChannelResponseSchema = z.object({
  Channel: z
    .intersection(ChannelSchema, z.any().meta({ description: 'The channel details.' }))
    .exactOptional(),
})

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const ChannelBanSchema = z
  .object({
    Member: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The member being banned from the channel.' }),
      )
      .exactOptional(),
    ChannelArn: z
      .intersection(
        ChimeArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the channel from which a member is being banned.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the ban was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The <code>AppInstanceUser</code> who created the ban.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a channel ban.' })

export type ChannelBan = z.infer<typeof ChannelBanSchema>

export const DescribeChannelBanResponseSchema = z.object({
  ChannelBan: z
    .intersection(ChannelBanSchema, z.any().meta({ description: 'The details of the ban.' }))
    .exactOptional(),
})

export type DescribeChannelBanResponse = z.infer<typeof DescribeChannelBanResponseSchema>

export const ChannelMembershipSchema = z
  .object({
    InvitedBy: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The identifier of the member who invited another member.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ChannelMembershipTypeSchema,
        z.any().meta({ description: 'The membership type set for the channel member.' }),
      )
      .exactOptional(),
    Member: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The data of the channel member.' }),
      )
      .exactOptional(),
    ChannelArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: "The ARN of the member's channel." }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the channel membership was created.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a channel membership was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a channel member.' })

export type ChannelMembership = z.infer<typeof ChannelMembershipSchema>

export const DescribeChannelMembershipResponseSchema = z.object({
  ChannelMembership: z
    .intersection(
      ChannelMembershipSchema,
      z.any().meta({ description: 'The details of the membership.' }),
    )
    .exactOptional(),
})

export type DescribeChannelMembershipResponse = z.infer<
  typeof DescribeChannelMembershipResponseSchema
>

export const ChannelSummarySchema = z
  .object({
    Name: z
      .intersection(
        NonEmptyResourceNameSchema,
        z.any().meta({ description: 'The name of the channel.' }),
      )
      .exactOptional(),
    ChannelArn: z
      .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
      .exactOptional(),
    Mode: z
      .intersection(ChannelModeSchema, z.any().meta({ description: 'The mode of the channel.' }))
      .exactOptional(),
    Privacy: z
      .intersection(
        ChannelPrivacySchema,
        z.any().meta({ description: 'The privacy setting of the channel.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(MetadataSchema, z.any().meta({ description: 'The metadata of the channel.' }))
      .exactOptional(),
    LastMessageTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the last message in a channel was sent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of a <code>Channel</code>.' })

export type ChannelSummary = z.infer<typeof ChannelSummarySchema>

export const AppInstanceUserMembershipSummarySchema = z
  .object({
    Type: z
      .intersection(
        ChannelMembershipTypeSchema,
        z.any().meta({ description: 'The type of <code>ChannelMembership</code>.' }),
      )
      .exactOptional(),
    ReadMarkerTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a message was last read.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the membership details of an <code>AppInstanceUser</code>.' })

export type AppInstanceUserMembershipSummary = z.infer<
  typeof AppInstanceUserMembershipSummarySchema
>

export const ChannelMembershipForAppInstanceUserSummarySchema = z
  .object({
    ChannelSummary: z
      .intersection(
        ChannelSummarySchema,
        z.any().meta({ description: 'Summary of the details of a <code>Channel</code>.' }),
      )
      .exactOptional(),
    AppInstanceUserMembershipSummary: z
      .intersection(
        AppInstanceUserMembershipSummarySchema,
        z
          .any()
          .meta({
            description: 'Summary of the membership details of an <code>AppInstanceUser</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Summary of the channel membership details of an <code>AppInstanceUser</code>.',
  })

export type ChannelMembershipForAppInstanceUserSummary = z.infer<
  typeof ChannelMembershipForAppInstanceUserSummarySchema
>

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = z.object({
  ChannelMembership: z
    .intersection(
      ChannelMembershipForAppInstanceUserSummarySchema,
      z.any().meta({ description: 'The channel to which a user belongs.' }),
    )
    .exactOptional(),
})

export type DescribeChannelMembershipForAppInstanceUserResponse = z.infer<
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema
>

export const ChannelModeratedByAppInstanceUserSummarySchema = z
  .object({
    ChannelSummary: z
      .intersection(
        ChannelSummarySchema,
        z.any().meta({ description: 'Summary of the details of a <code>Channel</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of a moderated channel.' })

export type ChannelModeratedByAppInstanceUserSummary = z.infer<
  typeof ChannelModeratedByAppInstanceUserSummarySchema
>

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = z.object({
  Channel: z
    .intersection(
      ChannelModeratedByAppInstanceUserSummarySchema,
      z.any().meta({ description: 'The moderated channel.' }),
    )
    .exactOptional(),
})

export type DescribeChannelModeratedByAppInstanceUserResponse = z.infer<
  typeof DescribeChannelModeratedByAppInstanceUserResponseSchema
>

export const ChannelModeratorSchema = z
  .object({
    Moderator: z
      .intersection(IdentitySchema, z.any().meta({ description: "The moderator's data." }))
      .exactOptional(),
    ChannelArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: "The ARN of the moderator's channel." }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the moderator was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        IdentitySchema,
        z
          .any()
          .meta({ description: 'The <code>AppInstanceUser</code> who created the moderator.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a channel moderator.' })

export type ChannelModerator = z.infer<typeof ChannelModeratorSchema>

export const DescribeChannelModeratorResponseSchema = z.object({
  ChannelModerator: z
    .intersection(
      ChannelModeratorSchema,
      z.any().meta({ description: 'The details of the channel moderator.' }),
    )
    .exactOptional(),
})

export type DescribeChannelModeratorResponse = z.infer<
  typeof DescribeChannelModeratorResponseSchema
>

export const DisassociatePhoneNumberFromUserResponseSchema = z.object({})

export type DisassociatePhoneNumberFromUserResponse = z.infer<
  typeof DisassociatePhoneNumberFromUserResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type DisassociatePhoneNumbersFromVoiceConnectorResponse = z.infer<
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = z.object({
  PhoneNumberErrors: z
    .intersection(
      PhoneNumberErrorListSchema,
      z
        .any()
        .meta({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
    )
    .exactOptional(),
})

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponse = z.infer<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema
>

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = z.object({})

export type DisassociateSigninDelegateGroupsFromAccountResponse = z.infer<
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema
>

export const GetAccountResponseSchema = z.object({
  Account: z
    .intersection(AccountSchema, z.any().meta({ description: 'The Amazon Chime account details.' }))
    .exactOptional(),
})

export type GetAccountResponse = z.infer<typeof GetAccountResponseSchema>

export const AccountSettingsSchema = z
  .object({
    DisableRemoteControl: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Setting that stops or starts remote control of shared screens during meetings.',
          }),
      )
      .exactOptional(),
    EnableDialOut: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
  })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const GetAccountSettingsResponseSchema = z.object({
  AccountSettings: z
    .intersection(
      AccountSettingsSchema,
      z.any().meta({ description: 'The Amazon Chime account settings.' }),
    )
    .exactOptional(),
})

export type GetAccountSettingsResponse = z.infer<typeof GetAccountSettingsResponseSchema>

export const RetentionDaysSchema = z.int().min(1).max(5475)

export type RetentionDays = z.infer<typeof RetentionDaysSchema>

export const ChannelRetentionSettingsSchema = z
  .object({
    RetentionDays: z
      .intersection(
        RetentionDaysSchema,
        z.any().meta({ description: 'The time in days to retain the messages in a channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the retention settings for a channel.' })

export type ChannelRetentionSettings = z.infer<typeof ChannelRetentionSettingsSchema>

export const AppInstanceRetentionSettingsSchema = z
  .object({
    ChannelRetentionSettings: z
      .intersection(
        ChannelRetentionSettingsSchema,
        z
          .any()
          .meta({ description: 'The length of time in days to retain the messages in a channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The details of the data-retention settings for an <code>AppInstance</code>.',
  })

export type AppInstanceRetentionSettings = z.infer<typeof AppInstanceRetentionSettingsSchema>

export const GetAppInstanceRetentionSettingsResponseSchema = z.object({
  AppInstanceRetentionSettings: z
    .intersection(
      AppInstanceRetentionSettingsSchema,
      z.any().meta({ description: 'The retention settings for the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
  InitiateDeletionTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
        }),
    )
    .exactOptional(),
})

export type GetAppInstanceRetentionSettingsResponse = z.infer<
  typeof GetAppInstanceRetentionSettingsResponseSchema
>

export const AppInstanceDataTypeSchema = z.enum(['Channel', 'ChannelMessage'])

export type AppInstanceDataType = z.infer<typeof AppInstanceDataTypeSchema>

export const AppInstanceStreamingConfigurationSchema = z
  .object({
    AppInstanceDataType: z.intersection(
      AppInstanceDataTypeSchema,
      z.any().meta({ description: 'The type of data to be streamed.' }),
    ),
    ResourceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The resource ARN.' })),
  })
  .meta({
    description: 'The details of the streaming configuration of an <code>AppInstance</code>.',
  })

export type AppInstanceStreamingConfiguration = z.infer<
  typeof AppInstanceStreamingConfigurationSchema
>

export const AppInstanceStreamingConfigurationListSchema = z
  .array(AppInstanceStreamingConfigurationSchema)
  .min(1)
  .max(2)

export type AppInstanceStreamingConfigurationList = z.infer<
  typeof AppInstanceStreamingConfigurationListSchema
>

export const GetAppInstanceStreamingConfigurationsResponseSchema = z.object({
  AppInstanceStreamingConfigurations: z
    .intersection(
      AppInstanceStreamingConfigurationListSchema,
      z.any().meta({ description: 'The streaming settings.' }),
    )
    .exactOptional(),
})

export type GetAppInstanceStreamingConfigurationsResponse = z.infer<
  typeof GetAppInstanceStreamingConfigurationsResponseSchema
>

export const GetAttendeeResponseSchema = z.object({
  Attendee: z
    .intersection(
      AttendeeSchema,
      z.any().meta({ description: 'The Amazon Chime SDK attendee information.' }),
    )
    .exactOptional(),
})

export type GetAttendeeResponse = z.infer<typeof GetAttendeeResponseSchema>

export const GetBotResponseSchema = z.object({
  Bot: z
    .intersection(BotSchema, z.any().meta({ description: 'The chat bot details.' }))
    .exactOptional(),
})

export type GetBotResponse = z.infer<typeof GetBotResponseSchema>

export const MessageIdSchema = z
  .string()
  .regex(/[-_a-zA-Z0-9]*/)
  .min(1)
  .max(128)

export type MessageId = z.infer<typeof MessageIdSchema>

export const ContentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(4096)

export type Content = z.infer<typeof ContentSchema>

export const ChannelMessageTypeSchema = z.enum(['STANDARD', 'CONTROL'])

export type ChannelMessageType = z.infer<typeof ChannelMessageTypeSchema>

export const NonNullableBooleanSchema = z.boolean()

export type NonNullableBoolean = z.infer<typeof NonNullableBooleanSchema>

export const ChannelMessagePersistenceTypeSchema = z.enum(['PERSISTENT', 'NON_PERSISTENT'])

export type ChannelMessagePersistenceType = z.infer<typeof ChannelMessagePersistenceTypeSchema>

export const ChannelMessageSchema = z
  .object({
    ChannelArn: z
      .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
      .exactOptional(),
    MessageId: z
      .intersection(MessageIdSchema, z.any().meta({ description: 'The ID of a message.' }))
      .exactOptional(),
    Content: z
      .intersection(ContentSchema, z.any().meta({ description: 'The message content.' }))
      .exactOptional(),
    Metadata: z
      .intersection(MetadataSchema, z.any().meta({ description: 'The message metadata.' }))
      .exactOptional(),
    Type: z
      .intersection(ChannelMessageTypeSchema, z.any().meta({ description: 'The message type.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the message was created.' }),
      )
      .exactOptional(),
    LastEditedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a message was edited.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a message was updated.' }),
      )
      .exactOptional(),
    Sender: z
      .intersection(IdentitySchema, z.any().meta({ description: 'The message sender.' }))
      .exactOptional(),
    Redacted: z
      .intersection(
        NonNullableBooleanSchema,
        z.any().meta({ description: 'Hides the content of a message.' }),
      )
      .exactOptional(),
    Persistence: z
      .intersection(
        ChannelMessagePersistenceTypeSchema,
        z.any().meta({ description: 'The persistence setting for a channel message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of a message in a channel.' })

export type ChannelMessage = z.infer<typeof ChannelMessageSchema>

export const GetChannelMessageResponseSchema = z.object({
  ChannelMessage: z
    .intersection(
      ChannelMessageSchema,
      z.any().meta({ description: 'The details of and content in the message.' }),
    )
    .exactOptional(),
})

export type GetChannelMessageResponse = z.infer<typeof GetChannelMessageResponseSchema>

export const EventsConfigurationSchema = z
  .object({
    BotId: z
      .intersection(StringSchema, z.any().meta({ description: 'The bot ID.' }))
      .exactOptional(),
    OutboundEventsHTTPSEndpoint: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({ description: 'HTTPS endpoint that allows a bot to receive outgoing events.' }),
      )
      .exactOptional(),
    LambdaFunctionArn: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description: 'Lambda function ARN that allows a bot to receive outgoing events.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
  })

export type EventsConfiguration = z.infer<typeof EventsConfigurationSchema>

export const GetEventsConfigurationResponseSchema = z.object({
  EventsConfiguration: z
    .intersection(
      EventsConfigurationSchema,
      z.any().meta({ description: 'The events configuration details.' }),
    )
    .exactOptional(),
})

export type GetEventsConfigurationResponse = z.infer<typeof GetEventsConfigurationResponseSchema>

export const BusinessCallingSettingsSchema = z
  .object({
    CdrBucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon S3 bucket designated for call detail record storage.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
  })

export type BusinessCallingSettings = z.infer<typeof BusinessCallingSettingsSchema>

export const VoiceConnectorSettingsSchema = z
  .object({
    CdrBucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon S3 bucket designated for call detail record storage.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
  })

export type VoiceConnectorSettings = z.infer<typeof VoiceConnectorSettingsSchema>

export const GetGlobalSettingsResponseSchema = z.object({
  BusinessCalling: z
    .intersection(
      BusinessCallingSettingsSchema,
      z.any().meta({ description: 'The Amazon Chime Business Calling settings.' }),
    )
    .exactOptional(),
  VoiceConnector: z
    .intersection(
      VoiceConnectorSettingsSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector settings.' }),
    )
    .exactOptional(),
})

export type GetGlobalSettingsResponse = z.infer<typeof GetGlobalSettingsResponseSchema>

export const GetMediaCapturePipelineResponseSchema = z.object({
  MediaCapturePipeline: z
    .intersection(
      MediaCapturePipelineSchema,
      z.any().meta({ description: 'The media capture pipeline object.' }),
    )
    .exactOptional(),
})

export type GetMediaCapturePipelineResponse = z.infer<typeof GetMediaCapturePipelineResponseSchema>

export const GetMeetingResponseSchema = z.object({
  Meeting: z
    .intersection(
      MeetingSchema,
      z.any().meta({ description: 'The Amazon Chime SDK meeting information.' }),
    )
    .exactOptional(),
})

export type GetMeetingResponse = z.infer<typeof GetMeetingResponseSchema>

export const UrlTypeSchema = z.string().max(4096)

export type UrlType = z.infer<typeof UrlTypeSchema>

export const MessagingSessionEndpointSchema = z
  .object({
    Url: z
      .intersection(
        UrlTypeSchema,
        z
          .any()
          .meta({ description: 'The endpoint to which you establish a websocket connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The websocket endpoint used to connect to Amazon Chime SDK messaging.' })

export type MessagingSessionEndpoint = z.infer<typeof MessagingSessionEndpointSchema>

export const GetMessagingSessionEndpointResponseSchema = z.object({
  Endpoint: z
    .intersection(
      MessagingSessionEndpointSchema,
      z.any().meta({ description: 'The endpoint returned in the response.' }),
    )
    .exactOptional(),
})

export type GetMessagingSessionEndpointResponse = z.infer<
  typeof GetMessagingSessionEndpointResponseSchema
>

export const Alpha2CountryCodeSchema = z.string().regex(/[A-Z]{2}/)

export type Alpha2CountryCode = z.infer<typeof Alpha2CountryCodeSchema>

export const PhoneNumberTypeSchema = z.enum(['Local', 'TollFree'])

export type PhoneNumberType = z.infer<typeof PhoneNumberTypeSchema>

export const PhoneNumberStatusSchema = z.enum([
  'AcquireInProgress',
  'AcquireFailed',
  'Unassigned',
  'Assigned',
  'ReleaseInProgress',
  'DeleteInProgress',
  'ReleaseFailed',
  'DeleteFailed',
])

export type PhoneNumberStatus = z.infer<typeof PhoneNumberStatusSchema>

export const PhoneNumberCapabilitiesSchema = z
  .object({
    InboundCall: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies inbound calling for the specified phone number.',
          }),
      )
      .exactOptional(),
    OutboundCall: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies outbound calling for the specified phone number.',
          }),
      )
      .exactOptional(),
    InboundSMS: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies inbound SMS messaging for the specified phone number.',
          }),
      )
      .exactOptional(),
    OutboundSMS: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies outbound SMS messaging for the specified phone number.',
          }),
      )
      .exactOptional(),
    InboundMMS: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies inbound MMS messaging for the specified phone number.',
          }),
      )
      .exactOptional(),
    OutboundMMS: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Allows or denies outbound MMS messaging for the specified phone number.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
  })

export type PhoneNumberCapabilities = z.infer<typeof PhoneNumberCapabilitiesSchema>

export const PhoneNumberAssociationNameSchema = z.enum([
  'AccountId',
  'UserId',
  'VoiceConnectorId',
  'VoiceConnectorGroupId',
  'SipRuleId',
])

export type PhoneNumberAssociationName = z.infer<typeof PhoneNumberAssociationNameSchema>

export const PhoneNumberAssociationSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the ID for the entity specified in Name.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PhoneNumberAssociationNameSchema,
        z
          .any()
          .meta({
            description:
              'Defines the association with an Amazon Chime account ID, user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
          }),
      )
      .exactOptional(),
    AssociatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of the phone number association, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
  })

export type PhoneNumberAssociation = z.infer<typeof PhoneNumberAssociationSchema>

export const PhoneNumberAssociationListSchema = z.array(PhoneNumberAssociationSchema)

export type PhoneNumberAssociationList = z.infer<typeof PhoneNumberAssociationListSchema>

export const CallingNameStatusSchema = z.enum([
  'Unassigned',
  'UpdateInProgress',
  'UpdateSucceeded',
  'UpdateFailed',
])

export type CallingNameStatus = z.infer<typeof CallingNameStatusSchema>

export const PhoneNumberSchema = z
  .object({
    PhoneNumberId: z
      .intersection(StringSchema, z.any().meta({ description: 'The phone number ID.' }))
      .exactOptional(),
    E164PhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z.any().meta({ description: 'The phone number, in E.164 format.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        Alpha2CountryCodeSchema,
        z.any().meta({ description: 'The phone number country. Format: ISO 3166-1 alpha-2.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(PhoneNumberTypeSchema, z.any().meta({ description: 'The phone number type.' }))
      .exactOptional(),
    ProductType: z
      .intersection(
        PhoneNumberProductTypeSchema,
        z.any().meta({ description: 'The phone number product type.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        PhoneNumberStatusSchema,
        z.any().meta({ description: 'The phone number status.' }),
      )
      .exactOptional(),
    Capabilities: z
      .intersection(
        PhoneNumberCapabilitiesSchema,
        z.any().meta({ description: 'The phone number capabilities.' }),
      )
      .exactOptional(),
    Associations: z
      .intersection(
        PhoneNumberAssociationListSchema,
        z.any().meta({ description: 'The phone number associations.' }),
      )
      .exactOptional(),
    CallingName: z
      .intersection(
        CallingNameSchema,
        z
          .any()
          .meta({ description: 'The outbound calling name associated with the phone number.' }),
      )
      .exactOptional(),
    CallingNameStatus: z
      .intersection(
        CallingNameStatusSchema,
        z.any().meta({ description: 'The outbound calling name status.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The phone number creation timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    UpdatedTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The updated phone number timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    DeletionTimestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The deleted phone number timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
  })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const GetPhoneNumberResponseSchema = z.object({
  PhoneNumber: z
    .intersection(PhoneNumberSchema, z.any().meta({ description: 'The phone number details.' }))
    .exactOptional(),
})

export type GetPhoneNumberResponse = z.infer<typeof GetPhoneNumberResponseSchema>

export const GetPhoneNumberOrderResponseSchema = z.object({
  PhoneNumberOrder: z
    .intersection(
      PhoneNumberOrderSchema,
      z.any().meta({ description: 'The phone number order details.' }),
    )
    .exactOptional(),
})

export type GetPhoneNumberOrderResponse = z.infer<typeof GetPhoneNumberOrderResponseSchema>

export const GetPhoneNumberSettingsResponseSchema = z.object({
  CallingName: z
    .intersection(
      CallingNameSchema,
      z.any().meta({ description: 'The default outbound calling name for the account.' }),
    )
    .exactOptional(),
  CallingNameUpdatedTimestamp: z
    .intersection(
      Iso8601TimestampSchema,
      z
        .any()
        .meta({ description: 'The updated outbound calling name timestamp, in ISO 8601 format.' }),
    )
    .exactOptional(),
})

export type GetPhoneNumberSettingsResponse = z.infer<typeof GetPhoneNumberSettingsResponseSchema>

export const GetProxySessionResponseSchema = z.object({
  ProxySession: z
    .intersection(ProxySessionSchema, z.any().meta({ description: 'The proxy session details.' }))
    .exactOptional(),
})

export type GetProxySessionResponse = z.infer<typeof GetProxySessionResponseSchema>

export const RoomRetentionSettingsSchema = z
  .object({
    RetentionDays: z
      .intersection(
        RetentionDaysSchema,
        z.any().meta({ description: 'The number of days for which to retain chat-room messages.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
  })

export type RoomRetentionSettings = z.infer<typeof RoomRetentionSettingsSchema>

export const ConversationRetentionSettingsSchema = z
  .object({
    RetentionDays: z
      .intersection(
        RetentionDaysSchema,
        z
          .any()
          .meta({ description: 'The number of days for which to retain conversation messages.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
  })

export type ConversationRetentionSettings = z.infer<typeof ConversationRetentionSettingsSchema>

export const RetentionSettingsSchema = z
  .object({
    RoomRetentionSettings: z
      .intersection(
        RoomRetentionSettingsSchema,
        z.any().meta({ description: 'The chat room retention settings.' }),
      )
      .exactOptional(),
    ConversationRetentionSettings: z
      .intersection(
        ConversationRetentionSettingsSchema,
        z.any().meta({ description: 'The chat conversation retention settings.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
  })

export type RetentionSettings = z.infer<typeof RetentionSettingsSchema>

export const GetRetentionSettingsResponseSchema = z.object({
  RetentionSettings: z
    .intersection(RetentionSettingsSchema, z.any().meta({ description: 'The retention settings.' }))
    .exactOptional(),
  InitiateDeletionTimestamp: z
    .intersection(
      Iso8601TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetRetentionSettingsResponse = z.infer<typeof GetRetentionSettingsResponseSchema>

export const GetRoomResponseSchema = z.object({
  Room: z
    .intersection(RoomSchema, z.any().meta({ description: 'The room details.' }))
    .exactOptional(),
})

export type GetRoomResponse = z.infer<typeof GetRoomResponseSchema>

export const GetSipMediaApplicationResponseSchema = z.object({
  SipMediaApplication: z
    .intersection(
      SipMediaApplicationSchema,
      z.any().meta({ description: 'The SIP media application details.' }),
    )
    .exactOptional(),
})

export type GetSipMediaApplicationResponse = z.infer<typeof GetSipMediaApplicationResponseSchema>

export const SipMediaApplicationLoggingConfigurationSchema = z
  .object({
    EnableSipMediaApplicationMessageLogs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Enables application message logs for the SIP media application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Logging configuration of the SIP media application.' })

export type SipMediaApplicationLoggingConfiguration = z.infer<
  typeof SipMediaApplicationLoggingConfigurationSchema
>

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = z.object({
  SipMediaApplicationLoggingConfiguration: z
    .intersection(
      SipMediaApplicationLoggingConfigurationSchema,
      z.any().meta({ description: 'The actual logging configuration.' }),
    )
    .exactOptional(),
})

export type GetSipMediaApplicationLoggingConfigurationResponse = z.infer<
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema
>

export const GetSipRuleResponseSchema = z.object({
  SipRule: z
    .intersection(SipRuleSchema, z.any().meta({ description: 'The SIP rule details.' }))
    .exactOptional(),
})

export type GetSipRuleResponse = z.infer<typeof GetSipRuleResponseSchema>

export const GetUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user details.' }))
    .exactOptional(),
})

export type GetUserResponse = z.infer<typeof GetUserResponseSchema>

export const TelephonySettingsSchema = z
  .object({
    InboundCalling: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Allows or denies inbound calling.' }),
    ),
    OutboundCalling: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Allows or denies outbound calling.' }),
    ),
    SMS: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Allows or denies SMS messaging.' }),
    ),
  })
  .meta({
    description:
      'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
  })

export type TelephonySettings = z.infer<typeof TelephonySettingsSchema>

export const UserSettingsSchema = z
  .object({
    Telephony: z.intersection(
      TelephonySettingsSchema,
      z.any().meta({ description: 'The telephony settings associated with the user.' }),
    ),
  })
  .meta({
    description:
      'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
  })

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const GetUserSettingsResponseSchema = z.object({
  UserSettings: z
    .intersection(UserSettingsSchema, z.any().meta({ description: 'The user settings.' }))
    .exactOptional(),
})

export type GetUserSettingsResponse = z.infer<typeof GetUserSettingsResponseSchema>

export const GetVoiceConnectorResponseSchema = z.object({
  VoiceConnector: z
    .intersection(
      VoiceConnectorSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorResponse = z.infer<typeof GetVoiceConnectorResponseSchema>

export const DNISEmergencyCallingConfigurationSchema = z
  .object({
    EmergencyPhoneNumber: z.intersection(
      E164PhoneNumberSchema,
      z
        .any()
        .meta({
          description: 'The DNIS phone number to route emergency calls to, in E.164 format.',
        }),
    ),
    TestPhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z
          .any()
          .meta({
            description: 'The DNIS phone number to route test emergency calls to, in E.164 format.',
          }),
      )
      .exactOptional(),
    CallingCountry: z.intersection(
      Alpha2CountryCodeSchema,
      z
        .any()
        .meta({
          description:
            'The country from which emergency calls are allowed, in ISO 3166-1 alpha-2 format.',
        }),
    ),
  })
  .meta({
    description:
      "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
  })

export type DNISEmergencyCallingConfiguration = z.infer<
  typeof DNISEmergencyCallingConfigurationSchema
>

export const DNISEmergencyCallingConfigurationListSchema = z.array(
  DNISEmergencyCallingConfigurationSchema,
)

export type DNISEmergencyCallingConfigurationList = z.infer<
  typeof DNISEmergencyCallingConfigurationListSchema
>

export const EmergencyCallingConfigurationSchema = z
  .object({
    DNIS: z
      .intersection(
        DNISEmergencyCallingConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
  })

export type EmergencyCallingConfiguration = z.infer<typeof EmergencyCallingConfigurationSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = z.object({
  EmergencyCallingConfiguration: z
    .intersection(
      EmergencyCallingConfigurationSchema,
      z.any().meta({ description: 'The emergency calling configuration details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorEmergencyCallingConfigurationResponse = z.infer<
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const GetVoiceConnectorGroupResponseSchema = z.object({
  VoiceConnectorGroup: z
    .intersection(
      VoiceConnectorGroupSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector group details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorGroupResponse = z.infer<typeof GetVoiceConnectorGroupResponseSchema>

export const LoggingConfigurationSchema = z
  .object({
    EnableSIPLogs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
          }),
      )
      .exactOptional(),
    EnableMediaMetricLogs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
  })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const GetVoiceConnectorLoggingConfigurationResponseSchema = z.object({
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z.any().meta({ description: 'The logging configuration details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorLoggingConfigurationResponse = z.infer<
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema
>

export const PortSchema = z.int().min(0).max(65535)

export type Port = z.infer<typeof PortSchema>

export const OriginationRouteProtocolSchema = z.enum(['TCP', 'UDP'])

export type OriginationRouteProtocol = z.infer<typeof OriginationRouteProtocolSchema>

export const OriginationRoutePrioritySchema = z.int().min(1).max(100)

export type OriginationRoutePriority = z.infer<typeof OriginationRoutePrioritySchema>

export const OriginationRouteWeightSchema = z.int().min(1).max(100)

export type OriginationRouteWeight = z.infer<typeof OriginationRouteWeightSchema>

export const OriginationRouteSchema = z
  .object({
    Host: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The FQDN or IP address to contact for origination traffic.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z.any().meta({ description: 'The designated origination route port. Defaults to 5060.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        OriginationRouteProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The protocol to use for the origination route. Encryption-enabled Amazon Chime Voice Connectors use TCP protocol by default.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        OriginationRoutePrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority associated with the host, with 1 being the highest priority. Higher priority hosts are attempted first.',
          }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        OriginationRouteWeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight associated with the host. If hosts are equal in priority, calls are redistributed among them based on their relative weight.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  })

export type OriginationRoute = z.infer<typeof OriginationRouteSchema>

export const OriginationRouteListSchema = z.array(OriginationRouteSchema)

export type OriginationRouteList = z.infer<typeof OriginationRouteListSchema>

export const OriginationSchema = z
  .object({
    Routes: z
      .intersection(
        OriginationRouteListSchema,
        z
          .any()
          .meta({
            description:
              'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
          }),
      )
      .exactOptional(),
    Disabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  })

export type Origination = z.infer<typeof OriginationSchema>

export const GetVoiceConnectorOriginationResponseSchema = z.object({
  Origination: z
    .intersection(
      OriginationSchema,
      z.any().meta({ description: 'The origination setting details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorOriginationResponse = z.infer<
  typeof GetVoiceConnectorOriginationResponseSchema
>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ProxySchema = z
  .object({
    DefaultSessionExpiryMinutes: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The default number of minutes allowed for proxy sessions.' }),
      )
      .exactOptional(),
    Disabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
          }),
      )
      .exactOptional(),
    FallBackPhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z
          .any()
          .meta({
            description: 'The phone number to route calls to after a proxy session expires.',
          }),
      )
      .exactOptional(),
    PhoneNumberCountries: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The countries for proxy phone numbers to be selected from.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The proxy configuration for an Amazon Chime Voice Connector.' })

export type Proxy = z.infer<typeof ProxySchema>

export const GetVoiceConnectorProxyResponseSchema = z.object({
  Proxy: z
    .intersection(ProxySchema, z.any().meta({ description: 'The proxy configuration details.' }))
    .exactOptional(),
})

export type GetVoiceConnectorProxyResponse = z.infer<typeof GetVoiceConnectorProxyResponseSchema>

export const DataRetentionInHoursSchema = z.int().min(0)

export type DataRetentionInHours = z.infer<typeof DataRetentionInHoursSchema>

export const NotificationTargetSchema = z.enum(['EventBridge', 'SNS', 'SQS'])

export type NotificationTarget = z.infer<typeof NotificationTargetSchema>

export const StreamingNotificationTargetSchema = z
  .object({
    NotificationTarget: z.intersection(
      NotificationTargetSchema,
      z.any().meta({ description: 'The streaming notification target.' }),
    ),
  })
  .meta({ description: 'The targeted recipient for a streaming configuration notification.' })

export type StreamingNotificationTarget = z.infer<typeof StreamingNotificationTargetSchema>

export const StreamingNotificationTargetListSchema = z
  .array(StreamingNotificationTargetSchema)
  .min(1)
  .max(3)

export type StreamingNotificationTargetList = z.infer<typeof StreamingNotificationTargetListSchema>

export const StreamingConfigurationSchema = z
  .object({
    DataRetentionInHours: z.intersection(
      DataRetentionInHoursSchema,
      z.any().meta({ description: 'The retention period, in hours, for the Amazon Kinesis data.' }),
    ),
    Disabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'When true, media streaming to Amazon Kinesis is turned off.' }),
      )
      .exactOptional(),
    StreamingNotificationTargets: z
      .intersection(
        StreamingNotificationTargetListSchema,
        z.any().meta({ description: 'The streaming notification targets.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
  })

export type StreamingConfiguration = z.infer<typeof StreamingConfigurationSchema>

export const GetVoiceConnectorStreamingConfigurationResponseSchema = z.object({
  StreamingConfiguration: z
    .intersection(
      StreamingConfigurationSchema,
      z.any().meta({ description: 'The streaming configuration details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorStreamingConfigurationResponse = z.infer<
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema
>

export const CpsLimitSchema = z.int().min(1)

export type CpsLimit = z.infer<typeof CpsLimitSchema>

export const CallingRegionSchema = z.string()

export type CallingRegion = z.infer<typeof CallingRegionSchema>

export const CallingRegionListSchema = z.array(CallingRegionSchema)

export type CallingRegionList = z.infer<typeof CallingRegionListSchema>

export const TerminationSchema = z
  .object({
    CpsLimit: z
      .intersection(
        CpsLimitSchema,
        z
          .any()
          .meta({
            description:
              'The limit on calls per second. Max value based on account service quota. Default value of 1.',
          }),
      )
      .exactOptional(),
    DefaultPhoneNumber: z
      .intersection(
        E164PhoneNumberSchema,
        z.any().meta({ description: 'The default caller ID phone number.' }),
      )
      .exactOptional(),
    CallingRegions: z
      .intersection(
        CallingRegionListSchema,
        z
          .any()
          .meta({
            description:
              'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
          }),
      )
      .exactOptional(),
    CidrAllowedList: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'The IP addresses allowed to make calls, in CIDR format. Required.',
          }),
      )
      .exactOptional(),
    Disabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'When termination settings are disabled, outbound calls can not be made.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
  })

export type Termination = z.infer<typeof TerminationSchema>

export const GetVoiceConnectorTerminationResponseSchema = z.object({
  Termination: z
    .intersection(
      TerminationSchema,
      z.any().meta({ description: 'The termination setting details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorTerminationResponse = z.infer<
  typeof GetVoiceConnectorTerminationResponseSchema
>

export const TerminationHealthSchema = z
  .object({
    Timestamp: z
      .intersection(
        Iso8601TimestampSchema,
        z.any().meta({ description: 'The timestamp, in ISO 8601 format.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(StringSchema, z.any().meta({ description: 'The source IP address.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
  })

export type TerminationHealth = z.infer<typeof TerminationHealthSchema>

export const GetVoiceConnectorTerminationHealthResponseSchema = z.object({
  TerminationHealth: z
    .intersection(
      TerminationHealthSchema,
      z.any().meta({ description: 'The termination health details.' }),
    )
    .exactOptional(),
})

export type GetVoiceConnectorTerminationHealthResponse = z.infer<
  typeof GetVoiceConnectorTerminationHealthResponseSchema
>

export const EmailStatusSchema = z.enum(['NotSent', 'Sent', 'Failed'])

export type EmailStatus = z.infer<typeof EmailStatusSchema>

export const InviteSchema = z
  .object({
    InviteId: z
      .intersection(StringSchema, z.any().meta({ description: 'The invite ID.' }))
      .exactOptional(),
    Status: z
      .intersection(InviteStatusSchema, z.any().meta({ description: 'The status of the invite.' }))
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressSchema,
        z.any().meta({ description: 'The email address to which the invite is sent.' }),
      )
      .exactOptional(),
    EmailStatus: z
      .intersection(
        EmailStatusSchema,
        z.any().meta({ description: 'The status of the invite email.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
  })

export type Invite = z.infer<typeof InviteSchema>

export const InviteListSchema = z.array(InviteSchema)

export type InviteList = z.infer<typeof InviteListSchema>

export const InviteUsersResponseSchema = z.object({
  Invites: z
    .intersection(InviteListSchema, z.any().meta({ description: 'The email invitation details.' }))
    .exactOptional(),
})

export type InviteUsersResponse = z.infer<typeof InviteUsersResponseSchema>

export const AccountListSchema = z.array(AccountSchema)

export type AccountList = z.infer<typeof AccountListSchema>

export const ListAccountsResponseSchema = z.object({
  Accounts: z
    .intersection(
      AccountListSchema,
      z.any().meta({ description: 'List of Amazon Chime accounts and account details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const AppInstanceAdminSummarySchema = z
  .object({
    Admin: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The details of the <code>AppInstanceAdmin</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of an <code>AppInstanceAdmin</code>.' })

export type AppInstanceAdminSummary = z.infer<typeof AppInstanceAdminSummarySchema>

export const AppInstanceAdminListSchema = z.array(AppInstanceAdminSummarySchema)

export type AppInstanceAdminList = z.infer<typeof AppInstanceAdminListSchema>

export const NextTokenSchema = z.string().regex(/.*/).min(0).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAppInstanceAdminsResponseSchema = z.object({
  AppInstanceArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
  AppInstanceAdmins: z
    .intersection(
      AppInstanceAdminListSchema,
      z.any().meta({ description: 'The information for each administrator.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token returned from previous API requests until the number of administrators is reached.',
        }),
    )
    .exactOptional(),
})

export type ListAppInstanceAdminsResponse = z.infer<typeof ListAppInstanceAdminsResponseSchema>

export const AppInstanceUserSummarySchema = z
  .object({
    AppInstanceUserArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        UserNameSchema,
        z.any().meta({ description: 'The name of an <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of an <code>AppInstanceUser</code>.' })

export type AppInstanceUserSummary = z.infer<typeof AppInstanceUserSummarySchema>

export const AppInstanceUserListSchema = z.array(AppInstanceUserSummarySchema)

export type AppInstanceUserList = z.infer<typeof AppInstanceUserListSchema>

export const ListAppInstanceUsersResponseSchema = z.object({
  AppInstanceArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
  AppInstanceUsers: z
    .intersection(
      AppInstanceUserListSchema,
      z
        .any()
        .meta({ description: 'The information for each requested <code>AppInstanceUser</code>.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested users are returned.',
        }),
    )
    .exactOptional(),
})

export type ListAppInstanceUsersResponse = z.infer<typeof ListAppInstanceUsersResponseSchema>

export const AppInstanceSummarySchema = z
  .object({
    AppInstanceArn: z
      .intersection(
        ChimeArnSchema,
        z.any().meta({ description: 'The <code>AppInstance</code> ARN.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonEmptyResourceNameSchema,
        z.any().meta({ description: 'The name of the <code>AppInstance</code>.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'The metadata of the <code>AppInstance</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the data for an <code>AppInstance</code>.' })

export type AppInstanceSummary = z.infer<typeof AppInstanceSummarySchema>

export const AppInstanceListSchema = z.array(AppInstanceSummarySchema)

export type AppInstanceList = z.infer<typeof AppInstanceListSchema>

export const ListAppInstancesResponseSchema = z.object({
  AppInstances: z
    .intersection(
      AppInstanceListSchema,
      z.any().meta({ description: 'The information for each <code>AppInstance</code>.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
        }),
    )
    .exactOptional(),
})

export type ListAppInstancesResponse = z.infer<typeof ListAppInstancesResponseSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const ListAttendeeTagsResponseSchema = z.object({
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tag key-value pairs.' }))
    .exactOptional(),
})

export type ListAttendeeTagsResponse = z.infer<typeof ListAttendeeTagsResponseSchema>

export const ListAttendeesResponseSchema = z.object({
  Attendees: z
    .intersection(
      AttendeeListSchema,
      z.any().meta({ description: 'The Amazon Chime SDK attendee information.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListAttendeesResponse = z.infer<typeof ListAttendeesResponseSchema>

export const BotListSchema = z.array(BotSchema)

export type BotList = z.infer<typeof BotListSchema>

export const ListBotsResponseSchema = z.object({
  Bots: z
    .intersection(BotListSchema, z.any().meta({ description: 'List of bots and bot details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListBotsResponse = z.infer<typeof ListBotsResponseSchema>

export const ChannelBanSummarySchema = z
  .object({
    Member: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The member being banned from a channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of a <code>ChannelBan</code>.' })

export type ChannelBanSummary = z.infer<typeof ChannelBanSummarySchema>

export const ChannelBanSummaryListSchema = z.array(ChannelBanSummarySchema)

export type ChannelBanSummaryList = z.infer<typeof ChannelBanSummaryListSchema>

export const ListChannelBansResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested bans are returned.',
        }),
    )
    .exactOptional(),
  ChannelBans: z
    .intersection(
      ChannelBanSummaryListSchema,
      z.any().meta({ description: 'The information for each requested ban.' }),
    )
    .exactOptional(),
})

export type ListChannelBansResponse = z.infer<typeof ListChannelBansResponseSchema>

export const ChannelMembershipSummarySchema = z
  .object({
    Member: z
      .intersection(IdentitySchema, z.any().meta({ description: "A member's summary data." }))
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of a <code>ChannelMembership</code>.' })

export type ChannelMembershipSummary = z.infer<typeof ChannelMembershipSummarySchema>

export const ChannelMembershipSummaryListSchema = z.array(ChannelMembershipSummarySchema)

export type ChannelMembershipSummaryList = z.infer<typeof ChannelMembershipSummaryListSchema>

export const ListChannelMembershipsResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  ChannelMemberships: z
    .intersection(
      ChannelMembershipSummaryListSchema,
      z.any().meta({ description: 'The information for the requested channel memberships.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested channel memberships are returned.',
        }),
    )
    .exactOptional(),
})

export type ListChannelMembershipsResponse = z.infer<typeof ListChannelMembershipsResponseSchema>

export const ChannelMembershipForAppInstanceUserSummaryListSchema = z.array(
  ChannelMembershipForAppInstanceUserSummarySchema,
)

export type ChannelMembershipForAppInstanceUserSummaryList = z.infer<
  typeof ChannelMembershipForAppInstanceUserSummaryListSchema
>

export const ListChannelMembershipsForAppInstanceUserResponseSchema = z.object({
  ChannelMemberships: z
    .intersection(
      ChannelMembershipForAppInstanceUserSummaryListSchema,
      z.any().meta({ description: 'The information for the requested channel memberships.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested users are returned.',
        }),
    )
    .exactOptional(),
})

export type ListChannelMembershipsForAppInstanceUserResponse = z.infer<
  typeof ListChannelMembershipsForAppInstanceUserResponseSchema
>

export const ChannelMessageSummarySchema = z
  .object({
    MessageId: z
      .intersection(MessageIdSchema, z.any().meta({ description: 'The ID of the message.' }))
      .exactOptional(),
    Content: z
      .intersection(ContentSchema, z.any().meta({ description: 'The content of the message.' }))
      .exactOptional(),
    Metadata: z
      .intersection(MetadataSchema, z.any().meta({ description: 'The metadata of the message.' }))
      .exactOptional(),
    Type: z
      .intersection(ChannelMessageTypeSchema, z.any().meta({ description: 'The type of message.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the message summary was created.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a message was last updated.' }),
      )
      .exactOptional(),
    LastEditedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which a message was last edited.' }),
      )
      .exactOptional(),
    Sender: z
      .intersection(IdentitySchema, z.any().meta({ description: 'The message sender.' }))
      .exactOptional(),
    Redacted: z
      .intersection(
        NonNullableBooleanSchema,
        z.any().meta({ description: 'Indicates whether a message was redacted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of the messages in a <code>Channel</code>.' })

export type ChannelMessageSummary = z.infer<typeof ChannelMessageSummarySchema>

export const ChannelMessageSummaryListSchema = z.array(ChannelMessageSummarySchema)

export type ChannelMessageSummaryList = z.infer<typeof ChannelMessageSummaryListSchema>

export const ListChannelMessagesResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the channel containing the requested messages.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested messages are returned.',
        }),
    )
    .exactOptional(),
  ChannelMessages: z
    .intersection(
      ChannelMessageSummaryListSchema,
      z
        .any()
        .meta({ description: 'The information about, and content of, each requested message.' }),
    )
    .exactOptional(),
})

export type ListChannelMessagesResponse = z.infer<typeof ListChannelMessagesResponseSchema>

export const ChannelModeratorSummarySchema = z
  .object({
    Moderator: z
      .intersection(IdentitySchema, z.any().meta({ description: 'The data for a moderator.' }))
      .exactOptional(),
  })
  .meta({ description: 'Summary of the details of a <code>ChannelModerator</code>.' })

export type ChannelModeratorSummary = z.infer<typeof ChannelModeratorSummarySchema>

export const ChannelModeratorSummaryListSchema = z.array(ChannelModeratorSummarySchema)

export type ChannelModeratorSummaryList = z.infer<typeof ChannelModeratorSummaryListSchema>

export const ListChannelModeratorsResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token passed by previous API calls until all requested moderators are returned.',
        }),
    )
    .exactOptional(),
  ChannelModerators: z
    .intersection(
      ChannelModeratorSummaryListSchema,
      z.any().meta({ description: 'The information about and names of each moderator.' }),
    )
    .exactOptional(),
})

export type ListChannelModeratorsResponse = z.infer<typeof ListChannelModeratorsResponseSchema>

export const ChannelSummaryListSchema = z.array(ChannelSummarySchema)

export type ChannelSummaryList = z.infer<typeof ChannelSummaryListSchema>

export const ListChannelsResponseSchema = z.object({
  Channels: z
    .intersection(
      ChannelSummaryListSchema,
      z.any().meta({ description: 'The information about each channel.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token returned from previous API requests until the number of channels is reached.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const ChannelModeratedByAppInstanceUserSummaryListSchema = z.array(
  ChannelModeratedByAppInstanceUserSummarySchema,
)

export type ChannelModeratedByAppInstanceUserSummaryList = z.infer<
  typeof ChannelModeratedByAppInstanceUserSummaryListSchema
>

export const ListChannelsModeratedByAppInstanceUserResponseSchema = z.object({
  Channels: z
    .intersection(
      ChannelModeratedByAppInstanceUserSummaryListSchema,
      z.any().meta({ description: 'The moderated channels in the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token returned from previous API requests until the number of channels moderated by the user is reached.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsModeratedByAppInstanceUserResponse = z.infer<
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema
>

export const MediaCapturePipelineListSchema = z.array(MediaCapturePipelineSchema)

export type MediaCapturePipelineList = z.infer<typeof MediaCapturePipelineListSchema>

export const ListMediaCapturePipelinesResponseSchema = z.object({
  MediaCapturePipelines: z
    .intersection(
      MediaCapturePipelineListSchema,
      z.any().meta({ description: 'The media capture pipeline objects in the list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token used to retrieve the next page of results. ' }),
    )
    .exactOptional(),
})

export type ListMediaCapturePipelinesResponse = z.infer<
  typeof ListMediaCapturePipelinesResponseSchema
>

export const ListMeetingTagsResponseSchema = z.object({
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tag key-value pairs.' }))
    .exactOptional(),
})

export type ListMeetingTagsResponse = z.infer<typeof ListMeetingTagsResponseSchema>

export const MeetingListSchema = z.array(MeetingSchema)

export type MeetingList = z.infer<typeof MeetingListSchema>

export const ListMeetingsResponseSchema = z.object({
  Meetings: z
    .intersection(
      MeetingListSchema,
      z.any().meta({ description: 'The Amazon Chime SDK meeting information.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListMeetingsResponse = z.infer<typeof ListMeetingsResponseSchema>

export const PhoneNumberOrderListSchema = z.array(PhoneNumberOrderSchema)

export type PhoneNumberOrderList = z.infer<typeof PhoneNumberOrderListSchema>

export const ListPhoneNumberOrdersResponseSchema = z.object({
  PhoneNumberOrders: z
    .intersection(
      PhoneNumberOrderListSchema,
      z.any().meta({ description: 'The phone number order details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListPhoneNumberOrdersResponse = z.infer<typeof ListPhoneNumberOrdersResponseSchema>

export const PhoneNumberListSchema = z.array(PhoneNumberSchema)

export type PhoneNumberList = z.infer<typeof PhoneNumberListSchema>

export const ListPhoneNumbersResponseSchema = z.object({
  PhoneNumbers: z
    .intersection(PhoneNumberListSchema, z.any().meta({ description: 'The phone number details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListPhoneNumbersResponse = z.infer<typeof ListPhoneNumbersResponseSchema>

export const ProxySessionsSchema = z.array(ProxySessionSchema)

export type ProxySessions = z.infer<typeof ProxySessionsSchema>

export const NextTokenStringSchema = z.string().max(65535)

export type NextTokenString = z.infer<typeof NextTokenStringSchema>

export const ListProxySessionsResponseSchema = z.object({
  ProxySessions: z
    .intersection(ProxySessionsSchema, z.any().meta({ description: 'The proxy session details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListProxySessionsResponse = z.infer<typeof ListProxySessionsResponseSchema>

export const RoomMembershipListSchema = z.array(RoomMembershipSchema)

export type RoomMembershipList = z.infer<typeof RoomMembershipListSchema>

export const ListRoomMembershipsResponseSchema = z.object({
  RoomMemberships: z
    .intersection(
      RoomMembershipListSchema,
      z.any().meta({ description: 'The room membership details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListRoomMembershipsResponse = z.infer<typeof ListRoomMembershipsResponseSchema>

export const RoomListSchema = z.array(RoomSchema)

export type RoomList = z.infer<typeof RoomListSchema>

export const ListRoomsResponseSchema = z.object({
  Rooms: z
    .intersection(RoomListSchema, z.any().meta({ description: 'The room details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListRoomsResponse = z.infer<typeof ListRoomsResponseSchema>

export const SipMediaApplicationListSchema = z.array(SipMediaApplicationSchema)

export type SipMediaApplicationList = z.infer<typeof SipMediaApplicationListSchema>

export const ListSipMediaApplicationsResponseSchema = z.object({
  SipMediaApplications: z
    .intersection(
      SipMediaApplicationListSchema,
      z.any().meta({ description: 'List of SIP media applications and application details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListSipMediaApplicationsResponse = z.infer<
  typeof ListSipMediaApplicationsResponseSchema
>

export const SipRuleListSchema = z.array(SipRuleSchema)

export type SipRuleList = z.infer<typeof SipRuleListSchema>

export const ListSipRulesResponseSchema = z.object({
  SipRules: z
    .intersection(
      SipRuleListSchema,
      z.any().meta({ description: 'List of SIP rules and rule details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenStringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListSipRulesResponse = z.infer<typeof ListSipRulesResponseSchema>

export const PhoneNumberTypeListSchema = z.array(PhoneNumberTypeSchema)

export type PhoneNumberTypeList = z.infer<typeof PhoneNumberTypeListSchema>

export const PhoneNumberCountrySchema = z
  .object({
    CountryCode: z
      .intersection(
        Alpha2CountryCodeSchema,
        z.any().meta({ description: 'The phone number country code. Format: ISO 3166-1 alpha-2.' }),
      )
      .exactOptional(),
    SupportedPhoneNumberTypes: z
      .intersection(
        PhoneNumberTypeListSchema,
        z.any().meta({ description: 'The supported phone number types. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The phone number country.' })

export type PhoneNumberCountry = z.infer<typeof PhoneNumberCountrySchema>

export const PhoneNumberCountriesListSchema = z.array(PhoneNumberCountrySchema)

export type PhoneNumberCountriesList = z.infer<typeof PhoneNumberCountriesListSchema>

export const ListSupportedPhoneNumberCountriesResponseSchema = z.object({
  PhoneNumberCountries: z
    .intersection(
      PhoneNumberCountriesListSchema,
      z.any().meta({ description: 'The supported phone number countries.' }),
    )
    .exactOptional(),
})

export type ListSupportedPhoneNumberCountriesResponse = z.infer<
  typeof ListSupportedPhoneNumberCountriesResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tag-key value pairs.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const UserListSchema = z.array(UserSchema)

export type UserList = z.infer<typeof UserListSchema>

export const ListUsersResponseSchema = z.object({
  Users: z
    .intersection(UserListSchema, z.any().meta({ description: 'List of users and user details.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const VoiceConnectorGroupListSchema = z.array(VoiceConnectorGroupSchema)

export type VoiceConnectorGroupList = z.infer<typeof VoiceConnectorGroupListSchema>

export const ListVoiceConnectorGroupsResponseSchema = z.object({
  VoiceConnectorGroups: z
    .intersection(
      VoiceConnectorGroupListSchema,
      z.any().meta({ description: 'The details of the Amazon Chime Voice Connector groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListVoiceConnectorGroupsResponse = z.infer<
  typeof ListVoiceConnectorGroupsResponseSchema
>

export const SensitiveStringListSchema = z.array(SensitiveStringSchema)

export type SensitiveStringList = z.infer<typeof SensitiveStringListSchema>

export const ListVoiceConnectorTerminationCredentialsResponseSchema = z.object({
  Usernames: z
    .intersection(SensitiveStringListSchema, z.any().meta({ description: 'A list of user names.' }))
    .exactOptional(),
})

export type ListVoiceConnectorTerminationCredentialsResponse = z.infer<
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema
>

export const VoiceConnectorListSchema = z.array(VoiceConnectorSchema)

export type VoiceConnectorList = z.infer<typeof VoiceConnectorListSchema>

export const ListVoiceConnectorsResponseSchema = z.object({
  VoiceConnectors: z
    .intersection(
      VoiceConnectorListSchema,
      z.any().meta({ description: 'The details of the Amazon Chime Voice Connectors.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
    )
    .exactOptional(),
})

export type ListVoiceConnectorsResponse = z.infer<typeof ListVoiceConnectorsResponseSchema>

export const LogoutUserResponseSchema = z.object({})

export type LogoutUserResponse = z.infer<typeof LogoutUserResponseSchema>

export const PutAppInstanceRetentionSettingsResponseSchema = z.object({
  AppInstanceRetentionSettings: z
    .intersection(
      AppInstanceRetentionSettingsSchema,
      z.any().meta({ description: 'The time in days to retain data. Data type: number.' }),
    )
    .exactOptional(),
  InitiateDeletionTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the API deletes data.' }),
    )
    .exactOptional(),
})

export type PutAppInstanceRetentionSettingsResponse = z.infer<
  typeof PutAppInstanceRetentionSettingsResponseSchema
>

export const PutAppInstanceStreamingConfigurationsResponseSchema = z.object({
  AppInstanceStreamingConfigurations: z
    .intersection(
      AppInstanceStreamingConfigurationListSchema,
      z.any().meta({ description: 'The streaming configurations of an <code>AppInstance</code>.' }),
    )
    .exactOptional(),
})

export type PutAppInstanceStreamingConfigurationsResponse = z.infer<
  typeof PutAppInstanceStreamingConfigurationsResponseSchema
>

export const PutEventsConfigurationResponseSchema = z.object({
  EventsConfiguration: z
    .intersection(
      EventsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
        }),
    )
    .exactOptional(),
})

export type PutEventsConfigurationResponse = z.infer<typeof PutEventsConfigurationResponseSchema>

export const PutRetentionSettingsResponseSchema = z.object({
  RetentionSettings: z
    .intersection(RetentionSettingsSchema, z.any().meta({ description: 'The retention settings.' }))
    .exactOptional(),
  InitiateDeletionTimestamp: z
    .intersection(
      Iso8601TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type PutRetentionSettingsResponse = z.infer<typeof PutRetentionSettingsResponseSchema>

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = z.object({
  SipMediaApplicationLoggingConfiguration: z
    .intersection(
      SipMediaApplicationLoggingConfigurationSchema,
      z.any().meta({ description: 'The logging configuration of the SIP media application.' }),
    )
    .exactOptional(),
})

export type PutSipMediaApplicationLoggingConfigurationResponse = z.infer<
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = z.object({
  EmergencyCallingConfiguration: z
    .intersection(
      EmergencyCallingConfigurationSchema,
      z.any().meta({ description: 'The emergency calling configuration details.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorEmergencyCallingConfigurationResponse = z.infer<
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const PutVoiceConnectorLoggingConfigurationResponseSchema = z.object({
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z.any().meta({ description: 'The updated logging configuration details.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorLoggingConfigurationResponse = z.infer<
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorOriginationResponseSchema = z.object({
  Origination: z
    .intersection(
      OriginationSchema,
      z.any().meta({ description: 'The updated origination setting details.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorOriginationResponse = z.infer<
  typeof PutVoiceConnectorOriginationResponseSchema
>

export const PutVoiceConnectorProxyResponseSchema = z.object({
  Proxy: z
    .intersection(ProxySchema, z.any().meta({ description: 'The proxy configuration details.' }))
    .exactOptional(),
})

export type PutVoiceConnectorProxyResponse = z.infer<typeof PutVoiceConnectorProxyResponseSchema>

export const PutVoiceConnectorStreamingConfigurationResponseSchema = z.object({
  StreamingConfiguration: z
    .intersection(
      StreamingConfigurationSchema,
      z.any().meta({ description: 'The updated streaming configuration details.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorStreamingConfigurationResponse = z.infer<
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema
>

export const PutVoiceConnectorTerminationResponseSchema = z.object({
  Termination: z
    .intersection(
      TerminationSchema,
      z.any().meta({ description: 'The updated termination setting details.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorTerminationResponse = z.infer<
  typeof PutVoiceConnectorTerminationResponseSchema
>

export const CredentialSchema = z
  .object({
    Username: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The RFC2617 compliant user name associated with the SIP credentials, in US-ASCII format.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The RFC2617 compliant password associated with the SIP credentials, in US-ASCII format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
  })

export type Credential = z.infer<typeof CredentialSchema>

export const RedactChannelMessageResponseSchema = z.object({
  ChannelArn: z
    .intersection(
      ChimeArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the channel containing the messages that you want to redact.',
        }),
    )
    .exactOptional(),
  MessageId: z
    .intersection(
      MessageIdSchema,
      z.any().meta({ description: 'The ID of the message being redacted.' }),
    )
    .exactOptional(),
})

export type RedactChannelMessageResponse = z.infer<typeof RedactChannelMessageResponseSchema>

export const RedactConversationMessageResponseSchema = z.object({})

export type RedactConversationMessageResponse = z.infer<
  typeof RedactConversationMessageResponseSchema
>

export const RedactRoomMessageResponseSchema = z.object({})

export type RedactRoomMessageResponse = z.infer<typeof RedactRoomMessageResponseSchema>

export const RegenerateSecurityTokenResponseSchema = z.object({
  Bot: z
    .intersection(
      BotSchema,
      z
        .any()
        .meta({
          description:
            'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
        }),
    )
    .exactOptional(),
})

export type RegenerateSecurityTokenResponse = z.infer<typeof RegenerateSecurityTokenResponseSchema>

export const ResetPersonalPINResponseSchema = z.object({
  User: z
    .intersection(
      UserSchema,
      z.any().meta({ description: 'The user details and new personal meeting PIN.' }),
    )
    .exactOptional(),
})

export type ResetPersonalPINResponse = z.infer<typeof ResetPersonalPINResponseSchema>

export const RestorePhoneNumberResponseSchema = z.object({
  PhoneNumber: z
    .intersection(PhoneNumberSchema, z.any().meta({ description: 'The phone number details.' }))
    .exactOptional(),
})

export type RestorePhoneNumberResponse = z.infer<typeof RestorePhoneNumberResponseSchema>

export const E164PhoneNumberListSchema = z.array(E164PhoneNumberSchema)

export type E164PhoneNumberList = z.infer<typeof E164PhoneNumberListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = z.object({
  E164PhoneNumbers: z
    .intersection(
      E164PhoneNumberListSchema,
      z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token used to retrieve the next page of search results.' }),
    )
    .exactOptional(),
})

export type SearchAvailablePhoneNumbersResponse = z.infer<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const SendChannelMessageResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  MessageId: z
    .intersection(
      MessageIdSchema,
      z.any().meta({ description: 'The ID string assigned to each message.' }),
    )
    .exactOptional(),
})

export type SendChannelMessageResponse = z.infer<typeof SendChannelMessageResponseSchema>

export const StartMeetingTranscriptionResponseSchema = z.object({})

export type StartMeetingTranscriptionResponse = z.infer<
  typeof StartMeetingTranscriptionResponseSchema
>

export const TranscribeLanguageCodeSchema = z.enum([
  'en-US',
  'en-GB',
  'es-US',
  'fr-CA',
  'fr-FR',
  'en-AU',
  'it-IT',
  'de-DE',
  'pt-BR',
  'ja-JP',
  'ko-KR',
  'zh-CN',
  'th-TH',
  'hi-IN',
])

export type TranscribeLanguageCode = z.infer<typeof TranscribeLanguageCodeSchema>

export const TranscribeVocabularyFilterMethodSchema = z.enum(['remove', 'mask', 'tag'])

export type TranscribeVocabularyFilterMethod = z.infer<
  typeof TranscribeVocabularyFilterMethodSchema
>

export const TranscribeRegionSchema = z.enum([
  'us-east-2',
  'us-east-1',
  'us-west-2',
  'ap-northeast-2',
  'ap-southeast-2',
  'ap-northeast-1',
  'ca-central-1',
  'eu-central-1',
  'eu-west-1',
  'eu-west-2',
  'sa-east-1',
  'auto',
])

export type TranscribeRegion = z.infer<typeof TranscribeRegionSchema>

export const TranscribePartialResultsStabilitySchema = z.enum(['low', 'medium', 'high'])

export type TranscribePartialResultsStability = z.infer<
  typeof TranscribePartialResultsStabilitySchema
>

export const TranscribeContentIdentificationTypeSchema = z.literal('PII')

export type TranscribeContentIdentificationType = z.infer<
  typeof TranscribeContentIdentificationTypeSchema
>

export const TranscribeContentRedactionTypeSchema = z.literal('PII')

export type TranscribeContentRedactionType = z.infer<typeof TranscribeContentRedactionTypeSchema>

export const TranscribePiiEntityTypesSchema = z
  .string()
  .regex(/^[A-Z_, ]+/)
  .min(1)
  .max(300)

export type TranscribePiiEntityTypes = z.infer<typeof TranscribePiiEntityTypesSchema>

export const TranscribeLanguageModelNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z._-]+/)
  .min(1)
  .max(200)

export type TranscribeLanguageModelName = z.infer<typeof TranscribeLanguageModelNameSchema>

export const TranscribeLanguageOptionsSchema = z
  .string()
  .regex(/^[a-zA-Z-,]+/)
  .min(1)
  .max(200)

export type TranscribeLanguageOptions = z.infer<typeof TranscribeLanguageOptionsSchema>

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9,-._]+/)
  .min(1)
  .max(3000)

export type TranscribeVocabularyNamesOrFilterNamesString = z.infer<
  typeof TranscribeVocabularyNamesOrFilterNamesStringSchema
>

export const EngineTranscribeSettingsSchema = z
  .object({
    LanguageCode: z
      .intersection(
        TranscribeLanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify the language code that represents the language spoken.</p> <p>If you're unsure of the language spoken in your audio, consider using <code>IdentifyLanguage</code> to enable automatic language identification.</p>",
          }),
      )
      .exactOptional(),
    VocabularyFilterMethod: z
      .intersection(
        TranscribeVocabularyFilterMethodSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify how you want your vocabulary filter applied to your transcript.</p> <p> To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
          }),
      )
      .exactOptional(),
    VocabularyFilterName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the name of the custom vocabulary filter that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive. </p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more vocabulary filters with your transcription, use the <code>VocabularyFilterNames</code> parameter instead.</p>',
          }),
      )
      .exactOptional(),
    VocabularyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the name of the custom vocabulary that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more custom vocabularies with your transcription, use the <code>VocabularyNames</code> parameter instead.</p>',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        TranscribeRegionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The AWS Region in which to use Amazon Transcribe.</p> <p>If you don\'t specify a Region, then the <code>MediaRegion</code> parameter of the <a href="https://docs.aws.amazon.com/chime-sdk/latest/APIReference/API_meeting-chime_CreateMeeting.html">CreateMeeting.html</a> API will be used. However, if Amazon Transcribe is not available in the <code>MediaRegion</code>, then a TranscriptFailed event is sent.</p> <p>Use <code>auto</code> to use Amazon Transcribe in a Region near the meeting’s <code>MediaRegion</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/transcription-options.html#choose-region">Choosing a transcription Region</a> in the <i>Amazon Chime SDK Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EnablePartialResultsStabilization: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables partial result stabilization for your transcription. Partial result stabilization can reduce latency in your output, but may impact accuracy.',
          }),
      )
      .exactOptional(),
    PartialResultsStability: z
      .intersection(
        TranscribePartialResultsStabilitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the level of stability to use when you enable partial results stabilization (<code>EnablePartialResultsStabilization</code>).</p> <p>Low stability provides the highest accuracy. High stability transcribes faster, but with slightly lower accuracy.</p>',
          }),
      )
      .exactOptional(),
    ContentIdentificationType: z
      .intersection(
        TranscribeContentIdentificationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          }),
      )
      .exactOptional(),
    ContentRedactionType: z
      .intersection(
        TranscribeContentRedactionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Content redaction is performed at the segment level. If you don't include <code>PiiEntityTypes</code>, all PII is redacted.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          }),
      )
      .exactOptional(),
    PiiEntityTypes: z
      .intersection(
        TranscribePiiEntityTypesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.</p> <p>Values must be comma-separated and can include: <code>ADDRESS</code>, <code>BANK_ACCOUNT_NUMBER</code>, <code>BANK_ROUTING</code>, <code>CREDIT_DEBIT_CVV</code>, <code>CREDIT_DEBIT_EXPIRY</code> <code>CREDIT_DEBIT_NUMBER</code>, <code>EMAIL</code>,<code>NAME</code>, <code>PHONE</code>, <code>PIN</code>, <code>SSN</code>, or <code>ALL</code>.</p> <p>Note that if you include <code>PiiEntityTypes</code>, you must also include <code>ContentIdentificationType</code> or <code>ContentRedactionType</code>.</p> <p>If you include <code>ContentRedactionType</code> or <code>ContentIdentificationType</code>, but do not include <code>PiiEntityTypes</code>, all PII is redacted or identified.</p>",
          }),
      )
      .exactOptional(),
    LanguageModelName: z
      .intersection(
        TranscribeLanguageModelNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify the name of the custom language model that you want to use when processing your transcription. Note that language model names are case sensitive.</p> <p>The language of the specified language model must match the language code. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>If you use Amazon Transcribe in multiple Regions, the custom language model must be available in Amazon Transcribe in each Region.</p>",
          }),
      )
      .exactOptional(),
    IdentifyLanguage: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Enables automatic language identification for your transcription.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally use <code>LanguageOptions</code> to include a list of language codes that you think may be present in your audio stream. Including language options can improve transcription accuracy.</p> <p>You can also use <code>PreferredLanguage</code> to include a preferred language. Doing so can help Amazon Transcribe identify the language faster.</p> <p>You must include either <code>LanguageCode</code> or <code>IdentifyLanguage</code>.</p> <p>Language identification can't be combined with custom language models or redaction.</p>",
          }),
      )
      .exactOptional(),
    LanguageOptions: z
      .intersection(
        TranscribeLanguageOptionsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify two or more language codes that represent the languages you think may be present in your media; including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>If you include <code>LanguageOptions</code>, you must also include <code>IdentifyLanguage</code>.</p> <important> <p>You can only include one language dialect per language. For example, you cannot include <code>en-US</code> and <code>en-AU</code>.</p> </important>",
          }),
      )
      .exactOptional(),
    PreferredLanguage: z
      .intersection(
        TranscribeLanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify a preferred language from the subset of languages codes you specified in <code>LanguageOptions</code>.</p> <p>You can only use this parameter if you include <code>IdentifyLanguage</code> and <code>LanguageOptions</code>.</p>',
          }),
      )
      .exactOptional(),
    VocabularyNames: z
      .intersection(
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify the names of the custom vocabularies that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you don't include <code>IdentifyLanguage</code> and want to use a custom vocabulary with your transcription, use the <code>VocabularyName</code> parameter instead.</p>",
          }),
      )
      .exactOptional(),
    VocabularyFilterNames: z
      .intersection(
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify the names of the custom vocabulary filters that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p> If you're <i>not</i> including <code>IdentifyLanguage</code> and want to use a custom vocabulary filter with your transcription, use the <code>VocabularyFilterName</code> parameter instead.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
  })

export type EngineTranscribeSettings = z.infer<typeof EngineTranscribeSettingsSchema>

export const TranscribeMedicalLanguageCodeSchema = z.literal('en-US')

export type TranscribeMedicalLanguageCode = z.infer<typeof TranscribeMedicalLanguageCodeSchema>

export const TranscribeMedicalSpecialtySchema = z.enum([
  'PRIMARYCARE',
  'CARDIOLOGY',
  'NEUROLOGY',
  'ONCOLOGY',
  'RADIOLOGY',
  'UROLOGY',
])

export type TranscribeMedicalSpecialty = z.infer<typeof TranscribeMedicalSpecialtySchema>

export const TranscribeMedicalTypeSchema = z.enum(['CONVERSATION', 'DICTATION'])

export type TranscribeMedicalType = z.infer<typeof TranscribeMedicalTypeSchema>

export const TranscribeMedicalRegionSchema = z.enum([
  'us-east-1',
  'us-east-2',
  'us-west-2',
  'ap-southeast-2',
  'ca-central-1',
  'eu-west-1',
  'auto',
])

export type TranscribeMedicalRegion = z.infer<typeof TranscribeMedicalRegionSchema>

export const TranscribeMedicalContentIdentificationTypeSchema = z.literal('PHI')

export type TranscribeMedicalContentIdentificationType = z.infer<
  typeof TranscribeMedicalContentIdentificationTypeSchema
>

export const EngineTranscribeMedicalSettingsSchema = z
  .object({
    LanguageCode: z.intersection(
      TranscribeMedicalLanguageCodeSchema,
      z
        .any()
        .meta({
          description: 'The language code specified for the Amazon Transcribe Medical engine.',
        }),
    ),
    Specialty: z.intersection(
      TranscribeMedicalSpecialtySchema,
      z
        .any()
        .meta({ description: 'The specialty specified for the Amazon Transcribe Medical engine.' }),
    ),
    Type: z.intersection(
      TranscribeMedicalTypeSchema,
      z.any().meta({ description: 'The type of transcription.' }),
    ),
    VocabularyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the vocabulary passed to Amazon Transcribe Medical.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        TranscribeMedicalRegionSchema,
        z
          .any()
          .meta({
            description:
              "The AWS Region passed to Amazon Transcribe Medical. If you don't specify a Region, Amazon Chime uses the meeting's Region.",
          }),
      )
      .exactOptional(),
    ContentIdentificationType: z
      .intersection(
        TranscribeMedicalContentIdentificationTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings specific to the Amazon Transcribe Medical engine.' })

export type EngineTranscribeMedicalSettings = z.infer<typeof EngineTranscribeMedicalSettingsSchema>

export const StopMeetingTranscriptionResponseSchema = z.object({})

export type StopMeetingTranscriptionResponse = z.infer<
  typeof StopMeetingTranscriptionResponseSchema
>

export const UpdateAccountResponseSchema = z.object({
  Account: z
    .intersection(
      AccountSchema,
      z.any().meta({ description: 'The updated Amazon Chime account details.' }),
    )
    .exactOptional(),
})

export type UpdateAccountResponse = z.infer<typeof UpdateAccountResponseSchema>

export const UpdateAccountSettingsResponseSchema = z.object({})

export type UpdateAccountSettingsResponse = z.infer<typeof UpdateAccountSettingsResponseSchema>

export const UpdateAppInstanceResponseSchema = z.object({
  AppInstanceArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the <code>AppInstance</code>. ' }),
    )
    .exactOptional(),
})

export type UpdateAppInstanceResponse = z.infer<typeof UpdateAppInstanceResponseSchema>

export const UpdateAppInstanceUserResponseSchema = z.object({
  AppInstanceUserArn: z
    .intersection(
      ChimeArnSchema,
      z.any().meta({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
    )
    .exactOptional(),
})

export type UpdateAppInstanceUserResponse = z.infer<typeof UpdateAppInstanceUserResponseSchema>

export const UpdateBotResponseSchema = z.object({
  Bot: z
    .intersection(BotSchema, z.any().meta({ description: 'The updated bot details.' }))
    .exactOptional(),
})

export type UpdateBotResponse = z.infer<typeof UpdateBotResponseSchema>

export const UpdateChannelResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
})

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateChannelMessageResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  MessageId: z
    .intersection(
      MessageIdSchema,
      z.any().meta({ description: 'The ID string of the message being updated.' }),
    )
    .exactOptional(),
})

export type UpdateChannelMessageResponse = z.infer<typeof UpdateChannelMessageResponseSchema>

export const UpdateChannelReadMarkerResponseSchema = z.object({
  ChannelArn: z
    .intersection(ChimeArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
})

export type UpdateChannelReadMarkerResponse = z.infer<typeof UpdateChannelReadMarkerResponseSchema>

export const UpdatePhoneNumberResponseSchema = z.object({
  PhoneNumber: z
    .intersection(
      PhoneNumberSchema,
      z.any().meta({ description: 'The updated phone number details.' }),
    )
    .exactOptional(),
})

export type UpdatePhoneNumberResponse = z.infer<typeof UpdatePhoneNumberResponseSchema>

export const UpdateProxySessionResponseSchema = z.object({
  ProxySession: z
    .intersection(ProxySessionSchema, z.any().meta({ description: 'The proxy session details.' }))
    .exactOptional(),
})

export type UpdateProxySessionResponse = z.infer<typeof UpdateProxySessionResponseSchema>

export const UpdateRoomResponseSchema = z.object({
  Room: z
    .intersection(RoomSchema, z.any().meta({ description: 'The room details.' }))
    .exactOptional(),
})

export type UpdateRoomResponse = z.infer<typeof UpdateRoomResponseSchema>

export const UpdateRoomMembershipResponseSchema = z.object({
  RoomMembership: z
    .intersection(
      RoomMembershipSchema,
      z.any().meta({ description: 'The room membership details.' }),
    )
    .exactOptional(),
})

export type UpdateRoomMembershipResponse = z.infer<typeof UpdateRoomMembershipResponseSchema>

export const UpdateSipMediaApplicationResponseSchema = z.object({
  SipMediaApplication: z
    .intersection(
      SipMediaApplicationSchema,
      z.any().meta({ description: 'The updated SIP media application details.' }),
    )
    .exactOptional(),
})

export type UpdateSipMediaApplicationResponse = z.infer<
  typeof UpdateSipMediaApplicationResponseSchema
>

export const UpdateSipMediaApplicationCallResponseSchema = z.object({
  SipMediaApplicationCall: z
    .intersection(
      SipMediaApplicationCallSchema,
      z.any().meta({ description: 'A <code>Call</code> instance for a SIP media application.' }),
    )
    .exactOptional(),
})

export type UpdateSipMediaApplicationCallResponse = z.infer<
  typeof UpdateSipMediaApplicationCallResponseSchema
>

export const UpdateSipRuleResponseSchema = z.object({
  SipRule: z
    .intersection(SipRuleSchema, z.any().meta({ description: 'Updated SIP rule details.' }))
    .exactOptional(),
})

export type UpdateSipRuleResponse = z.infer<typeof UpdateSipRuleResponseSchema>

export const UpdateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The updated user details.' }))
    .exactOptional(),
})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const UpdateVoiceConnectorResponseSchema = z.object({
  VoiceConnector: z
    .intersection(
      VoiceConnectorSchema,
      z.any().meta({ description: 'The updated Amazon Chime Voice Connector details.' }),
    )
    .exactOptional(),
})

export type UpdateVoiceConnectorResponse = z.infer<typeof UpdateVoiceConnectorResponseSchema>

export const UpdateVoiceConnectorGroupResponseSchema = z.object({
  VoiceConnectorGroup: z
    .intersection(
      VoiceConnectorGroupSchema,
      z.any().meta({ description: 'The updated Amazon Chime Voice Connector group details.' }),
    )
    .exactOptional(),
})

export type UpdateVoiceConnectorGroupResponse = z.infer<
  typeof UpdateVoiceConnectorGroupResponseSchema
>

export const ValidationResultSchema = z.int().min(0).max(2)

export type ValidationResult = z.infer<typeof ValidationResultSchema>

export const SensitiveNonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type SensitiveNonEmptyString = z.infer<typeof SensitiveNonEmptyStringSchema>

export const AddressSchema = z
  .object({
    streetName: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The address street, such as <code>8th Avenue</code>.' }),
      )
      .exactOptional(),
    streetSuffix: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The address suffix, such as the <code>N</code> in <code>8th Avenue N</code>.',
          }),
      )
      .exactOptional(),
    postDirectional: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'An address suffix location, such as the <code>S. Unit A</code> in <code>Central Park S. Unit A</code>.',
          }),
      )
      .exactOptional(),
    preDirectional: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'An address prefix location, such as the <code>N</code> in <code>N. Third St.</code>.',
          }),
      )
      .exactOptional(),
    streetNumber: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The numeric portion of an address.' }),
      )
      .exactOptional(),
    city: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The city of an address.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The state of an address.' }),
      )
      .exactOptional(),
    postalCode: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The postal code of an address.' }),
      )
      .exactOptional(),
    postalCodePlus4: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The Zip + 4 or postal code + 4 of an address.' }),
      )
      .exactOptional(),
    country: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The country of an address. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A validated address.' })

export type Address = z.infer<typeof AddressSchema>

export const CandidateAddressSchema = z
  .object({
    streetInfo: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The street information of a candidate address' }),
      )
      .exactOptional(),
    streetNumber: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The numeric portion of a candidate address.' }),
      )
      .exactOptional(),
    city: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The city of a candidate address.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The state of a candidate address.' }),
      )
      .exactOptional(),
    postalCode: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The postal code of a candidate address.' }),
      )
      .exactOptional(),
    postalCodePlus4: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The Zip + 4 or postal code + 4 of a candidate address.' }),
      )
      .exactOptional(),
    country: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The country of a candidate address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A suggested address.' })

export type CandidateAddress = z.infer<typeof CandidateAddressSchema>

export const CandidateAddressListSchema = z.array(CandidateAddressSchema)

export type CandidateAddressList = z.infer<typeof CandidateAddressListSchema>

export const ValidateE911AddressResponseSchema = z.object({
  ValidationResult: z
    .intersection(
      ValidationResultSchema,
      z
        .any()
        .meta({
          description:
            'Number indicating the result of address validation. <code>0</code> means the address was perfect as is and successfully validated. <code>1</code> means the address was corrected. <code>2</code> means the address sent was not close enough and was not validated.',
        }),
    )
    .exactOptional(),
  AddressExternalId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID that represents the address.' }),
    )
    .exactOptional(),
  Address: z
    .intersection(AddressSchema, z.any().meta({ description: 'The validated address.' }))
    .exactOptional(),
  CandidateAddressList: z
    .intersection(
      CandidateAddressListSchema,
      z.any().meta({ description: 'The list of address suggestions.' }),
    )
    .exactOptional(),
})

export type ValidateE911AddressResponse = z.infer<typeof ValidateE911AddressResponseSchema>

export const AccountNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(100)

export type AccountName = z.infer<typeof AccountNameSchema>

export const AssociatePhoneNumberWithUserRequestSchema = z.object({
  E164PhoneNumber: z.intersection(
    E164PhoneNumberSchema,
    z.any().meta({ description: 'The phone number, in E.164 format.' }),
  ),
})

export type AssociatePhoneNumberWithUserRequest = z.infer<
  typeof AssociatePhoneNumberWithUserRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = z.object({
  E164PhoneNumbers: z.intersection(
    E164PhoneNumberListSchema,
    z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
  ),
  ForceAssociate: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        }),
    )
    .exactOptional(),
})

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequest = z.infer<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = z.object({
  E164PhoneNumbers: z.intersection(
    E164PhoneNumberListSchema,
    z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
  ),
  ForceAssociate: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        }),
    )
    .exactOptional(),
})

export type AssociatePhoneNumbersWithVoiceConnectorRequest = z.infer<
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema
>

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = z.object({
  SigninDelegateGroups: z.intersection(
    SigninDelegateGroupListSchema,
    z.any().meta({ description: 'The sign-in delegate groups.' }),
  ),
})

export type AssociateSigninDelegateGroupsWithAccountRequest = z.infer<
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema
>

export const AttendeeTagKeyListSchema = z.array(TagKeySchema).min(1).max(10)

export type AttendeeTagKeyList = z.infer<typeof AttendeeTagKeyListSchema>

export const CreateAttendeeRequestItemListSchema = z.array(CreateAttendeeRequestItemSchema)

export type CreateAttendeeRequestItemList = z.infer<typeof CreateAttendeeRequestItemListSchema>

export const BatchCreateAttendeeRequestSchema = z.object({
  Attendees: z.intersection(
    CreateAttendeeRequestItemListSchema,
    z.any().meta({ description: 'The request containing the attendees to create.' }),
  ),
})

export type BatchCreateAttendeeRequest = z.infer<typeof BatchCreateAttendeeRequestSchema>

export const MemberArnsSchema = z.array(ChimeArnSchema).min(1).max(100)

export type MemberArns = z.infer<typeof MemberArnsSchema>

export const BatchCreateChannelMembershipRequestSchema = z.object({
  Type: z
    .intersection(
      ChannelMembershipTypeSchema,
      z
        .any()
        .meta({
          description:
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        }),
    )
    .exactOptional(),
  MemberArns: z.intersection(
    MemberArnsSchema,
    z.any().meta({ description: 'The ARNs of the members you want to add to the channel.' }),
  ),
})

export type BatchCreateChannelMembershipRequest = z.infer<
  typeof BatchCreateChannelMembershipRequestSchema
>

export const MembershipItemListSchema = z.array(MembershipItemSchema).max(50)

export type MembershipItemList = z.infer<typeof MembershipItemListSchema>

export const BatchCreateRoomMembershipRequestSchema = z.object({
  MembershipItemList: z.intersection(
    MembershipItemListSchema,
    z.any().meta({ description: 'The list of membership items.' }),
  ),
})

export type BatchCreateRoomMembershipRequest = z.infer<
  typeof BatchCreateRoomMembershipRequestSchema
>

export const NonEmptyStringListSchema = z.array(StringSchema).min(1)

export type NonEmptyStringList = z.infer<typeof NonEmptyStringListSchema>

export const BatchDeletePhoneNumberRequestSchema = z.object({
  PhoneNumberIds: z.intersection(
    NonEmptyStringListSchema,
    z.any().meta({ description: 'List of phone number IDs.' }),
  ),
})

export type BatchDeletePhoneNumberRequest = z.infer<typeof BatchDeletePhoneNumberRequestSchema>

export const UserIdListSchema = z.array(NonEmptyStringSchema).max(50)

export type UserIdList = z.infer<typeof UserIdListSchema>

export const BatchSuspendUserRequestSchema = z.object({
  UserIdList: z.intersection(
    UserIdListSchema,
    z.any().meta({ description: 'The request containing the user IDs to suspend.' }),
  ),
})

export type BatchSuspendUserRequest = z.infer<typeof BatchSuspendUserRequestSchema>

export const BatchUnsuspendUserRequestSchema = z.object({
  UserIdList: z.intersection(
    UserIdListSchema,
    z.any().meta({ description: 'The request containing the user IDs to unsuspend.' }),
  ),
})

export type BatchUnsuspendUserRequest = z.infer<typeof BatchUnsuspendUserRequestSchema>

export const UpdatePhoneNumberRequestItemListSchema = z.array(UpdatePhoneNumberRequestItemSchema)

export type UpdatePhoneNumberRequestItemList = z.infer<
  typeof UpdatePhoneNumberRequestItemListSchema
>

export const BatchUpdatePhoneNumberRequestSchema = z.object({
  UpdatePhoneNumberRequestItems: z.intersection(
    UpdatePhoneNumberRequestItemListSchema,
    z
      .any()
      .meta({
        description:
          'The request containing the phone number IDs and product types or calling names to update.',
      }),
  ),
})

export type BatchUpdatePhoneNumberRequest = z.infer<typeof BatchUpdatePhoneNumberRequestSchema>

export const UpdateUserRequestItemListSchema = z.array(UpdateUserRequestItemSchema).max(20)

export type UpdateUserRequestItemList = z.infer<typeof UpdateUserRequestItemListSchema>

export const BatchUpdateUserRequestSchema = z.object({
  UpdateUserRequestItems: z.intersection(
    UpdateUserRequestItemListSchema,
    z.any().meta({ description: 'The request containing the user IDs and details to update.' }),
  ),
})

export type BatchUpdateUserRequest = z.infer<typeof BatchUpdateUserRequestSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[-_a-zA-Z0-9]*/)
  .min(2)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CountryListSchema = z.array(CountrySchema).min(1).max(100)

export type CountryList = z.infer<typeof CountryListSchema>

export const CreateAccountRequestSchema = z.object({
  Name: z.intersection(
    AccountNameSchema,
    z.any().meta({ description: 'The name of the Amazon Chime account.' }),
  ),
})

export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>

export const CreateAppInstanceAdminRequestSchema = z.object({
  AppInstanceAdminArn: z.intersection(
    ChimeArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
      }),
  ),
})

export type CreateAppInstanceAdminRequest = z.infer<typeof CreateAppInstanceAdminRequestSchema>

export const CreateAppInstanceRequestSchema = z.object({
  Name: z.intersection(
    NonEmptyResourceNameSchema,
    z.any().meta({ description: 'The name of the <code>AppInstance</code>.' }),
  ),
  Metadata: z
    .intersection(
      MetadataSchema,
      z
        .any()
        .meta({
          description:
            'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Tags assigned to the <code>AppInstance</code>.' }),
    )
    .exactOptional(),
})

export type CreateAppInstanceRequest = z.infer<typeof CreateAppInstanceRequestSchema>

export const UserIdSchema = z
  .string()
  .regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
  .min(1)
  .max(64)

export type UserId = z.infer<typeof UserIdSchema>

export const CreateAppInstanceUserRequestSchema = z.object({
  AppInstanceArn: z.intersection(
    ChimeArnSchema,
    z.any().meta({ description: 'The ARN of the <code>AppInstance</code> request.' }),
  ),
  AppInstanceUserId: z.intersection(
    UserIdSchema,
    z.any().meta({ description: 'The user ID of the <code>AppInstance</code>.' }),
  ),
  Name: z.intersection(UserNameSchema, z.any().meta({ description: "The user's name." })),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: "The request's metadata. Limited to a 1KB string in UTF-8." }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Tags assigned to the <code>AppInstanceUser</code>.' }),
    )
    .exactOptional(),
})

export type CreateAppInstanceUserRequest = z.infer<typeof CreateAppInstanceUserRequestSchema>

export const CreateAttendeeRequestSchema = z.object({
  ExternalUserId: z.intersection(
    ExternalUserIdTypeSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
      }),
  ),
  Tags: z
    .intersection(AttendeeTagListSchema, z.any().meta({ description: 'The tag key-value pairs.' }))
    .exactOptional(),
})

export type CreateAttendeeRequest = z.infer<typeof CreateAttendeeRequestSchema>

export const CreateBotRequestSchema = z.object({
  DisplayName: z.intersection(
    SensitiveStringSchema,
    z.any().meta({ description: 'The bot display name.' }),
  ),
  Domain: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The domain of the Amazon Chime Enterprise account.' }),
    )
    .exactOptional(),
})

export type CreateBotRequest = z.infer<typeof CreateBotRequestSchema>

export const CreateChannelBanRequestSchema = z.object({
  MemberArn: z.intersection(
    ChimeArnSchema,
    z.any().meta({ description: 'The ARN of the member being banned.' }),
  ),
})

export type CreateChannelBanRequest = z.infer<typeof CreateChannelBanRequestSchema>

export const CreateChannelMembershipRequestSchema = z.object({
  MemberArn: z.intersection(
    ChimeArnSchema,
    z.any().meta({ description: 'The ARN of the member you want to add to the channel.' }),
  ),
  Type: z.intersection(
    ChannelMembershipTypeSchema,
    z
      .any()
      .meta({
        description:
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      }),
  ),
})

export type CreateChannelMembershipRequest = z.infer<typeof CreateChannelMembershipRequestSchema>

export const CreateChannelModeratorRequestSchema = z.object({
  ChannelModeratorArn: z.intersection(
    ChimeArnSchema,
    z.any().meta({ description: 'The ARN of the moderator.' }),
  ),
})

export type CreateChannelModeratorRequest = z.infer<typeof CreateChannelModeratorRequestSchema>

export const CreateChannelRequestSchema = z.object({
  AppInstanceArn: z.intersection(
    ChimeArnSchema,
    z.any().meta({ description: 'The ARN of the channel request.' }),
  ),
  Name: z.intersection(
    NonEmptyResourceNameSchema,
    z.any().meta({ description: 'The name of the channel.' }),
  ),
  Mode: z
    .intersection(
      ChannelModeSchema,
      z
        .any()
        .meta({
          description:
            'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
        }),
    )
    .exactOptional(),
  Privacy: z
    .intersection(
      ChannelPrivacySchema,
      z
        .any()
        .meta({
          description:
            "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
        }),
    )
    .exactOptional(),
  Metadata: z
    .intersection(
      MetadataSchema,
      z
        .any()
        .meta({ description: 'The metadata of the creation request. Limited to 1KB and UTF-8.' }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description: 'The client token for the request. An <code>Idempotency</code> token.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags for the creation request.' }),
    )
    .exactOptional(),
})

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const CreateMediaCapturePipelineRequestSchema = z.object({
  SourceType: z.intersection(
    MediaPipelineSourceTypeSchema,
    z
      .any()
      .meta({
        description:
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
      }),
  ),
  SourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'ARN of the source from which the media artifacts are captured.' }),
  ),
  SinkType: z.intersection(
    MediaPipelineSinkTypeSchema,
    z
      .any()
      .meta({
        description:
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
      }),
  ),
  SinkArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the sink type.' })),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
        }),
    )
    .exactOptional(),
  ChimeSdkMeetingConfiguration: z
    .intersection(
      ChimeSdkMeetingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateMediaCapturePipelineRequest = z.infer<
  typeof CreateMediaCapturePipelineRequestSchema
>

export const CreateMeetingDialOutRequestSchema = z.object({
  FromPhoneNumber: z.intersection(
    E164PhoneNumberSchema,
    z
      .any()
      .meta({
        description: 'Phone number used as the caller ID when the remote party receives a call.',
      }),
  ),
  ToPhoneNumber: z.intersection(
    E164PhoneNumberSchema,
    z.any().meta({ description: 'Phone number called when inviting someone to a meeting.' }),
  ),
  JoinToken: z.intersection(
    JoinTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
      }),
  ),
})

export type CreateMeetingDialOutRequest = z.infer<typeof CreateMeetingDialOutRequestSchema>

export const MeetingTagListSchema = z.array(TagSchema).min(1).max(50)

export type MeetingTagList = z.infer<typeof MeetingTagListSchema>

export const MeetingNotificationConfigurationSchema = z
  .object({
    SnsTopicArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The SNS topic ARN.' }))
      .exactOptional(),
    SqsQueueArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The SQS queue ARN.' }))
      .exactOptional(),
  })
  .meta({
    description:
      ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
  })

export type MeetingNotificationConfiguration = z.infer<
  typeof MeetingNotificationConfigurationSchema
>

export const CreateMeetingRequestSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
  ),
  ExternalMeetingId: z
    .intersection(
      ExternalMeetingIdTypeSchema,
      z.any().meta({ description: 'The external meeting ID.' }),
    )
    .exactOptional(),
  MeetingHostId: z
    .intersection(ExternalUserIdTypeSchema, z.any().meta({ description: 'Reserved.' }))
    .exactOptional(),
  MediaRegion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MeetingTagListSchema, z.any().meta({ description: 'The tag key-value pairs.' }))
    .exactOptional(),
  NotificationsConfiguration: z
    .intersection(
      MeetingNotificationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration for resource targets to receive notifications when meeting and attendee events occur.',
        }),
    )
    .exactOptional(),
})

export type CreateMeetingRequest = z.infer<typeof CreateMeetingRequestSchema>

export const CreateMeetingWithAttendeesRequestItemListSchema = z
  .array(CreateAttendeeRequestItemSchema)
  .min(1)
  .max(10)

export type CreateMeetingWithAttendeesRequestItemList = z.infer<
  typeof CreateMeetingWithAttendeesRequestItemListSchema
>

export const CreateMeetingWithAttendeesRequestSchema = z.object({
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
  ),
  ExternalMeetingId: z
    .intersection(
      ExternalMeetingIdTypeSchema,
      z.any().meta({ description: 'The external meeting ID.' }),
    )
    .exactOptional(),
  MeetingHostId: z
    .intersection(ExternalUserIdTypeSchema, z.any().meta({ description: 'Reserved.' }))
    .exactOptional(),
  MediaRegion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MeetingTagListSchema, z.any().meta({ description: 'The tag key-value pairs.' }))
    .exactOptional(),
  NotificationsConfiguration: z
    .intersection(
      MeetingNotificationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (us-east-1).',
        }),
    )
    .exactOptional(),
  Attendees: z
    .intersection(
      CreateMeetingWithAttendeesRequestItemListSchema,
      z.any().meta({ description: 'The request containing the attendees to create.' }),
    )
    .exactOptional(),
})

export type CreateMeetingWithAttendeesRequest = z.infer<
  typeof CreateMeetingWithAttendeesRequestSchema
>

export const CreatePhoneNumberOrderRequestSchema = z.object({
  ProductType: z.intersection(
    PhoneNumberProductTypeSchema,
    z.any().meta({ description: 'The phone number product type.' }),
  ),
  E164PhoneNumbers: z.intersection(
    E164PhoneNumberListSchema,
    z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
  ),
})

export type CreatePhoneNumberOrderRequest = z.infer<typeof CreatePhoneNumberOrderRequestSchema>

export const ParticipantPhoneNumberListSchema = z.array(E164PhoneNumberSchema).length(2)

export type ParticipantPhoneNumberList = z.infer<typeof ParticipantPhoneNumberListSchema>

export const ProxySessionNameStringSchema = z.string().regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)

export type ProxySessionNameString = z.infer<typeof ProxySessionNameStringSchema>

export const CreateProxySessionRequestSchema = z.object({
  ParticipantPhoneNumbers: z.intersection(
    ParticipantPhoneNumberListSchema,
    z.any().meta({ description: 'The participant phone numbers.' }),
  ),
  Name: z
    .intersection(
      ProxySessionNameStringSchema,
      z.any().meta({ description: 'The name of the proxy session.' }),
    )
    .exactOptional(),
  ExpiryMinutes: z
    .intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: 'The number of minutes allowed for the proxy session.' }),
    )
    .exactOptional(),
  Capabilities: z.intersection(
    CapabilityListSchema,
    z.any().meta({ description: 'The proxy session capabilities.' }),
  ),
  NumberSelectionBehavior: z
    .intersection(
      NumberSelectionBehaviorSchema,
      z
        .any()
        .meta({
          description:
            'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        }),
    )
    .exactOptional(),
  GeoMatchLevel: z
    .intersection(
      GeoMatchLevelSchema,
      z
        .any()
        .meta({
          description:
            'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        }),
    )
    .exactOptional(),
  GeoMatchParams: z
    .intersection(
      GeoMatchParamsSchema,
      z.any().meta({ description: 'The country and area code for the proxy phone number.' }),
    )
    .exactOptional(),
})

export type CreateProxySessionRequest = z.infer<typeof CreateProxySessionRequestSchema>

export const CreateRoomMembershipRequestSchema = z.object({
  MemberId: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The Amazon Chime member ID (user ID or bot ID).' }),
  ),
  Role: z
    .intersection(
      RoomMembershipRoleSchema,
      z.any().meta({ description: 'The role of the member.' }),
    )
    .exactOptional(),
})

export type CreateRoomMembershipRequest = z.infer<typeof CreateRoomMembershipRequestSchema>

export const CreateRoomRequestSchema = z.object({
  Name: z.intersection(SensitiveStringSchema, z.any().meta({ description: 'The room name.' })),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The idempotency token for the request.' }),
    )
    .exactOptional(),
})

export type CreateRoomRequest = z.infer<typeof CreateRoomRequestSchema>

export const SipHeadersMapSchema = z.record(z.string(), SensitiveStringSchema)

export type SipHeadersMap = z.infer<typeof SipHeadersMapSchema>

export const CreateSipMediaApplicationCallRequestSchema = z.object({
  FromPhoneNumber: z.intersection(
    E164PhoneNumberSchema,
    z
      .any()
      .meta({
        description:
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
      }),
  ),
  ToPhoneNumber: z.intersection(
    E164PhoneNumberSchema,
    z.any().meta({ description: 'The phone number that the service should call.' }),
  ),
  SipHeaders: z
    .intersection(
      SipHeadersMapSchema,
      z.any().meta({ description: 'The SIP headers added to an outbound call leg.' }),
    )
    .exactOptional(),
})

export type CreateSipMediaApplicationCallRequest = z.infer<
  typeof CreateSipMediaApplicationCallRequestSchema
>

export const CreateSipMediaApplicationRequestSchema = z.object({
  AwsRegion: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The AWS Region assigned to the SIP media application.' }),
  ),
  Name: z.intersection(
    SipMediaApplicationNameSchema,
    z.any().meta({ description: 'The SIP media application name.' }),
  ),
  Endpoints: z.intersection(
    SipMediaApplicationEndpointListSchema,
    z
      .any()
      .meta({
        description:
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
      }),
  ),
})

export type CreateSipMediaApplicationRequest = z.infer<
  typeof CreateSipMediaApplicationRequestSchema
>

export const CreateSipRuleRequestSchema = z.object({
  Name: z.intersection(
    SipRuleNameSchema,
    z.any().meta({ description: 'The name of the SIP rule.' }),
  ),
  TriggerType: z.intersection(
    SipRuleTriggerTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      }),
  ),
  TriggerValue: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
      }),
  ),
  Disabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Enables or disables a rule. You must disable rules before you can delete them.',
        }),
    )
    .exactOptional(),
  TargetApplications: z.intersection(
    SipRuleTargetApplicationListSchema,
    z
      .any()
      .meta({
        description:
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
      }),
  ),
})

export type CreateSipRuleRequest = z.infer<typeof CreateSipRuleRequestSchema>

export const CreateUserRequestSchema = z.object({
  Username: z
    .intersection(StringSchema, z.any().meta({ description: 'The user name.' }))
    .exactOptional(),
  Email: z
    .intersection(EmailAddressSchema, z.any().meta({ description: "The user's email address." }))
    .exactOptional(),
  UserType: z
    .intersection(UserTypeSchema, z.any().meta({ description: 'The user type.' }))
    .exactOptional(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CreateVoiceConnectorGroupRequestSchema = z.object({
  Name: z.intersection(
    VoiceConnectorGroupNameSchema,
    z.any().meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
  ),
  VoiceConnectorItems: z
    .intersection(
      VoiceConnectorItemListSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connectors to route inbound calls to.' }),
    )
    .exactOptional(),
})

export type CreateVoiceConnectorGroupRequest = z.infer<
  typeof CreateVoiceConnectorGroupRequestSchema
>

export const CreateVoiceConnectorRequestSchema = z.object({
  Name: z.intersection(
    VoiceConnectorNameSchema,
    z.any().meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
  ),
  AwsRegion: z
    .intersection(
      VoiceConnectorAwsRegionSchema,
      z
        .any()
        .meta({
          description:
            ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
        }),
    )
    .exactOptional(),
  RequireEncryption: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
  ),
})

export type CreateVoiceConnectorRequest = z.infer<typeof CreateVoiceConnectorRequestSchema>

export const CredentialListSchema = z.array(CredentialSchema)

export type CredentialList = z.infer<typeof CredentialListSchema>

export const DeleteAccountRequestSchema = z.object({})

export type DeleteAccountRequest = z.infer<typeof DeleteAccountRequestSchema>

export const DeleteAppInstanceAdminRequestSchema = z.object({})

export type DeleteAppInstanceAdminRequest = z.infer<typeof DeleteAppInstanceAdminRequestSchema>

export const DeleteAppInstanceRequestSchema = z.object({})

export type DeleteAppInstanceRequest = z.infer<typeof DeleteAppInstanceRequestSchema>

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = z.object({})

export type DeleteAppInstanceStreamingConfigurationsRequest = z.infer<
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema
>

export const DeleteAppInstanceUserRequestSchema = z.object({})

export type DeleteAppInstanceUserRequest = z.infer<typeof DeleteAppInstanceUserRequestSchema>

export const DeleteAttendeeRequestSchema = z.object({})

export type DeleteAttendeeRequest = z.infer<typeof DeleteAttendeeRequestSchema>

export const DeleteChannelBanRequestSchema = z.object({})

export type DeleteChannelBanRequest = z.infer<typeof DeleteChannelBanRequestSchema>

export const DeleteChannelMembershipRequestSchema = z.object({})

export type DeleteChannelMembershipRequest = z.infer<typeof DeleteChannelMembershipRequestSchema>

export const DeleteChannelMessageRequestSchema = z.object({})

export type DeleteChannelMessageRequest = z.infer<typeof DeleteChannelMessageRequestSchema>

export const DeleteChannelModeratorRequestSchema = z.object({})

export type DeleteChannelModeratorRequest = z.infer<typeof DeleteChannelModeratorRequestSchema>

export const DeleteChannelRequestSchema = z.object({})

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteEventsConfigurationRequestSchema = z.object({})

export type DeleteEventsConfigurationRequest = z.infer<
  typeof DeleteEventsConfigurationRequestSchema
>

export const DeleteMediaCapturePipelineRequestSchema = z.object({})

export type DeleteMediaCapturePipelineRequest = z.infer<
  typeof DeleteMediaCapturePipelineRequestSchema
>

export const DeleteMeetingRequestSchema = z.object({})

export type DeleteMeetingRequest = z.infer<typeof DeleteMeetingRequestSchema>

export const DeletePhoneNumberRequestSchema = z.object({})

export type DeletePhoneNumberRequest = z.infer<typeof DeletePhoneNumberRequestSchema>

export const DeleteProxySessionRequestSchema = z.object({})

export type DeleteProxySessionRequest = z.infer<typeof DeleteProxySessionRequestSchema>

export const DeleteRoomMembershipRequestSchema = z.object({})

export type DeleteRoomMembershipRequest = z.infer<typeof DeleteRoomMembershipRequestSchema>

export const DeleteRoomRequestSchema = z.object({})

export type DeleteRoomRequest = z.infer<typeof DeleteRoomRequestSchema>

export const DeleteSipMediaApplicationRequestSchema = z.object({})

export type DeleteSipMediaApplicationRequest = z.infer<
  typeof DeleteSipMediaApplicationRequestSchema
>

export const DeleteSipRuleRequestSchema = z.object({})

export type DeleteSipRuleRequest = z.infer<typeof DeleteSipRuleRequestSchema>

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = z.object({})

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequest = z.infer<
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const DeleteVoiceConnectorGroupRequestSchema = z.object({})

export type DeleteVoiceConnectorGroupRequest = z.infer<
  typeof DeleteVoiceConnectorGroupRequestSchema
>

export const DeleteVoiceConnectorOriginationRequestSchema = z.object({})

export type DeleteVoiceConnectorOriginationRequest = z.infer<
  typeof DeleteVoiceConnectorOriginationRequestSchema
>

export const DeleteVoiceConnectorProxyRequestSchema = z.object({})

export type DeleteVoiceConnectorProxyRequest = z.infer<
  typeof DeleteVoiceConnectorProxyRequestSchema
>

export const DeleteVoiceConnectorRequestSchema = z.object({})

export type DeleteVoiceConnectorRequest = z.infer<typeof DeleteVoiceConnectorRequestSchema>

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = z.object({})

export type DeleteVoiceConnectorStreamingConfigurationRequest = z.infer<
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema
>

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = z.object({
  Usernames: z.intersection(
    SensitiveStringListSchema,
    z
      .any()
      .meta({
        description:
          'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
      }),
  ),
})

export type DeleteVoiceConnectorTerminationCredentialsRequest = z.infer<
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema
>

export const DeleteVoiceConnectorTerminationRequestSchema = z.object({})

export type DeleteVoiceConnectorTerminationRequest = z.infer<
  typeof DeleteVoiceConnectorTerminationRequestSchema
>

export const DescribeAppInstanceAdminRequestSchema = z.object({})

export type DescribeAppInstanceAdminRequest = z.infer<typeof DescribeAppInstanceAdminRequestSchema>

export const DescribeAppInstanceRequestSchema = z.object({})

export type DescribeAppInstanceRequest = z.infer<typeof DescribeAppInstanceRequestSchema>

export const DescribeAppInstanceUserRequestSchema = z.object({})

export type DescribeAppInstanceUserRequest = z.infer<typeof DescribeAppInstanceUserRequestSchema>

export const DescribeChannelBanRequestSchema = z.object({})

export type DescribeChannelBanRequest = z.infer<typeof DescribeChannelBanRequestSchema>

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = z.object({})

export type DescribeChannelMembershipForAppInstanceUserRequest = z.infer<
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema
>

export const DescribeChannelMembershipRequestSchema = z.object({})

export type DescribeChannelMembershipRequest = z.infer<
  typeof DescribeChannelMembershipRequestSchema
>

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = z.object({})

export type DescribeChannelModeratedByAppInstanceUserRequest = z.infer<
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema
>

export const DescribeChannelModeratorRequestSchema = z.object({})

export type DescribeChannelModeratorRequest = z.infer<typeof DescribeChannelModeratorRequestSchema>

export const DescribeChannelRequestSchema = z.object({})

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DisassociatePhoneNumberFromUserRequestSchema = z.object({})

export type DisassociatePhoneNumberFromUserRequest = z.infer<
  typeof DisassociatePhoneNumberFromUserRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = z.object({
  E164PhoneNumbers: z.intersection(
    E164PhoneNumberListSchema,
    z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequest = z.infer<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = z.object({
  E164PhoneNumbers: z.intersection(
    E164PhoneNumberListSchema,
    z.any().meta({ description: 'List of phone numbers, in E.164 format.' }),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorRequest = z.infer<
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema
>

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = z.object({
  GroupNames: z.intersection(
    NonEmptyStringListSchema,
    z.any().meta({ description: 'The sign-in delegate group names.' }),
  ),
})

export type DisassociateSigninDelegateGroupsFromAccountRequest = z.infer<
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema
>

export const GetAccountRequestSchema = z.object({})

export type GetAccountRequest = z.infer<typeof GetAccountRequestSchema>

export const GetAccountSettingsRequestSchema = z.object({})

export type GetAccountSettingsRequest = z.infer<typeof GetAccountSettingsRequestSchema>

export const GetAppInstanceRetentionSettingsRequestSchema = z.object({})

export type GetAppInstanceRetentionSettingsRequest = z.infer<
  typeof GetAppInstanceRetentionSettingsRequestSchema
>

export const GetAppInstanceStreamingConfigurationsRequestSchema = z.object({})

export type GetAppInstanceStreamingConfigurationsRequest = z.infer<
  typeof GetAppInstanceStreamingConfigurationsRequestSchema
>

export const GetAttendeeRequestSchema = z.object({})

export type GetAttendeeRequest = z.infer<typeof GetAttendeeRequestSchema>

export const GetBotRequestSchema = z.object({})

export type GetBotRequest = z.infer<typeof GetBotRequestSchema>

export const GetChannelMessageRequestSchema = z.object({})

export type GetChannelMessageRequest = z.infer<typeof GetChannelMessageRequestSchema>

export const GetEventsConfigurationRequestSchema = z.object({})

export type GetEventsConfigurationRequest = z.infer<typeof GetEventsConfigurationRequestSchema>

export const GetMediaCapturePipelineRequestSchema = z.object({})

export type GetMediaCapturePipelineRequest = z.infer<typeof GetMediaCapturePipelineRequestSchema>

export const GetMeetingRequestSchema = z.object({})

export type GetMeetingRequest = z.infer<typeof GetMeetingRequestSchema>

export const GetMessagingSessionEndpointRequestSchema = z.object({})

export type GetMessagingSessionEndpointRequest = z.infer<
  typeof GetMessagingSessionEndpointRequestSchema
>

export const GetPhoneNumberOrderRequestSchema = z.object({})

export type GetPhoneNumberOrderRequest = z.infer<typeof GetPhoneNumberOrderRequestSchema>

export const GetPhoneNumberRequestSchema = z.object({})

export type GetPhoneNumberRequest = z.infer<typeof GetPhoneNumberRequestSchema>

export const GetProxySessionRequestSchema = z.object({})

export type GetProxySessionRequest = z.infer<typeof GetProxySessionRequestSchema>

export const GetRetentionSettingsRequestSchema = z.object({})

export type GetRetentionSettingsRequest = z.infer<typeof GetRetentionSettingsRequestSchema>

export const GetRoomRequestSchema = z.object({})

export type GetRoomRequest = z.infer<typeof GetRoomRequestSchema>

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = z.object({})

export type GetSipMediaApplicationLoggingConfigurationRequest = z.infer<
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema
>

export const GetSipMediaApplicationRequestSchema = z.object({})

export type GetSipMediaApplicationRequest = z.infer<typeof GetSipMediaApplicationRequestSchema>

export const GetSipRuleRequestSchema = z.object({})

export type GetSipRuleRequest = z.infer<typeof GetSipRuleRequestSchema>

export const GetUserRequestSchema = z.object({})

export type GetUserRequest = z.infer<typeof GetUserRequestSchema>

export const GetUserSettingsRequestSchema = z.object({})

export type GetUserSettingsRequest = z.infer<typeof GetUserSettingsRequestSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = z.object({})

export type GetVoiceConnectorEmergencyCallingConfigurationRequest = z.infer<
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const GetVoiceConnectorGroupRequestSchema = z.object({})

export type GetVoiceConnectorGroupRequest = z.infer<typeof GetVoiceConnectorGroupRequestSchema>

export const GetVoiceConnectorLoggingConfigurationRequestSchema = z.object({})

export type GetVoiceConnectorLoggingConfigurationRequest = z.infer<
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema
>

export const GetVoiceConnectorOriginationRequestSchema = z.object({})

export type GetVoiceConnectorOriginationRequest = z.infer<
  typeof GetVoiceConnectorOriginationRequestSchema
>

export const GetVoiceConnectorProxyRequestSchema = z.object({})

export type GetVoiceConnectorProxyRequest = z.infer<typeof GetVoiceConnectorProxyRequestSchema>

export const GetVoiceConnectorRequestSchema = z.object({})

export type GetVoiceConnectorRequest = z.infer<typeof GetVoiceConnectorRequestSchema>

export const GetVoiceConnectorStreamingConfigurationRequestSchema = z.object({})

export type GetVoiceConnectorStreamingConfigurationRequest = z.infer<
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema
>

export const GetVoiceConnectorTerminationHealthRequestSchema = z.object({})

export type GetVoiceConnectorTerminationHealthRequest = z.infer<
  typeof GetVoiceConnectorTerminationHealthRequestSchema
>

export const GetVoiceConnectorTerminationRequestSchema = z.object({})

export type GetVoiceConnectorTerminationRequest = z.infer<
  typeof GetVoiceConnectorTerminationRequestSchema
>

export const UserEmailListSchema = z.array(EmailAddressSchema).max(50)

export type UserEmailList = z.infer<typeof UserEmailListSchema>

export const InviteUsersRequestSchema = z.object({
  UserEmailList: z.intersection(
    UserEmailListSchema,
    z
      .any()
      .meta({ description: 'The user email addresses to which to send the email invitation.' }),
  ),
  UserType: z
    .intersection(UserTypeSchema, z.any().meta({ description: 'The user type.' }))
    .exactOptional(),
})

export type InviteUsersRequest = z.infer<typeof InviteUsersRequestSchema>

export const ProfileServiceMaxResultsSchema = z.int().min(1).max(200)

export type ProfileServiceMaxResults = z.infer<typeof ProfileServiceMaxResultsSchema>

export const ListAccountsRequestSchema = z.object({})

export type ListAccountsRequest = z.infer<typeof ListAccountsRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAppInstanceAdminsRequestSchema = z.object({})

export type ListAppInstanceAdminsRequest = z.infer<typeof ListAppInstanceAdminsRequestSchema>

export const ListAppInstanceUsersRequestSchema = z.object({})

export type ListAppInstanceUsersRequest = z.infer<typeof ListAppInstanceUsersRequestSchema>

export const ListAppInstancesRequestSchema = z.object({})

export type ListAppInstancesRequest = z.infer<typeof ListAppInstancesRequestSchema>

export const ListAttendeeTagsRequestSchema = z.object({})

export type ListAttendeeTagsRequest = z.infer<typeof ListAttendeeTagsRequestSchema>

export const ResultMaxSchema = z.int().min(1).max(99)

export type ResultMax = z.infer<typeof ResultMaxSchema>

export const ListAttendeesRequestSchema = z.object({})

export type ListAttendeesRequest = z.infer<typeof ListAttendeesRequestSchema>

export const ListBotsRequestSchema = z.object({})

export type ListBotsRequest = z.infer<typeof ListBotsRequestSchema>

export const ListChannelBansRequestSchema = z.object({})

export type ListChannelBansRequest = z.infer<typeof ListChannelBansRequestSchema>

export const ListChannelMembershipsForAppInstanceUserRequestSchema = z.object({})

export type ListChannelMembershipsForAppInstanceUserRequest = z.infer<
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema
>

export const ListChannelMembershipsRequestSchema = z.object({})

export type ListChannelMembershipsRequest = z.infer<typeof ListChannelMembershipsRequestSchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListChannelMessagesRequestSchema = z.object({})

export type ListChannelMessagesRequest = z.infer<typeof ListChannelMessagesRequestSchema>

export const ListChannelModeratorsRequestSchema = z.object({})

export type ListChannelModeratorsRequest = z.infer<typeof ListChannelModeratorsRequestSchema>

export const ListChannelsModeratedByAppInstanceUserRequestSchema = z.object({})

export type ListChannelsModeratedByAppInstanceUserRequest = z.infer<
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema
>

export const ListChannelsRequestSchema = z.object({})

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListMediaCapturePipelinesRequestSchema = z.object({})

export type ListMediaCapturePipelinesRequest = z.infer<
  typeof ListMediaCapturePipelinesRequestSchema
>

export const ListMeetingTagsRequestSchema = z.object({})

export type ListMeetingTagsRequest = z.infer<typeof ListMeetingTagsRequestSchema>

export const ListMeetingsRequestSchema = z.object({})

export type ListMeetingsRequest = z.infer<typeof ListMeetingsRequestSchema>

export const ListPhoneNumberOrdersRequestSchema = z.object({})

export type ListPhoneNumberOrdersRequest = z.infer<typeof ListPhoneNumberOrdersRequestSchema>

export const ListPhoneNumbersRequestSchema = z.object({})

export type ListPhoneNumbersRequest = z.infer<typeof ListPhoneNumbersRequestSchema>

export const ListProxySessionsRequestSchema = z.object({})

export type ListProxySessionsRequest = z.infer<typeof ListProxySessionsRequestSchema>

export const ListRoomMembershipsRequestSchema = z.object({})

export type ListRoomMembershipsRequest = z.infer<typeof ListRoomMembershipsRequestSchema>

export const ListRoomsRequestSchema = z.object({})

export type ListRoomsRequest = z.infer<typeof ListRoomsRequestSchema>

export const ListSipMediaApplicationsRequestSchema = z.object({})

export type ListSipMediaApplicationsRequest = z.infer<typeof ListSipMediaApplicationsRequestSchema>

export const ListSipRulesRequestSchema = z.object({})

export type ListSipRulesRequest = z.infer<typeof ListSipRulesRequestSchema>

export const ListSupportedPhoneNumberCountriesRequestSchema = z.object({})

export type ListSupportedPhoneNumberCountriesRequest = z.infer<
  typeof ListSupportedPhoneNumberCountriesRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListUsersRequestSchema = z.object({})

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const ListVoiceConnectorGroupsRequestSchema = z.object({})

export type ListVoiceConnectorGroupsRequest = z.infer<typeof ListVoiceConnectorGroupsRequestSchema>

export const ListVoiceConnectorTerminationCredentialsRequestSchema = z.object({})

export type ListVoiceConnectorTerminationCredentialsRequest = z.infer<
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema
>

export const ListVoiceConnectorsRequestSchema = z.object({})

export type ListVoiceConnectorsRequest = z.infer<typeof ListVoiceConnectorsRequestSchema>

export const LogoutUserRequestSchema = z.object({})

export type LogoutUserRequest = z.infer<typeof LogoutUserRequestSchema>

export const MeetingTagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type MeetingTagKeyList = z.infer<typeof MeetingTagKeyListSchema>

export const NonEmptyContentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)

export type NonEmptyContent = z.infer<typeof NonEmptyContentSchema>

export const PhoneNumberMaxResultsSchema = z.int().min(1).max(500)

export type PhoneNumberMaxResults = z.infer<typeof PhoneNumberMaxResultsSchema>

export const PutAppInstanceRetentionSettingsRequestSchema = z.object({
  AppInstanceRetentionSettings: z.intersection(
    AppInstanceRetentionSettingsSchema,
    z.any().meta({ description: 'The time in days to retain data. Data type: number.' }),
  ),
})

export type PutAppInstanceRetentionSettingsRequest = z.infer<
  typeof PutAppInstanceRetentionSettingsRequestSchema
>

export const PutAppInstanceStreamingConfigurationsRequestSchema = z.object({
  AppInstanceStreamingConfigurations: z.intersection(
    AppInstanceStreamingConfigurationListSchema,
    z
      .any()
      .meta({ description: 'The streaming configurations set for an <code>AppInstance</code>.' }),
  ),
})

export type PutAppInstanceStreamingConfigurationsRequest = z.infer<
  typeof PutAppInstanceStreamingConfigurationsRequestSchema
>

export const PutEventsConfigurationRequestSchema = z.object({
  OutboundEventsHTTPSEndpoint: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({ description: 'HTTPS endpoint that allows the bot to receive outgoing events.' }),
    )
    .exactOptional(),
  LambdaFunctionArn: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description: 'Lambda function ARN that allows the bot to receive outgoing events.',
        }),
    )
    .exactOptional(),
})

export type PutEventsConfigurationRequest = z.infer<typeof PutEventsConfigurationRequestSchema>

export const PutRetentionSettingsRequestSchema = z.object({
  RetentionSettings: z.intersection(
    RetentionSettingsSchema,
    z.any().meta({ description: 'The retention settings.' }),
  ),
})

export type PutRetentionSettingsRequest = z.infer<typeof PutRetentionSettingsRequestSchema>

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = z.object({
  SipMediaApplicationLoggingConfiguration: z
    .intersection(
      SipMediaApplicationLoggingConfigurationSchema,
      z.any().meta({ description: 'The actual logging configuration.' }),
    )
    .exactOptional(),
})

export type PutSipMediaApplicationLoggingConfigurationRequest = z.infer<
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = z.object({
  EmergencyCallingConfiguration: z.intersection(
    EmergencyCallingConfigurationSchema,
    z.any().meta({ description: 'The emergency calling configuration details.' }),
  ),
})

export type PutVoiceConnectorEmergencyCallingConfigurationRequest = z.infer<
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const PutVoiceConnectorLoggingConfigurationRequestSchema = z.object({
  LoggingConfiguration: z.intersection(
    LoggingConfigurationSchema,
    z.any().meta({ description: 'The logging configuration details to add.' }),
  ),
})

export type PutVoiceConnectorLoggingConfigurationRequest = z.infer<
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorOriginationRequestSchema = z.object({
  Origination: z.intersection(
    OriginationSchema,
    z.any().meta({ description: 'The origination setting details to add.' }),
  ),
})

export type PutVoiceConnectorOriginationRequest = z.infer<
  typeof PutVoiceConnectorOriginationRequestSchema
>

export const PutVoiceConnectorProxyRequestSchema = z.object({
  DefaultSessionExpiryMinutes: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The default number of minutes allowed for proxy sessions.' }),
  ),
  PhoneNumberPoolCountries: z.intersection(
    CountryListSchema,
    z.any().meta({ description: 'The countries for proxy phone numbers to be selected from.' }),
  ),
  FallBackPhoneNumber: z
    .intersection(
      E164PhoneNumberSchema,
      z
        .any()
        .meta({ description: 'The phone number to route calls to after a proxy session expires.' }),
    )
    .exactOptional(),
  Disabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
        }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorProxyRequest = z.infer<typeof PutVoiceConnectorProxyRequestSchema>

export const PutVoiceConnectorStreamingConfigurationRequestSchema = z.object({
  StreamingConfiguration: z.intersection(
    StreamingConfigurationSchema,
    z.any().meta({ description: 'The streaming configuration details to add.' }),
  ),
})

export type PutVoiceConnectorStreamingConfigurationRequest = z.infer<
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema
>

export const PutVoiceConnectorTerminationCredentialsRequestSchema = z.object({
  Credentials: z
    .intersection(
      CredentialListSchema,
      z.any().meta({ description: 'The termination SIP credentials.' }),
    )
    .exactOptional(),
})

export type PutVoiceConnectorTerminationCredentialsRequest = z.infer<
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema
>

export const PutVoiceConnectorTerminationRequestSchema = z.object({
  Termination: z.intersection(
    TerminationSchema,
    z.any().meta({ description: 'The termination setting details to add.' }),
  ),
})

export type PutVoiceConnectorTerminationRequest = z.infer<
  typeof PutVoiceConnectorTerminationRequestSchema
>

export const RedactChannelMessageRequestSchema = z.object({})

export type RedactChannelMessageRequest = z.infer<typeof RedactChannelMessageRequestSchema>

export const RedactConversationMessageRequestSchema = z.object({})

export type RedactConversationMessageRequest = z.infer<
  typeof RedactConversationMessageRequestSchema
>

export const RedactRoomMessageRequestSchema = z.object({})

export type RedactRoomMessageRequest = z.infer<typeof RedactRoomMessageRequestSchema>

export const RegenerateSecurityTokenRequestSchema = z.object({})

export type RegenerateSecurityTokenRequest = z.infer<typeof RegenerateSecurityTokenRequestSchema>

export const ResetPersonalPINRequestSchema = z.object({})

export type ResetPersonalPINRequest = z.infer<typeof ResetPersonalPINRequestSchema>

export const RestorePhoneNumberRequestSchema = z.object({})

export type RestorePhoneNumberRequest = z.infer<typeof RestorePhoneNumberRequestSchema>

export const SMAUpdateCallArgumentsMapSchema = z.record(z.string(), SensitiveStringSchema)

export type SMAUpdateCallArgumentsMap = z.infer<typeof SMAUpdateCallArgumentsMapSchema>

export const TollFreePrefixSchema = z
  .string()
  .regex(/^8(00|33|44|55|66|77|88)$/)
  .length(3)

export type TollFreePrefix = z.infer<typeof TollFreePrefixSchema>

export const SearchAvailablePhoneNumbersRequestSchema = z.object({})

export type SearchAvailablePhoneNumbersRequest = z.infer<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SendChannelMessageRequestSchema = z.object({
  Content: z.intersection(
    NonEmptyContentSchema,
    z.any().meta({ description: 'The content of the message.' }),
  ),
  Type: z.intersection(
    ChannelMessageTypeSchema,
    z
      .any()
      .meta({ description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.' }),
  ),
  Persistence: z.intersection(
    ChannelMessagePersistenceTypeSchema,
    z
      .any()
      .meta({
        description:
          'Boolean that controls whether the message is persisted on the back end. Required.',
      }),
  ),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'The optional metadata for each message.' }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z.any().meta({ description: 'The <code>Idempotency</code> token for each client request.' }),
  ),
})

export type SendChannelMessageRequest = z.infer<typeof SendChannelMessageRequestSchema>

export const TranscriptionConfigurationSchema = z
  .object({
    EngineTranscribeSettings: z
      .intersection(
        EngineTranscribeSettingsSchema,
        z
          .any()
          .meta({
            description: 'The transcription configuration settings passed to Amazon Transcribe.',
          }),
      )
      .exactOptional(),
    EngineTranscribeMedicalSettings: z
      .intersection(
        EngineTranscribeMedicalSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The transcription configuration settings passed to Amazon Transcribe Medical.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
  })

export type TranscriptionConfiguration = z.infer<typeof TranscriptionConfigurationSchema>

export const StartMeetingTranscriptionRequestSchema = z.object({
  TranscriptionConfiguration: z.intersection(
    TranscriptionConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      }),
  ),
})

export type StartMeetingTranscriptionRequest = z.infer<
  typeof StartMeetingTranscriptionRequestSchema
>

export const StopMeetingTranscriptionRequestSchema = z.object({})

export type StopMeetingTranscriptionRequest = z.infer<typeof StopMeetingTranscriptionRequestSchema>

export const TagAttendeeRequestSchema = z.object({
  Tags: z.intersection(
    AttendeeTagListSchema,
    z.any().meta({ description: 'The tag key-value pairs.' }),
  ),
})

export type TagAttendeeRequest = z.infer<typeof TagAttendeeRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagMeetingRequestSchema = z.object({
  Tags: z.intersection(
    MeetingTagListSchema,
    z.any().meta({ description: 'The tag key-value pairs.' }),
  ),
})

export type TagMeetingRequest = z.infer<typeof TagMeetingRequestSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(ArnSchema, z.any().meta({ description: 'The resource ARN.' })),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tag key-value pairs.' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagAttendeeRequestSchema = z.object({
  TagKeys: z.intersection(AttendeeTagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type UntagAttendeeRequest = z.infer<typeof UntagAttendeeRequestSchema>

export const UntagMeetingRequestSchema = z.object({
  TagKeys: z.intersection(MeetingTagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type UntagMeetingRequest = z.infer<typeof UntagMeetingRequestSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(ArnSchema, z.any().meta({ description: 'The resource ARN.' })),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = z.object({
  Name: z
    .intersection(
      AccountNameSchema,
      z.any().meta({ description: 'The new name for the specified Amazon Chime account.' }),
    )
    .exactOptional(),
  DefaultLicense: z
    .intersection(
      LicenseSchema,
      z
        .any()
        .meta({
          description: 'The default license applied when you add users to an Amazon Chime account.',
        }),
    )
    .exactOptional(),
})

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UpdateAccountSettingsRequestSchema = z.object({
  AccountSettings: z.intersection(
    AccountSettingsSchema,
    z.any().meta({ description: 'The Amazon Chime account settings to update.' }),
  ),
})

export type UpdateAccountSettingsRequest = z.infer<typeof UpdateAccountSettingsRequestSchema>

export const UpdateAppInstanceRequestSchema = z.object({
  Name: z.intersection(
    NonEmptyResourceNameSchema,
    z.any().meta({ description: 'The name that you want to change.' }),
  ),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'The metadata that you want to change.' }),
    )
    .exactOptional(),
})

export type UpdateAppInstanceRequest = z.infer<typeof UpdateAppInstanceRequestSchema>

export const UpdateAppInstanceUserRequestSchema = z.object({
  Name: z.intersection(
    UserNameSchema,
    z.any().meta({ description: 'The name of the <code>AppInstanceUser</code>.' }),
  ),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
    )
    .exactOptional(),
})

export type UpdateAppInstanceUserRequest = z.infer<typeof UpdateAppInstanceUserRequestSchema>

export const UpdateBotRequestSchema = z.object({
  Disabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({ description: 'When true, stops the specified bot from running in your account.' }),
    )
    .exactOptional(),
})

export type UpdateBotRequest = z.infer<typeof UpdateBotRequestSchema>

export const UpdateChannelMessageRequestSchema = z.object({
  Content: z
    .intersection(
      ContentSchema,
      z.any().meta({ description: 'The content of the message being updated.' }),
    )
    .exactOptional(),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'The metadata of the message being updated.' }),
    )
    .exactOptional(),
})

export type UpdateChannelMessageRequest = z.infer<typeof UpdateChannelMessageRequestSchema>

export const UpdateChannelReadMarkerRequestSchema = z.object({})

export type UpdateChannelReadMarkerRequest = z.infer<typeof UpdateChannelReadMarkerRequestSchema>

export const UpdateChannelRequestSchema = z.object({
  Name: z.intersection(
    NonEmptyResourceNameSchema,
    z.any().meta({ description: 'The name of the channel.' }),
  ),
  Mode: z.intersection(
    ChannelModeSchema,
    z.any().meta({ description: 'The mode of the update request.' }),
  ),
  Metadata: z
    .intersection(
      MetadataSchema,
      z.any().meta({ description: 'The metadata for the update request.' }),
    )
    .exactOptional(),
})

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateGlobalSettingsRequestSchema = z.object({
  BusinessCalling: z
    .intersection(
      BusinessCallingSettingsSchema,
      z.any().meta({ description: 'The Amazon Chime Business Calling settings.' }),
    )
    .exactOptional(),
  VoiceConnector: z
    .intersection(
      VoiceConnectorSettingsSchema,
      z.any().meta({ description: 'The Amazon Chime Voice Connector settings.' }),
    )
    .exactOptional(),
})

export type UpdateGlobalSettingsRequest = z.infer<typeof UpdateGlobalSettingsRequestSchema>

export const UpdatePhoneNumberRequestSchema = z.object({
  ProductType: z
    .intersection(PhoneNumberProductTypeSchema, z.any().meta({ description: 'The product type.' }))
    .exactOptional(),
  CallingName: z
    .intersection(
      CallingNameSchema,
      z.any().meta({ description: 'The outbound calling name associated with the phone number.' }),
    )
    .exactOptional(),
})

export type UpdatePhoneNumberRequest = z.infer<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberSettingsRequestSchema = z.object({
  CallingName: z.intersection(
    CallingNameSchema,
    z.any().meta({ description: 'The default outbound calling name for the account.' }),
  ),
})

export type UpdatePhoneNumberSettingsRequest = z.infer<
  typeof UpdatePhoneNumberSettingsRequestSchema
>

export const UpdateProxySessionRequestSchema = z.object({
  Capabilities: z.intersection(
    CapabilityListSchema,
    z.any().meta({ description: 'The proxy session capabilities.' }),
  ),
  ExpiryMinutes: z
    .intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: 'The number of minutes allowed for the proxy session.' }),
    )
    .exactOptional(),
})

export type UpdateProxySessionRequest = z.infer<typeof UpdateProxySessionRequestSchema>

export const UpdateRoomMembershipRequestSchema = z.object({
  Role: z
    .intersection(
      RoomMembershipRoleSchema,
      z.any().meta({ description: 'The role of the member.' }),
    )
    .exactOptional(),
})

export type UpdateRoomMembershipRequest = z.infer<typeof UpdateRoomMembershipRequestSchema>

export const UpdateRoomRequestSchema = z.object({
  Name: z
    .intersection(SensitiveStringSchema, z.any().meta({ description: 'The room name.' }))
    .exactOptional(),
})

export type UpdateRoomRequest = z.infer<typeof UpdateRoomRequestSchema>

export const UpdateSipMediaApplicationCallRequestSchema = z.object({
  Arguments: z.intersection(
    SMAUpdateCallArgumentsMapSchema,
    z
      .any()
      .meta({
        description:
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
      }),
  ),
})

export type UpdateSipMediaApplicationCallRequest = z.infer<
  typeof UpdateSipMediaApplicationCallRequestSchema
>

export const UpdateSipMediaApplicationRequestSchema = z.object({
  Name: z
    .intersection(
      SipMediaApplicationNameSchema,
      z.any().meta({ description: 'The new name for the specified SIP media application.' }),
    )
    .exactOptional(),
  Endpoints: z
    .intersection(
      SipMediaApplicationEndpointListSchema,
      z
        .any()
        .meta({ description: 'The new set of endpoints for the specified SIP media application.' }),
    )
    .exactOptional(),
})

export type UpdateSipMediaApplicationRequest = z.infer<
  typeof UpdateSipMediaApplicationRequestSchema
>

export const UpdateSipRuleRequestSchema = z.object({
  Name: z.intersection(
    SipRuleNameSchema,
    z.any().meta({ description: 'The new name for the specified SIP rule.' }),
  ),
  Disabled: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({ description: 'The new value specified to indicate whether the rule is disabled.' }),
    )
    .exactOptional(),
  TargetApplications: z
    .intersection(
      SipRuleTargetApplicationListSchema,
      z.any().meta({ description: 'The new value of the list of target applications.' }),
    )
    .exactOptional(),
})

export type UpdateSipRuleRequest = z.infer<typeof UpdateSipRuleRequestSchema>

export const UpdateUserRequestSchema = z.object({
  LicenseType: z
    .intersection(
      LicenseSchema,
      z
        .any()
        .meta({
          description:
            'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        }),
    )
    .exactOptional(),
  UserType: z
    .intersection(UserTypeSchema, z.any().meta({ description: 'The user type.' }))
    .exactOptional(),
  AlexaForBusinessMetadata: z
    .intersection(
      AlexaForBusinessMetadataSchema,
      z.any().meta({ description: 'The Alexa for Business metadata.' }),
    )
    .exactOptional(),
})

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const UpdateUserSettingsRequestSchema = z.object({
  UserSettings: z.intersection(
    UserSettingsSchema,
    z.any().meta({ description: 'The user settings to update.' }),
  ),
})

export type UpdateUserSettingsRequest = z.infer<typeof UpdateUserSettingsRequestSchema>

export const UpdateVoiceConnectorGroupRequestSchema = z.object({
  Name: z.intersection(
    VoiceConnectorGroupNameSchema,
    z.any().meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
  ),
  VoiceConnectorItems: z.intersection(
    VoiceConnectorItemListSchema,
    z
      .any()
      .meta({ description: 'The <code>VoiceConnectorItems</code> to associate with the group.' }),
  ),
})

export type UpdateVoiceConnectorGroupRequest = z.infer<
  typeof UpdateVoiceConnectorGroupRequestSchema
>

export const UpdateVoiceConnectorRequestSchema = z.object({
  Name: z.intersection(
    VoiceConnectorNameSchema,
    z.any().meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
  ),
  RequireEncryption: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
  ),
})

export type UpdateVoiceConnectorRequest = z.infer<typeof UpdateVoiceConnectorRequestSchema>

export const ValidateE911AddressRequestSchema = z.object({
  AwsAccountId: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The AWS account ID.' }),
  ),
  StreetNumber: z.intersection(
    SensitiveNonEmptyStringSchema,
    z
      .any()
      .meta({
        description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
      }),
  ),
  StreetInfo: z.intersection(
    SensitiveNonEmptyStringSchema,
    z
      .any()
      .meta({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
  ),
  City: z.intersection(
    SensitiveNonEmptyStringSchema,
    z.any().meta({ description: 'The address city, such as <code>Portland</code>.' }),
  ),
  State: z.intersection(
    SensitiveNonEmptyStringSchema,
    z.any().meta({ description: 'The address state, such as <code>ME</code>.' }),
  ),
  Country: z.intersection(
    SensitiveNonEmptyStringSchema,
    z.any().meta({ description: 'The address country, such as <code>US</code>. ' }),
  ),
  PostalCode: z.intersection(
    SensitiveNonEmptyStringSchema,
    z.any().meta({ description: 'The address postal code, such as <code>04352</code>.' }),
  ),
})

export type ValidateE911AddressRequest = z.infer<typeof ValidateE911AddressRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumberHandler = defineHandler({
  param: z.object({ accountId: z.string(), userId: z.string() }),
  query: z.object({ operation: z.literal('associate-phone-number') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    E164PhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({ description: 'The phone number, in E.164 format.' }),
  }),
  response: AssociatePhoneNumberWithUserResponseSchema,
})

export const postAccountsAccountIdOperationAssociateSigninDelegateGroupsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('associate-signin-delegate-groups') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SigninDelegateGroups: z
      .array(SigninDelegateGroupSchema)
      .meta({ description: 'The sign-in delegate groups.' }),
  }),
  response: AssociateSigninDelegateGroupsWithAccountResponseSchema,
})

export const postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateHandler = defineHandler(
  {
    param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('batch-create') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      MembershipItemList: z
        .array(MembershipItemSchema)
        .max(50)
        .meta({ description: 'The list of membership items.' }),
    }),
    response: BatchCreateRoomMembershipResponseSchema,
  },
)

export const postAccountsAccountIdUsersOperationSuspendHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('suspend') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UserIdList: z
      .array(NonEmptyStringSchema)
      .max(50)
      .meta({ description: 'The request containing the user IDs to suspend.' }),
  }),
  response: BatchSuspendUserResponseSchema,
})

export const postAccountsAccountIdUsersOperationUnsuspendHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('unsuspend') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UserIdList: z
      .array(NonEmptyStringSchema)
      .max(50)
      .meta({ description: 'The request containing the user IDs to unsuspend.' }),
  }),
  response: BatchUnsuspendUserResponseSchema,
})

export const getAccountsAccountIdUsersHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({
    'user-email': z
      .string()
      .regex(/.+@.+\..+/)
      .exactOptional(),
    'user-type': z.enum(['PrivateUser', 'SharedDevice']).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListUsersResponseSchema,
})

export const postAccountsAccountIdUsersHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UpdateUserRequestItems: z
      .array(UpdateUserRequestItemSchema)
      .max(20)
      .meta({ description: 'The request containing the user IDs and details to update.' }),
  }),
  response: BatchUpdateUserResponseSchema,
})

export const getAccountsHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(100)
      .exactOptional(),
    'user-email': z
      .string()
      .regex(/.+@.+\..+/)
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAccountsResponseSchema,
})

export const postAccountsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(100)
      .meta({ description: 'The name of the Amazon Chime account.' }),
  }),
  response: CreateAccountResponseSchema,
})

export const getAccountsAccountIdBotsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListBotsResponseSchema,
})

export const postAccountsAccountIdBotsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DisplayName: z.string().meta({ description: 'The bot display name.' }),
    Domain: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The domain of the Amazon Chime Enterprise account.' })
      .exactOptional(),
  }),
  response: CreateBotResponseSchema,
})

export const getAccountsAccountIdRoomsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({
    'member-id': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRoomsResponseSchema,
})

export const postAccountsAccountIdRoomsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z.string().meta({ description: 'The room name.' }),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({ description: 'The idempotency token for the request.' })
      .exactOptional(),
  }),
  response: CreateRoomResponseSchema,
})

export const getAccountsAccountIdRoomsRoomIdMembershipsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRoomMembershipsResponseSchema,
})

export const postAccountsAccountIdRoomsRoomIdMembershipsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MemberId: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The Amazon Chime member ID (user ID or bot ID).' }),
    Role: z
      .enum(['Administrator', 'Member'])
      .meta({ description: 'The role of the member.' })
      .exactOptional(),
  }),
  response: CreateRoomMembershipResponseSchema,
})

export const postAccountsAccountIdUsersOperationCreateHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('create') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Username: z.string().meta({ description: 'The user name.' }).exactOptional(),
    Email: z
      .string()
      .regex(/.+@.+\..+/)
      .meta({ description: "The user's email address." })
      .exactOptional(),
    UserType: z
      .enum(['PrivateUser', 'SharedDevice'])
      .meta({ description: 'The user type.' })
      .exactOptional(),
  }),
  response: CreateUserResponseSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccountResponseSchema,
})

export const postAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(100)
      .meta({ description: 'The new name for the specified Amazon Chime account.' })
      .exactOptional(),
    DefaultLicense: z
      .enum(['Basic', 'Plus', 'Pro', 'ProTrial'])
      .meta({
        description: 'The default license applied when you add users to an Amazon Chime account.',
      })
      .exactOptional(),
  }),
  response: UpdateAccountResponseSchema,
})

export const deleteAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAccountResponseSchema,
})

export const getAccountsAccountIdBotsBotIdEventsConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEventsConfigurationResponseSchema,
})

export const putAccountsAccountIdBotsBotIdEventsConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    OutboundEventsHTTPSEndpoint: z
      .string()
      .meta({ description: 'HTTPS endpoint that allows the bot to receive outgoing events.' })
      .exactOptional(),
    LambdaFunctionArn: z
      .string()
      .meta({ description: 'Lambda function ARN that allows the bot to receive outgoing events.' })
      .exactOptional(),
  }),
  response: PutEventsConfigurationResponseSchema,
})

export const deleteAccountsAccountIdBotsBotIdEventsConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountsAccountIdRoomsRoomIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRoomResponseSchema,
})

export const postAccountsAccountIdRoomsRoomIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({ Name: z.string().meta({ description: 'The room name.' }).exactOptional() }),
  response: UpdateRoomResponseSchema,
})

export const deleteAccountsAccountIdRoomsRoomIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), roomId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().regex(/.*\S.*/),
    roomId: z.string().regex(/.*\S.*/),
    memberId: z.string().regex(/.*\S.*/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Role: z
      .enum(['Administrator', 'Member'])
      .meta({ description: 'The role of the member.' })
      .exactOptional(),
  }),
  response: UpdateRoomMembershipResponseSchema,
})

export const deleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().regex(/.*\S.*/),
    roomId: z.string().regex(/.*\S.*/),
    memberId: z.string().regex(/.*\S.*/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumberHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), userId: z.string() }),
    query: z.object({ operation: z.literal('disassociate-phone-number') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociatePhoneNumberFromUserResponseSchema,
  })

export const postAccountsAccountIdOperationDisassociateSigninDelegateGroupsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('disassociate-signin-delegate-groups') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    GroupNames: z
      .array(StringSchema)
      .min(1)
      .meta({ description: 'The sign-in delegate group names.' }),
  }),
  response: DisassociateSigninDelegateGroupsFromAccountResponseSchema,
})

export const getAccountsAccountIdSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccountSettingsResponseSchema,
})

export const putAccountsAccountIdSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AccountSettings: z
      .object({
        DisableRemoteControl: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Setting that stops or starts remote control of shared screens during meetings.',
              }),
          )
          .exactOptional(),
        EnableDialOut: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
      }),
  }),
  response: UpdateAccountSettingsResponseSchema,
})

export const getAccountsAccountIdBotsBotIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBotResponseSchema,
})

export const postAccountsAccountIdBotsBotIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Disabled: z
      .boolean()
      .meta({ description: 'When true, stops the specified bot from running in your account.' })
      .exactOptional(),
  }),
  response: UpdateBotResponseSchema,
})

export const getAccountsAccountIdRetentionSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRetentionSettingsResponseSchema,
})

export const putAccountsAccountIdRetentionSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    RetentionSettings: z
      .object({
        RoomRetentionSettings: z
          .intersection(
            RoomRetentionSettingsSchema,
            z.any().meta({ description: 'The chat room retention settings.' }),
          )
          .exactOptional(),
        ConversationRetentionSettings: z
          .intersection(
            ConversationRetentionSettingsSchema,
            z.any().meta({ description: 'The chat conversation retention settings.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
      }),
  }),
  response: PutRetentionSettingsResponseSchema,
})

export const getAccountsAccountIdUsersUserIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), userId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetUserResponseSchema,
})

export const postAccountsAccountIdUsersUserIdHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), userId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LicenseType: z
      .enum(['Basic', 'Plus', 'Pro', 'ProTrial'])
      .meta({
        description:
          'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
      })
      .exactOptional(),
    UserType: z
      .enum(['PrivateUser', 'SharedDevice'])
      .meta({ description: 'The user type.' })
      .exactOptional(),
    AlexaForBusinessMetadata: z
      .object({
        IsAlexaForBusinessEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Starts or stops Alexa for Business.' }),
          )
          .exactOptional(),
        AlexaForBusinessRoomArn: z
          .intersection(
            SensitiveStringSchema,
            z.any().meta({ description: 'The ARN of the room resource.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
      })
      .exactOptional(),
  }),
  response: UpdateUserResponseSchema,
})

export const getAccountsAccountIdUsersUserIdSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string(), userId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetUserSettingsResponseSchema,
})

export const putAccountsAccountIdUsersUserIdSettingsHandler = defineHandler({
  param: z.object({ accountId: z.string(), userId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UserSettings: z
      .object({
        Telephony: z
          .intersection(
            TelephonySettingsSchema,
            z.any().meta({ description: 'The telephony settings associated with the user.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
      }),
  }),
})

export const postAccountsAccountIdUsersOperationAddHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('add') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UserEmailList: z
      .array(EmailAddressSchema)
      .max(50)
      .meta({ description: 'The user email addresses to which to send the email invitation.' }),
    UserType: z
      .enum(['PrivateUser', 'SharedDevice'])
      .meta({ description: 'The user type.' })
      .exactOptional(),
  }),
  response: InviteUsersResponseSchema,
})

export const postAccountsAccountIdUsersUserIdOperationLogoutHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), userId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('logout') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: LogoutUserResponseSchema,
})

export const postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedactHandler =
  defineHandler({
    param: z.object({
      accountId: z.string().regex(/.*\S.*/),
      conversationId: z.string().regex(/.*\S.*/),
      messageId: z.string().regex(/.*\S.*/),
    }),
    query: z.object({ operation: z.literal('redact') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: RedactConversationMessageResponseSchema,
  })

export const postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedactHandler =
  defineHandler({
    param: z.object({
      accountId: z.string().regex(/.*\S.*/),
      roomId: z.string().regex(/.*\S.*/),
      messageId: z.string().regex(/.*\S.*/),
    }),
    query: z.object({ operation: z.literal('redact') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: RedactRoomMessageResponseSchema,
  })

export const postAccountsAccountIdBotsBotIdOperationRegenerateSecurityTokenHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), botId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('regenerate-security-token') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RegenerateSecurityTokenResponseSchema,
})

export const postAccountsAccountIdUsersUserIdOperationResetPersonalPinHandler = defineHandler({
  param: z.object({ accountId: z.string().regex(/.*\S.*/), userId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('reset-personal-pin') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ResetPersonalPINResponseSchema,
})

export const postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbersHandler =
  defineHandler({
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('associate-phone-numbers') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      E164PhoneNumbers: z
        .array(E164PhoneNumberSchema)
        .meta({ description: 'List of phone numbers, in E.164 format.' }),
      ForceAssociate: z
        .boolean()
        .meta({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        })
        .exactOptional(),
    }),
    response: AssociatePhoneNumbersWithVoiceConnectorResponseSchema,
  })

export const getVoiceConnectorsVoiceConnectorIdProxySessionsHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    status: z.enum(['Open', 'InProgress', 'Closed']).exactOptional(),
    'next-token': z.string().max(65535).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProxySessionsResponseSchema,
})

export const postVoiceConnectorsVoiceConnectorIdProxySessionsHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ParticipantPhoneNumbers: z
      .array(E164PhoneNumberSchema)
      .length(2)
      .meta({ description: 'The participant phone numbers.' }),
    Name: z
      .string()
      .regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)
      .meta({ description: 'The name of the proxy session.' })
      .exactOptional(),
    ExpiryMinutes: z
      .int()
      .min(1)
      .meta({ description: 'The number of minutes allowed for the proxy session.' })
      .exactOptional(),
    Capabilities: z
      .array(CapabilitySchema)
      .meta({ description: 'The proxy session capabilities.' }),
    NumberSelectionBehavior: z
      .enum(['PreferSticky', 'AvoidSticky'])
      .meta({
        description:
          'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
      })
      .exactOptional(),
    GeoMatchLevel: z
      .enum(['Country', 'AreaCode'])
      .meta({
        description:
          'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
      })
      .exactOptional(),
    GeoMatchParams: z
      .object({
        Country: z
          .intersection(CountrySchema, z.any().meta({ description: 'The country.' }))
          .exactOptional(),
        AreaCode: z
          .intersection(AreaCodeSchema, z.any().meta({ description: 'The area code.' }))
          .exactOptional(),
      })
      .meta({
        description: 'The country and area code for a proxy phone number in a proxy phone session.',
      })
      .exactOptional(),
  }),
  response: CreateProxySessionResponseSchema,
})

export const getVoiceConnectorsHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVoiceConnectorsResponseSchema,
})

export const postVoiceConnectorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
    AwsRegion: z
      .enum(['us-east-1', 'us-west-2'])
      .meta({
        description:
          ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
      })
      .exactOptional(),
    RequireEncryption: z
      .boolean()
      .meta({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
  }),
  response: CreateVoiceConnectorResponseSchema,
})

export const getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
    proxySessionId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetProxySessionResponseSchema,
})

export const postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
    proxySessionId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Capabilities: z
      .array(CapabilitySchema)
      .meta({ description: 'The proxy session capabilities.' }),
    ExpiryMinutes: z
      .int()
      .min(1)
      .meta({ description: 'The number of minutes allowed for the proxy session.' })
      .exactOptional(),
  }),
  response: UpdateProxySessionResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler =
  defineHandler({
    param: z.object({
      voiceConnectorId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128),
      proxySessionId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const getVoiceConnectorsVoiceConnectorIdHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
    RequireEncryption: z
      .boolean()
      .meta({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
  }),
  response: UpdateVoiceConnectorResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler = defineHandler(
  {
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  },
)

export const putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler = defineHandler(
  {
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      EmergencyCallingConfiguration: z
        .object({
          DNIS: z
            .intersection(
              DNISEmergencyCallingConfigurationListSchema,
              z
                .any()
                .meta({
                  description:
                    'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
        }),
    }),
    response: PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  },
)

export const deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler =
  defineHandler({
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const getVoiceConnectorsVoiceConnectorIdOriginationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorOriginationResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdOriginationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Origination: z
      .object({
        Routes: z
          .intersection(
            OriginationRouteListSchema,
            z
              .any()
              .meta({
                description:
                  'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
              }),
          )
          .exactOptional(),
        Disabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
      }),
  }),
  response: PutVoiceConnectorOriginationResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdOriginationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorProxyResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DefaultSessionExpiryMinutes: z
      .int()
      .meta({ description: 'The default number of minutes allowed for proxy sessions.' }),
    PhoneNumberPoolCountries: z
      .array(CountrySchema)
      .min(1)
      .max(100)
      .meta({ description: 'The countries for proxy phone numbers to be selected from.' }),
    FallBackPhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({ description: 'The phone number to route calls to after a proxy session expires.' })
      .exactOptional(),
    Disabled: z
      .boolean()
      .meta({
        description:
          'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
      })
      .exactOptional(),
  }),
  response: PutVoiceConnectorProxyResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler = defineHandler({
  param: z.object({
    voiceConnectorId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorStreamingConfigurationResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    StreamingConfiguration: z
      .object({
        DataRetentionInHours: z
          .intersection(
            DataRetentionInHoursSchema,
            z
              .any()
              .meta({
                description: 'The retention period, in hours, for the Amazon Kinesis data.',
              }),
          )
          .exactOptional(),
        Disabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({ description: 'When true, media streaming to Amazon Kinesis is turned off.' }),
          )
          .exactOptional(),
        StreamingNotificationTargets: z
          .intersection(
            StreamingNotificationTargetListSchema,
            z.any().meta({ description: 'The streaming notification targets.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
      }),
  }),
  response: PutVoiceConnectorStreamingConfigurationResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getVoiceConnectorsVoiceConnectorIdTerminationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorTerminationResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdTerminationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Termination: z
      .object({
        CpsLimit: z
          .intersection(
            CpsLimitSchema,
            z
              .any()
              .meta({
                description:
                  'The limit on calls per second. Max value based on account service quota. Default value of 1.',
              }),
          )
          .exactOptional(),
        DefaultPhoneNumber: z
          .intersection(
            E164PhoneNumberSchema,
            z.any().meta({ description: 'The default caller ID phone number.' }),
          )
          .exactOptional(),
        CallingRegions: z
          .intersection(
            CallingRegionListSchema,
            z
              .any()
              .meta({
                description:
                  'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
              }),
          )
          .exactOptional(),
        CidrAllowedList: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description: 'The IP addresses allowed to make calls, in CIDR format. Required.',
              }),
          )
          .exactOptional(),
        Disabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'When termination settings are disabled, outbound calls can not be made.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
      }),
  }),
  response: PutVoiceConnectorTerminationResponseSchema,
})

export const deleteVoiceConnectorsVoiceConnectorIdTerminationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteHandler =
  defineHandler({
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('delete') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      Usernames: z
        .array(SensitiveStringSchema)
        .meta({
          description:
            'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
        }),
    }),
  })

export const postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbersHandler =
  defineHandler({
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('disassociate-phone-numbers') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      E164PhoneNumbers: z
        .array(E164PhoneNumberSchema)
        .meta({ description: 'List of phone numbers, in E.164 format.' }),
    }),
    response: DisassociatePhoneNumbersFromVoiceConnectorResponseSchema,
  })

export const getVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorLoggingConfigurationResponseSchema,
})

export const putVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LoggingConfiguration: z
      .object({
        EnableSIPLogs: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
              }),
          )
          .exactOptional(),
        EnableMediaMetricLogs: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      }),
  }),
  response: PutVoiceConnectorLoggingConfigurationResponseSchema,
})

export const getVoiceConnectorsVoiceConnectorIdTerminationHealthHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorTerminationHealthResponseSchema,
})

export const getVoiceConnectorsVoiceConnectorIdTerminationCredentialsHandler = defineHandler({
  param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVoiceConnectorTerminationCredentialsResponseSchema,
})

export const postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutHandler =
  defineHandler({
    param: z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('put') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      Credentials: z
        .array(CredentialSchema)
        .meta({ description: 'The termination SIP credentials.' })
        .exactOptional(),
    }),
  })

export const postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbersHandler =
  defineHandler({
    param: z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('associate-phone-numbers') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      E164PhoneNumbers: z
        .array(E164PhoneNumberSchema)
        .meta({ description: 'List of phone numbers, in E.164 format.' }),
      ForceAssociate: z
        .boolean()
        .meta({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        })
        .exactOptional(),
    }),
    response: AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema,
  })

export const getVoiceConnectorGroupsHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVoiceConnectorGroupsResponseSchema,
})

export const postVoiceConnectorGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
    VoiceConnectorItems: z
      .array(VoiceConnectorItemSchema)
      .meta({ description: 'The Amazon Chime Voice Connectors to route inbound calls to.' })
      .exactOptional(),
  }),
  response: CreateVoiceConnectorGroupResponseSchema,
})

export const getVoiceConnectorGroupsVoiceConnectorGroupIdHandler = defineHandler({
  param: z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVoiceConnectorGroupResponseSchema,
})

export const putVoiceConnectorGroupsVoiceConnectorGroupIdHandler = defineHandler({
  param: z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
    VoiceConnectorItems: z
      .array(VoiceConnectorItemSchema)
      .meta({ description: 'The <code>VoiceConnectorItems</code> to associate with the group.' }),
  }),
  response: UpdateVoiceConnectorGroupResponseSchema,
})

export const deleteVoiceConnectorGroupsVoiceConnectorGroupIdHandler = defineHandler({
  param: z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbersHandler =
  defineHandler({
    param: z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) }),
    query: z.object({ operation: z.literal('disassociate-phone-numbers') }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      E164PhoneNumbers: z
        .array(E164PhoneNumberSchema)
        .meta({ description: 'List of phone numbers, in E.164 format.' }),
    }),
    response: DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema,
  })

export const postMeetingsMeetingIdAttendeesOperationBatchCreateHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('batch-create') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Attendees: z
      .array(CreateAttendeeRequestItemSchema)
      .meta({ description: 'The request containing the attendees to create.' }),
  }),
  response: BatchCreateAttendeeResponseSchema,
})

export const getMeetingsMeetingIdAttendeesHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAttendeesResponseSchema,
})

export const postMeetingsMeetingIdAttendeesHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ExternalUserId: z
      .string()
      .min(2)
      .max(64)
      .meta({
        description:
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The tag key-value pairs.' })
      .exactOptional(),
  }),
  response: CreateAttendeeResponseSchema,
})

export const getMeetingsHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMeetingsResponseSchema,
})

export const postMeetingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
    ExternalMeetingId: z
      .string()
      .min(2)
      .max(64)
      .meta({ description: 'The external meeting ID.' })
      .exactOptional(),
    MeetingHostId: z.string().min(2).max(64).meta({ description: 'Reserved.' }).exactOptional(),
    MediaRegion: z
      .string()
      .meta({
        description:
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'The tag key-value pairs.' })
      .exactOptional(),
    NotificationsConfiguration: z
      .object({
        SnsTopicArn: z
          .intersection(ArnSchema, z.any().meta({ description: 'The SNS topic ARN.' }))
          .exactOptional(),
        SqsQueueArn: z
          .intersection(ArnSchema, z.any().meta({ description: 'The SQS queue ARN.' }))
          .exactOptional(),
      })
      .meta({
        description:
          ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
      })
      .exactOptional(),
  }),
  response: CreateMeetingResponseSchema,
})

export const postMeetingsMeetingIdDialOutsHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    FromPhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({
        description: 'Phone number used as the caller ID when the remote party receives a call.',
      }),
    ToPhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({ description: 'Phone number called when inviting someone to a meeting.' }),
    JoinToken: z
      .string()
      .regex(/^[a-zA-Z0-9+\/]+$/)
      .min(2)
      .max(2048)
      .meta({
        description:
          'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
      }),
  }),
  response: CreateMeetingDialOutResponseSchema,
})

export const getMeetingsMeetingIdAttendeesAttendeeIdHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAttendeeResponseSchema,
})

export const deleteMeetingsMeetingIdAttendeesAttendeeIdHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getMeetingsMeetingIdHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMeetingResponseSchema,
})

export const deleteMeetingsMeetingIdHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getMeetingsMeetingIdAttendeesAttendeeIdTagsHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAttendeeTagsResponseSchema,
})

export const getMeetingsMeetingIdTagsHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMeetingTagsResponseSchema,
})

export const postMeetingsMeetingIdTranscriptionOperationStartHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('start') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TranscriptionConfiguration: z
      .object({
        EngineTranscribeSettings: z
          .intersection(
            EngineTranscribeSettingsSchema,
            z
              .any()
              .meta({
                description:
                  'The transcription configuration settings passed to Amazon Transcribe.',
              }),
          )
          .exactOptional(),
        EngineTranscribeMedicalSettings: z
          .intersection(
            EngineTranscribeMedicalSettingsSchema,
            z
              .any()
              .meta({
                description:
                  'The transcription configuration settings passed to Amazon Transcribe Medical.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      }),
  }),
  response: StartMeetingTranscriptionResponseSchema,
})

export const postMeetingsMeetingIdTranscriptionOperationStopHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('stop') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopMeetingTranscriptionResponseSchema,
})

export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('add') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z.array(TagSchema).min(1).max(10).meta({ description: 'The tag key-value pairs.' }),
  }),
})

export const postMeetingsMeetingIdTagsOperationAddHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('add') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z.array(TagSchema).min(1).max(50).meta({ description: 'The tag key-value pairs.' }),
  }),
})

export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('delete') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TagKeys: z.array(TagKeySchema).min(1).max(10).meta({ description: 'The tag keys.' }),
  }),
})

export const postMeetingsMeetingIdTagsOperationDeleteHandler = defineHandler({
  param: z.object({
    meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ operation: z.literal('delete') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
  }),
})

export const postChannelsChannelArnMembershipsOperationBatchCreateHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({ operation: z.literal('batch-create') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    Type: z
      .enum(['DEFAULT', 'HIDDEN'])
      .meta({
        description:
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      })
      .exactOptional(),
    MemberArns: z
      .array(ChimeArnSchema)
      .min(1)
      .max(100)
      .meta({ description: 'The ARNs of the members you want to add to the channel.' }),
  }),
  response: BatchCreateChannelMembershipResponseSchema,
})

export const postChannelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    AppInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({ description: 'The ARN of the channel request.' }),
    Name: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the channel.' }),
    Mode: z
      .enum(['UNRESTRICTED', 'RESTRICTED'])
      .meta({
        description:
          'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
      })
      .exactOptional(),
    Privacy: z
      .enum(['PUBLIC', 'PRIVATE'])
      .meta({
        description:
          "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
      })
      .exactOptional(),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The metadata of the creation request. Limited to 1KB and UTF-8.' })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description: 'The client token for the request. An <code>Idempotency</code> token.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'The tags for the creation request.' })
      .exactOptional(),
  }),
  response: CreateChannelResponseSchema,
})

export const getChannelsChannelArnBansHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelBansResponseSchema,
})

export const postChannelsChannelArnBansHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    MemberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({ description: 'The ARN of the member being banned.' }),
  }),
  response: CreateChannelBanResponseSchema,
})

export const getChannelsChannelArnMembershipsHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({
    type: z.enum(['DEFAULT', 'HIDDEN']).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelMembershipsResponseSchema,
})

export const postChannelsChannelArnMembershipsHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    MemberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({ description: 'The ARN of the member you want to add to the channel.' }),
    Type: z
      .enum(['DEFAULT', 'HIDDEN'])
      .meta({
        description:
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      }),
  }),
  response: CreateChannelMembershipResponseSchema,
})

export const getChannelsChannelArnModeratorsHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelModeratorsResponseSchema,
})

export const postChannelsChannelArnModeratorsHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    ChannelModeratorArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({ description: 'The ARN of the moderator.' }),
  }),
  response: CreateChannelModeratorResponseSchema,
})

export const getChannelsChannelArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: DescribeChannelResponseSchema,
})

export const putChannelsChannelArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the channel.' }),
    Mode: z
      .enum(['UNRESTRICTED', 'RESTRICTED'])
      .meta({ description: 'The mode of the update request.' }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The metadata for the update request.' })
      .exactOptional(),
  }),
  response: UpdateChannelResponseSchema,
})

export const deleteChannelsChannelArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
})

export const getChannelsChannelArnBansMemberArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    memberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: DescribeChannelBanResponseSchema,
})

export const deleteChannelsChannelArnBansMemberArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    memberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
})

export const getChannelsChannelArnMembershipsMemberArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    memberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: DescribeChannelMembershipResponseSchema,
})

export const deleteChannelsChannelArnMembershipsMemberArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    memberArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
})

export const getChannelsChannelArnMessagesMessageIdHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    messageId: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: GetChannelMessageResponseSchema,
})

export const putChannelsChannelArnMessagesMessageIdHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    messageId: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    Content: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(4096)
      .meta({ description: 'The content of the message being updated.' })
      .exactOptional(),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The metadata of the message being updated.' })
      .exactOptional(),
  }),
  response: UpdateChannelMessageResponseSchema,
})

export const deleteChannelsChannelArnMessagesMessageIdHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    messageId: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
})

export const getChannelsChannelArnModeratorsChannelModeratorArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    channelModeratorArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: DescribeChannelModeratorResponseSchema,
})

export const deleteChannelsChannelArnModeratorsChannelModeratorArnHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    channelModeratorArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
})

export const getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArnHandler =
  defineHandler({
    param: z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
    query: z.object({
      'app-instance-user-arn': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      scope: z.literal('app-instance-user-membership'),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-chime-bearer': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .exactOptional(),
    }),
    response: DescribeChannelMembershipForAppInstanceUserResponseSchema,
  })

export const getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArnHandler =
  defineHandler({
    param: z.object({
      channelArn: z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
    }),
    query: z.object({
      'app-instance-user-arn': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      scope: z.literal('app-instance-user-moderated-channel'),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-chime-bearer': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600)
        .exactOptional(),
    }),
    response: DescribeChannelModeratedByAppInstanceUserResponseSchema,
  })

export const getChannelsChannelArnMessagesHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({
    'sort-order': z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
    'not-before': z.iso.datetime({ offset: true }).exactOptional(),
    'not-after': z.iso.datetime({ offset: true }).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelMessagesResponseSchema,
})

export const postChannelsChannelArnMessagesHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  json: z.object({
    Content: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .meta({ description: 'The content of the message.' }),
    Type: z
      .enum(['STANDARD', 'CONTROL'])
      .meta({ description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.' }),
    Persistence: z
      .enum(['PERSISTENT', 'NON_PERSISTENT'])
      .meta({
        description:
          'Boolean that controls whether the message is persisted on the back end. Required.',
      }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The optional metadata for each message.' })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({ description: 'The <code>Idempotency</code> token for each client request.' }),
  }),
  response: SendChannelMessageResponseSchema,
})

export const postChannelsChannelArnMessagesMessageIdOperationRedactHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    messageId: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(1)
      .max(128),
  }),
  query: z.object({ operation: z.literal('redact') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: RedactChannelMessageResponseSchema,
})

export const putChannelsChannelArnReadMarkerHandler = defineHandler({
  param: z.object({
    channelArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: UpdateChannelReadMarkerResponseSchema,
})

export const postPhoneNumbersOperationBatchDeleteHandler = defineHandler({
  query: z.object({ operation: z.literal('batch-delete') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PhoneNumberIds: z.array(StringSchema).min(1).meta({ description: 'List of phone number IDs.' }),
  }),
  response: BatchDeletePhoneNumberResponseSchema,
})

export const postPhoneNumbersOperationBatchUpdateHandler = defineHandler({
  query: z.object({ operation: z.literal('batch-update') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    UpdatePhoneNumberRequestItems: z
      .array(UpdatePhoneNumberRequestItemSchema)
      .meta({
        description:
          'The request containing the phone number IDs and product types or calling names to update.',
      }),
  }),
  response: BatchUpdatePhoneNumberResponseSchema,
})

export const getAppInstancesHandler = defineHandler({
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAppInstancesResponseSchema,
})

export const postAppInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the <code>AppInstance</code>.' }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({
        description:
          'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Tags assigned to the <code>AppInstance</code>.' })
      .exactOptional(),
  }),
  response: CreateAppInstanceResponseSchema,
})

export const getAppInstancesAppInstanceArnAdminsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAppInstanceAdminsResponseSchema,
})

export const postAppInstancesAppInstanceArnAdminsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AppInstanceAdminArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({
        description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
      }),
  }),
  response: CreateAppInstanceAdminResponseSchema,
})

export const getAppInstancesAppInstanceArnHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAppInstanceResponseSchema,
})

export const putAppInstancesAppInstanceArnHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
      .min(1)
      .max(256)
      .meta({ description: 'The name that you want to change.' }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The metadata that you want to change.' })
      .exactOptional(),
  }),
  response: UpdateAppInstanceResponseSchema,
})

export const deleteAppInstancesAppInstanceArnHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler = defineHandler({
  param: z.object({
    appInstanceAdminArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAppInstanceAdminResponseSchema,
})

export const deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler = defineHandler({
  param: z.object({
    appInstanceAdminArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAppInstancesAppInstanceArnStreamingConfigurationsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAppInstanceStreamingConfigurationsResponseSchema,
})

export const putAppInstancesAppInstanceArnStreamingConfigurationsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AppInstanceStreamingConfigurations: z
      .array(AppInstanceStreamingConfigurationSchema)
      .min(1)
      .max(2)
      .meta({ description: 'The streaming configurations set for an <code>AppInstance</code>.' }),
  }),
  response: PutAppInstanceStreamingConfigurationsResponseSchema,
})

export const deleteAppInstancesAppInstanceArnStreamingConfigurationsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAppInstancesAppInstanceArnRetentionSettingsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAppInstanceRetentionSettingsResponseSchema,
})

export const putAppInstancesAppInstanceArnRetentionSettingsHandler = defineHandler({
  param: z.object({
    appInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AppInstanceRetentionSettings: z
      .object({
        ChannelRetentionSettings: z
          .intersection(
            ChannelRetentionSettingsSchema,
            z
              .any()
              .meta({
                description: 'The length of time in days to retain the messages in a channel.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'The details of the data-retention settings for an <code>AppInstance</code>.',
      }),
  }),
  response: PutAppInstanceRetentionSettingsResponseSchema,
})

export const postAppInstanceUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AppInstanceArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .meta({ description: 'The ARN of the <code>AppInstance</code> request.' }),
    AppInstanceUserId: z
      .string()
      .regex(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
      .min(1)
      .max(64)
      .meta({ description: 'The user ID of the <code>AppInstance</code>.' }),
    Name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(100)
      .meta({ description: "The user's name." }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: "The request's metadata. Limited to a 1KB string in UTF-8." })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Tags assigned to the <code>AppInstanceUser</code>.' })
      .exactOptional(),
  }),
  response: CreateAppInstanceUserResponseSchema,
})

export const getAppInstanceUsersAppInstanceUserArnHandler = defineHandler({
  param: z.object({
    appInstanceUserArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAppInstanceUserResponseSchema,
})

export const putAppInstanceUsersAppInstanceUserArnHandler = defineHandler({
  param: z.object({
    appInstanceUserArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(100)
      .meta({ description: 'The name of the <code>AppInstanceUser</code>.' }),
    Metadata: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(1024)
      .meta({ description: 'The metadata of the <code>AppInstanceUser</code>.' })
      .exactOptional(),
  }),
  response: UpdateAppInstanceUserResponseSchema,
})

export const deleteAppInstanceUsersAppInstanceUserArnHandler = defineHandler({
  param: z.object({
    appInstanceUserArn: z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getMediaCapturePipelinesHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMediaCapturePipelinesResponseSchema,
})

export const postMediaCapturePipelinesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SourceType: z
      .literal('ChimeSdkMeeting')
      .meta({
        description:
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
      }),
    SourceArn: z
      .string()
      .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
      .min(1)
      .max(1024)
      .meta({ description: 'ARN of the source from which the media artifacts are captured.' }),
    SinkType: z
      .literal('S3Bucket')
      .meta({
        description:
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
      }),
    SinkArn: z
      .string()
      .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
      .min(1)
      .max(1024)
      .meta({ description: 'The ARN of the sink type.' }),
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description:
          'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
      })
      .exactOptional(),
    ChimeSdkMeetingConfiguration: z
      .object({
        SourceConfiguration: z
          .intersection(
            SourceConfigurationSchema,
            z
              .any()
              .meta({
                description: 'The source configuration for a specified media capture pipeline.',
              }),
          )
          .exactOptional(),
        ArtifactsConfiguration: z
          .intersection(
            ArtifactsConfigurationSchema,
            z
              .any()
              .meta({
                description: 'The configuration for the artifacts in an Amazon Chime SDK meeting.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
      })
      .exactOptional(),
  }),
  response: CreateMediaCapturePipelineResponseSchema,
})

export const getMediaCapturePipelinesMediaPipelineIdHandler = defineHandler({
  param: z.object({
    mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMediaCapturePipelineResponseSchema,
})

export const deleteMediaCapturePipelinesMediaPipelineIdHandler = defineHandler({
  param: z.object({
    mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postMeetingsOperationCreateAttendeesHandler = defineHandler({
  query: z.object({ operation: z.literal('create-attendees') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientRequestToken: z
      .string()
      .regex(/[-_a-zA-Z0-9]*/)
      .min(2)
      .max(64)
      .meta({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
    ExternalMeetingId: z
      .string()
      .min(2)
      .max(64)
      .meta({ description: 'The external meeting ID.' })
      .exactOptional(),
    MeetingHostId: z.string().min(2).max(64).meta({ description: 'Reserved.' }).exactOptional(),
    MediaRegion: z
      .string()
      .meta({
        description:
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'The tag key-value pairs.' })
      .exactOptional(),
    NotificationsConfiguration: z
      .object({
        SnsTopicArn: z
          .intersection(ArnSchema, z.any().meta({ description: 'The SNS topic ARN.' }))
          .exactOptional(),
        SqsQueueArn: z
          .intersection(ArnSchema, z.any().meta({ description: 'The SQS queue ARN.' }))
          .exactOptional(),
      })
      .meta({
        description:
          ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
      })
      .exactOptional(),
    Attendees: z
      .array(CreateAttendeeRequestItemSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The request containing the attendees to create.' })
      .exactOptional(),
  }),
  response: CreateMeetingWithAttendeesResponseSchema,
})

export const getPhoneNumberOrdersHandler = defineHandler({
  query: z.object({
    'next-token': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPhoneNumberOrdersResponseSchema,
})

export const postPhoneNumberOrdersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ProductType: z
      .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
      .meta({ description: 'The phone number product type.' }),
    E164PhoneNumbers: z
      .array(E164PhoneNumberSchema)
      .meta({ description: 'List of phone numbers, in E.164 format.' }),
  }),
  response: CreatePhoneNumberOrderResponseSchema,
})

export const getPhoneNumberOrdersPhoneNumberOrderIdHandler = defineHandler({
  param: z.object({
    phoneNumberOrderId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPhoneNumberOrderResponseSchema,
})

export const getSipMediaApplicationsHandler = defineHandler({
  query: z.object({
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().max(65535).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSipMediaApplicationsResponseSchema,
})

export const postSipMediaApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AwsRegion: z
      .string()
      .meta({ description: 'The AWS Region assigned to the SIP media application.' }),
    Name: z.string().min(1).max(256).meta({ description: 'The SIP media application name.' }),
    Endpoints: z
      .array(SipMediaApplicationEndpointSchema)
      .length(1)
      .meta({
        description:
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
      }),
  }),
  response: CreateSipMediaApplicationResponseSchema,
})

export const postSipMediaApplicationsSipMediaApplicationIdCallsHandler = defineHandler({
  param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    FromPhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({
        description:
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
      }),
    ToPhoneNumber: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/)
      .meta({ description: 'The phone number that the service should call.' }),
    SipHeaders: z
      .record(z.string(), SensitiveStringSchema)
      .meta({ description: 'The SIP headers added to an outbound call leg.' })
      .exactOptional(),
  }),
  response: CreateSipMediaApplicationCallResponseSchema,
})

export const getSipMediaApplicationsSipMediaApplicationIdHandler = defineHandler({
  param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSipMediaApplicationResponseSchema,
})

export const putSipMediaApplicationsSipMediaApplicationIdHandler = defineHandler({
  param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The new name for the specified SIP media application.' })
      .exactOptional(),
    Endpoints: z
      .array(SipMediaApplicationEndpointSchema)
      .length(1)
      .meta({ description: 'The new set of endpoints for the specified SIP media application.' })
      .exactOptional(),
  }),
  response: UpdateSipMediaApplicationResponseSchema,
})

export const deleteSipMediaApplicationsSipMediaApplicationIdHandler = defineHandler({
  param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler =
  defineHandler({
    param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetSipMediaApplicationLoggingConfigurationResponseSchema,
  })

export const putSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler =
  defineHandler({
    param: z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      SipMediaApplicationLoggingConfiguration: z
        .object({
          EnableSipMediaApplicationMessageLogs: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description: 'Enables application message logs for the SIP media application.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Logging configuration of the SIP media application.' })
        .exactOptional(),
    }),
    response: PutSipMediaApplicationLoggingConfigurationResponseSchema,
  })

export const postSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdHandler = defineHandler(
  {
    param: z.object({
      sipMediaApplicationId: z.string().regex(/.*\S.*/),
      transactionId: z.string().regex(/.*\S.*/),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      Arguments: z
        .record(z.string(), SensitiveStringSchema)
        .meta({
          description:
            'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        }),
    }),
    response: UpdateSipMediaApplicationCallResponseSchema,
  },
)

export const getSipRulesHandler = defineHandler({
  query: z.object({
    'sip-media-application': z
      .string()
      .regex(/.*\S.*/)
      .exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().max(65535).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSipRulesResponseSchema,
})

export const postSipRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z.string().min(1).max(256).meta({ description: 'The name of the SIP rule.' }),
    TriggerType: z
      .enum(['ToPhoneNumber', 'RequestUriHostname'])
      .meta({
        description:
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      }),
    TriggerValue: z
      .string()
      .regex(/.*\S.*/)
      .meta({
        description:
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
      }),
    Disabled: z
      .boolean()
      .meta({
        description:
          'Enables or disables a rule. You must disable rules before you can delete them.',
      })
      .exactOptional(),
    TargetApplications: z
      .array(SipRuleTargetApplicationSchema)
      .min(1)
      .max(25)
      .meta({
        description:
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
      }),
  }),
  response: CreateSipRuleResponseSchema,
})

export const getSipRulesSipRuleIdHandler = defineHandler({
  param: z.object({ sipRuleId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSipRuleResponseSchema,
})

export const putSipRulesSipRuleIdHandler = defineHandler({
  param: z.object({ sipRuleId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The new name for the specified SIP rule.' }),
    Disabled: z
      .boolean()
      .meta({ description: 'The new value specified to indicate whether the rule is disabled.' })
      .exactOptional(),
    TargetApplications: z
      .array(SipRuleTargetApplicationSchema)
      .min(1)
      .max(25)
      .meta({ description: 'The new value of the list of target applications.' })
      .exactOptional(),
  }),
  response: UpdateSipRuleResponseSchema,
})

export const deleteSipRulesSipRuleIdHandler = defineHandler({
  param: z.object({ sipRuleId: z.string().regex(/.*\S.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phoneNumberId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPhoneNumberResponseSchema,
})

export const postPhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phoneNumberId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ProductType: z
      .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
      .meta({ description: 'The product type.' })
      .exactOptional(),
    CallingName: z
      .string()
      .regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)
      .meta({ description: 'The outbound calling name associated with the phone number.' })
      .exactOptional(),
  }),
  response: UpdatePhoneNumberResponseSchema,
})

export const deletePhoneNumbersPhoneNumberIdHandler = defineHandler({
  param: z.object({ phoneNumberId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getPhoneNumbersHandler = defineHandler({
  query: z.object({
    status: z
      .enum([
        'AcquireInProgress',
        'AcquireFailed',
        'Unassigned',
        'Assigned',
        'ReleaseInProgress',
        'DeleteInProgress',
        'ReleaseFailed',
        'DeleteFailed',
      ])
      .exactOptional(),
    'product-type': z
      .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
      .exactOptional(),
    'filter-name': z
      .enum(['AccountId', 'UserId', 'VoiceConnectorId', 'VoiceConnectorGroupId', 'SipRuleId'])
      .exactOptional(),
    'filter-value': z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPhoneNumbersResponseSchema,
})

export const postPhoneNumbersPhoneNumberIdOperationRestoreHandler = defineHandler({
  param: z.object({ phoneNumberId: z.string().regex(/.*\S.*/) }),
  query: z.object({ operation: z.literal('restore') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RestorePhoneNumberResponseSchema,
})

export const getSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetGlobalSettingsResponseSchema,
})

export const putSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    BusinessCalling: z
      .object({
        CdrBucket: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The Amazon S3 bucket designated for call detail record storage.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
      })
      .exactOptional(),
    VoiceConnector: z
      .object({
        CdrBucket: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description: 'The Amazon S3 bucket designated for call detail record storage.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
      })
      .exactOptional(),
  }),
})

export const getSettingsPhoneNumberHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPhoneNumberSettingsResponseSchema,
})

export const putSettingsPhoneNumberHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CallingName: z
      .string()
      .regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)
      .meta({ description: 'The default outbound calling name for the account.' }),
  }),
})

export const getEndpointsMessagingSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMessagingSessionEndpointResponseSchema,
})

export const getAppInstanceUsersAppInstanceArnHandler = defineHandler({
  query: z.object({
    'app-instance-arn': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAppInstanceUsersResponseSchema,
})

export const getChannelsScopeAppInstanceUserMembershipsHandler = defineHandler({
  query: z.object({
    'app-instance-user-arn': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    scope: z.literal('app-instance-user-memberships'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelMembershipsForAppInstanceUserResponseSchema,
})

export const getChannelsAppInstanceArnHandler = defineHandler({
  query: z.object({
    'app-instance-arn': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600),
    privacy: z.enum(['PUBLIC', 'PRIVATE']).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const getChannelsScopeAppInstanceUserModeratedChannelsHandler = defineHandler({
  query: z.object({
    'app-instance-user-arn': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    scope: z.literal('app-instance-user-moderated-channels'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-chime-bearer': z
      .string()
      .regex(
        /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
      )
      .min(5)
      .max(1600)
      .exactOptional(),
  }),
  response: ListChannelsModeratedByAppInstanceUserResponseSchema,
})

export const getPhoneNumberCountriesProductTypeHandler = defineHandler({
  query: z.object({
    'product-type': z.enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSupportedPhoneNumberCountriesResponseSchema,
})

export const getTagsArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
      .min(1)
      .max(1024),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const getSearchTypePhoneNumbersHandler = defineHandler({
  query: z.object({
    'area-code': z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .exactOptional(),
    state: z.string().exactOptional(),
    'toll-free-prefix': z
      .string()
      .regex(/^8(00|33|44|55|66|77|88)$/)
      .length(3)
      .exactOptional(),
    'phone-number-type': z.enum(['Local', 'TollFree']).exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
    'next-token': z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
    type: z.literal('phone-numbers'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: SearchAvailablePhoneNumbersResponseSchema,
})

export const postTagsOperationTagResourceHandler = defineHandler({
  query: z.object({ operation: z.literal('tag-resource') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceARN: z
      .string()
      .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
      .min(1)
      .max(1024)
      .meta({ description: 'The resource ARN.' }),
    Tags: z.array(TagSchema).min(1).max(50).meta({ description: 'The tag key-value pairs.' }),
  }),
})

export const postTagsOperationUntagResourceHandler = defineHandler({
  query: z.object({ operation: z.literal('untag-resource') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceARN: z
      .string()
      .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
      .min(1)
      .max(1024)
      .meta({ description: 'The resource ARN.' }),
    TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
  }),
})

export const postEmergencyCallingAddressHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AwsAccountId: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The AWS account ID.' }),
    StreetNumber: z
      .string()
      .regex(/.*\S.*/)
      .meta({
        description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
      }),
    StreetInfo: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
    City: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The address city, such as <code>Portland</code>.' }),
    State: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The address state, such as <code>ME</code>.' }),
    Country: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The address country, such as <code>US</code>. ' }),
    PostalCode: z
      .string()
      .regex(/.*\S.*/)
      .meta({ description: 'The address postal code, such as <code>04352</code>.' }),
  }),
  response: ValidateE911AddressResponseSchema,
})
