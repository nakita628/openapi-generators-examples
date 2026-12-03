import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociatePhoneNumberWithUserResponseSchema = Type.Object(
  {},
  { ref: 'AssociatePhoneNumberWithUserResponse' },
)

export type AssociatePhoneNumberWithUserResponse = Static<
  typeof AssociatePhoneNumberWithUserResponseSchema
>

export const UnauthorizedClientExceptionSchema = Type.Any({ ref: 'UnauthorizedClientException' })

export type UnauthorizedClientException = Static<typeof UnauthorizedClientExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottledClientExceptionSchema = Type.Any({ ref: 'ThrottledClientException' })

export type ThrottledClientException = Static<typeof ThrottledClientExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ServiceFailureExceptionSchema = Type.Any({ ref: 'ServiceFailureException' })

export type ServiceFailureException = Static<typeof ServiceFailureExceptionSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '.*\\S.*' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('BadRequest'),
    Type.Literal('Conflict'),
    Type.Literal('Forbidden'),
    Type.Literal('NotFound'),
    Type.Literal('PreconditionFailed'),
    Type.Literal('ResourceLimitExceeded'),
    Type.Literal('ServiceFailure'),
    Type.Literal('AccessDenied'),
    Type.Literal('ServiceUnavailable'),
    Type.Literal('Throttled'),
    Type.Literal('Throttling'),
    Type.Literal('Unauthorized'),
    Type.Literal('Unprocessable'),
    Type.Literal('VoiceConnectorGroupAssociationsExist'),
    Type.Literal('PhoneNumberAssociationsExist'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const PhoneNumberErrorSchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The phone number ID for which the action failed.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'PhoneNumberError',
    description:
      'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
  },
)

export type PhoneNumberError = Static<typeof PhoneNumberErrorSchema>

export const PhoneNumberErrorListSchema = Type.Array(PhoneNumberErrorSchema, {
  ref: 'PhoneNumberErrorList',
})

export type PhoneNumberErrorList = Static<typeof PhoneNumberErrorListSchema>

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'AssociatePhoneNumbersWithVoiceConnectorResponse' },
)

export type AssociatePhoneNumbersWithVoiceConnectorResponse = Static<
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema
>

export const E164PhoneNumberSchema = Type.String({
  ref: 'E164PhoneNumber',
  pattern: '^\\+?[1-9]\\d{1,14}$',
})

export type E164PhoneNumber = Static<typeof E164PhoneNumberSchema>

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupResponse' },
)

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponse = Static<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema
>

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = Type.Object(
  {},
  { ref: 'AssociateSigninDelegateGroupsWithAccountResponse' },
)

export type AssociateSigninDelegateGroupsWithAccountResponse = Static<
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema
>

export const SigninDelegateGroupSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The group name.' })]),
    ),
  },
  {
    ref: 'SigninDelegateGroup',
    description:
      'An Active Directory (AD) group whose members are granted permission to act as delegates.',
  },
)

export type SigninDelegateGroup = Static<typeof SigninDelegateGroupSchema>

export const ExternalUserIdTypeSchema = Type.String({
  ref: 'ExternalUserIdType',
  minLength: 2,
  maxLength: 64,
})

export type ExternalUserIdType = Static<typeof ExternalUserIdTypeSchema>

export const GuidStringSchema = Type.String({
  ref: 'GuidString',
  pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
})

export type GuidString = Static<typeof GuidStringSchema>

export const JoinTokenStringSchema = Type.String({
  ref: 'JoinTokenString',
  pattern: '^[a-zA-Z0-9+/]+$',
  minLength: 2,
  maxLength: 2048,
})

export type JoinTokenString = Static<typeof JoinTokenStringSchema>

export const AttendeeSchema = Type.Object(
  {
    ExternalUserId: Type.Optional(
      Type.Intersect([
        ExternalUserIdTypeSchema,
        Type.Any({
          description:
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        }),
      ]),
    ),
    AttendeeId: Type.Optional(
      Type.Intersect([
        GuidStringSchema,
        Type.Any({ description: 'The Amazon Chime SDK attendee ID.' }),
      ]),
    ),
    JoinToken: Type.Optional(
      Type.Intersect([
        JoinTokenStringSchema,
        Type.Any({ description: 'The join token used by the Amazon Chime SDK attendee.' }),
      ]),
    ),
  },
  {
    ref: 'Attendee',
    description:
      '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
  },
)

export type Attendee = Static<typeof AttendeeSchema>

export const AttendeeListSchema = Type.Array(AttendeeSchema, { ref: 'AttendeeList' })

export type AttendeeList = Static<typeof AttendeeListSchema>

export const CreateAttendeeErrorSchema = Type.Object(
  {
    ExternalUserId: Type.Optional(
      Type.Intersect([
        ExternalUserIdTypeSchema,
        Type.Any({
          description:
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'CreateAttendeeError',
    description:
      'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
  },
)

export type CreateAttendeeError = Static<typeof CreateAttendeeErrorSchema>

export const BatchCreateAttendeeErrorListSchema = Type.Array(CreateAttendeeErrorSchema, {
  ref: 'BatchCreateAttendeeErrorList',
})

export type BatchCreateAttendeeErrorList = Static<typeof BatchCreateAttendeeErrorListSchema>

export const BatchCreateAttendeeResponseSchema = Type.Object(
  {
    Attendees: Type.Optional(
      Type.Intersect([
        AttendeeListSchema,
        Type.Any({
          description: 'The attendee information, including attendees IDs and join tokens.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchCreateAttendeeErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateAttendeeResponse' },
)

export type BatchCreateAttendeeResponse = Static<typeof BatchCreateAttendeeResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  { ref: 'Tag', description: 'Describes a tag applied to a resource.' },
)

export type Tag = Static<typeof TagSchema>

export const AttendeeTagListSchema = Type.Array(TagSchema, {
  ref: 'AttendeeTagList',
  minItems: 1,
  maxItems: 10,
})

export type AttendeeTagList = Static<typeof AttendeeTagListSchema>

export const CreateAttendeeRequestItemSchema = Type.Object(
  {
    ExternalUserId: Type.Intersect([
      ExternalUserIdTypeSchema,
      Type.Any({
        description:
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        AttendeeTagListSchema,
        Type.Any({ description: 'The tag key-value pairs.' }),
      ]),
    ),
  },
  {
    ref: 'CreateAttendeeRequestItem',
    description:
      'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
  },
)

export type CreateAttendeeRequestItem = Static<typeof CreateAttendeeRequestItemSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const ChimeArnSchema = Type.String({
  ref: 'ChimeArn',
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 5,
  maxLength: 1600,
})

export type ChimeArn = Static<typeof ChimeArnSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 256,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const IdentitySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN in an Identity.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name in an Identity.' })]),
    ),
  },
  { ref: 'Identity', description: 'The details of a user.' },
)

export type Identity = Static<typeof IdentitySchema>

export const ChannelMembershipTypeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('HIDDEN')],
  { ref: 'ChannelMembershipType' },
)

export type ChannelMembershipType = Static<typeof ChannelMembershipTypeSchema>

export const MembersSchema = Type.Array(IdentitySchema, { ref: 'Members' })

export type Members = Static<typeof MembersSchema>

export const BatchChannelMembershipsSchema = Type.Object(
  {
    InvitedBy: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The identifier of the member who invited another member.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ChannelMembershipTypeSchema,
        Type.Any({ description: 'The membership types set for the channel users.' }),
      ]),
    ),
    Members: Type.Optional(
      Type.Intersect([
        MembersSchema,
        Type.Any({ description: 'The users successfully added to the request.' }),
      ]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: "The ARN of the channel to which you're adding users." }),
      ]),
    ),
  },
  {
    ref: 'BatchChannelMemberships',
    description:
      'The membership information, including member ARNs, the channel ARN, and membership types.',
  },
)

export type BatchChannelMemberships = Static<typeof BatchChannelMembershipsSchema>

export const BatchCreateChannelMembershipErrorSchema = Type.Object(
  {
    MemberArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: "The ARN of the member that the service couldn't add." }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'BatchCreateChannelMembershipError',
    description: 'A list of failed member ARNs, error codes, and error messages.',
  },
)

export type BatchCreateChannelMembershipError = Static<
  typeof BatchCreateChannelMembershipErrorSchema
>

export const BatchCreateChannelMembershipErrorsSchema = Type.Array(
  BatchCreateChannelMembershipErrorSchema,
  { ref: 'BatchCreateChannelMembershipErrors' },
)

export type BatchCreateChannelMembershipErrors = Static<
  typeof BatchCreateChannelMembershipErrorsSchema
>

export const BatchCreateChannelMembershipResponseSchema = Type.Object(
  {
    BatchChannelMemberships: Type.Optional(
      Type.Intersect([
        BatchChannelMembershipsSchema,
        Type.Any({ description: 'The list of channel memberships in the response.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchCreateChannelMembershipErrorsSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the memberships in the request, a list of the memberships is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateChannelMembershipResponse' },
)

export type BatchCreateChannelMembershipResponse = Static<
  typeof BatchCreateChannelMembershipResponseSchema
>

export const MemberErrorSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The member ID.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'MemberError',
    description: 'The list of errors returned when a member action results in an error.',
  },
)

export type MemberError = Static<typeof MemberErrorSchema>

export const MemberErrorListSchema = Type.Array(MemberErrorSchema, { ref: 'MemberErrorList' })

export type MemberErrorList = Static<typeof MemberErrorListSchema>

export const BatchCreateRoomMembershipResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        MemberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateRoomMembershipResponse' },
)

export type BatchCreateRoomMembershipResponse = Static<
  typeof BatchCreateRoomMembershipResponseSchema
>

export const RoomMembershipRoleSchema = Type.Union(
  [Type.Literal('Administrator'), Type.Literal('Member')],
  { ref: 'RoomMembershipRole' },
)

export type RoomMembershipRole = Static<typeof RoomMembershipRoleSchema>

export const MembershipItemSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The member ID.' })]),
    ),
    Role: Type.Optional(
      Type.Intersect([RoomMembershipRoleSchema, Type.Any({ description: 'The member role.' })]),
    ),
  },
  { ref: 'MembershipItem', description: 'Membership details, such as member ID and member role.' },
)

export type MembershipItem = Static<typeof MembershipItemSchema>

export const BatchDeletePhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeletePhoneNumberResponse' },
)

export type BatchDeletePhoneNumberResponse = Static<typeof BatchDeletePhoneNumberResponseSchema>

export const UserErrorSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The user ID for which the action failed.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'UserError',
    description:
      'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
  },
)

export type UserError = Static<typeof UserErrorSchema>

export const UserErrorListSchema = Type.Array(UserErrorSchema, { ref: 'UserErrorList' })

export type UserErrorList = Static<typeof UserErrorListSchema>

export const BatchSuspendUserResponseSchema = Type.Object(
  {
    UserErrors: Type.Optional(
      Type.Intersect([
        UserErrorListSchema,
        Type.Any({
          description:
            'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchSuspendUserResponse' },
)

export type BatchSuspendUserResponse = Static<typeof BatchSuspendUserResponseSchema>

export const BatchUnsuspendUserResponseSchema = Type.Object(
  {
    UserErrors: Type.Optional(
      Type.Intersect([
        UserErrorListSchema,
        Type.Any({
          description:
            'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchUnsuspendUserResponse' },
)

export type BatchUnsuspendUserResponse = Static<typeof BatchUnsuspendUserResponseSchema>

export const BatchUpdatePhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdatePhoneNumberResponse' },
)

export type BatchUpdatePhoneNumberResponse = Static<typeof BatchUpdatePhoneNumberResponseSchema>

export const PhoneNumberProductTypeSchema = Type.Union(
  [
    Type.Literal('BusinessCalling'),
    Type.Literal('VoiceConnector'),
    Type.Literal('SipMediaApplicationDialIn'),
  ],
  { ref: 'PhoneNumberProductType' },
)

export type PhoneNumberProductType = Static<typeof PhoneNumberProductTypeSchema>

export const CallingNameSchema = Type.String({
  ref: 'CallingName',
  pattern: '^$|^[a-zA-Z0-9 ]{2,15}$',
})

export type CallingName = Static<typeof CallingNameSchema>

export const UpdatePhoneNumberRequestItemSchema = Type.Object(
  {
    PhoneNumberId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The phone number ID to update.' }),
    ]),
    ProductType: Type.Optional(
      Type.Intersect([
        PhoneNumberProductTypeSchema,
        Type.Any({ description: 'The product type to update.' }),
      ]),
    ),
    CallingName: Type.Optional(
      Type.Intersect([
        CallingNameSchema,
        Type.Any({ description: 'The outbound calling name to update.' }),
      ]),
    ),
  },
  {
    ref: 'UpdatePhoneNumberRequestItem',
    description:
      'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
  },
)

export type UpdatePhoneNumberRequestItem = Static<typeof UpdatePhoneNumberRequestItemSchema>

export const BatchUpdateUserResponseSchema = Type.Object(
  {
    UserErrors: Type.Optional(
      Type.Intersect([
        UserErrorListSchema,
        Type.Any({
          description:
            'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdateUserResponse' },
)

export type BatchUpdateUserResponse = Static<typeof BatchUpdateUserResponseSchema>

export const LicenseSchema = Type.Union(
  [Type.Literal('Basic'), Type.Literal('Plus'), Type.Literal('Pro'), Type.Literal('ProTrial')],
  { ref: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const UserTypeSchema = Type.Union(
  [Type.Literal('PrivateUser'), Type.Literal('SharedDevice')],
  { ref: 'UserType' },
)

export type UserType = Static<typeof UserTypeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const AlexaForBusinessMetadataSchema = Type.Object(
  {
    IsAlexaForBusinessEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Starts or stops Alexa for Business.' }),
      ]),
    ),
    AlexaForBusinessRoomArn: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The ARN of the room resource.' }),
      ]),
    ),
  },
  {
    ref: 'AlexaForBusinessMetadata',
    description:
      'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
  },
)

export type AlexaForBusinessMetadata = Static<typeof AlexaForBusinessMetadataSchema>

export const UpdateUserRequestItemSchema = Type.Object(
  {
    UserId: Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The user ID.' })]),
    LicenseType: Type.Optional(
      Type.Intersect([LicenseSchema, Type.Any({ description: 'The user license type.' })]),
    ),
    UserType: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The user type.' })]),
    ),
    AlexaForBusinessMetadata: Type.Optional(
      Type.Intersect([
        AlexaForBusinessMetadataSchema,
        Type.Any({ description: 'The Alexa for Business metadata.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateUserRequestItem',
    description:
      'The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.',
  },
)

export type UpdateUserRequestItem = Static<typeof UpdateUserRequestItemSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('Team'),
    Type.Literal('EnterpriseDirectory'),
    Type.Literal('EnterpriseLWA'),
    Type.Literal('EnterpriseOIDC'),
  ],
  { ref: 'AccountType' },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const Iso8601TimestampSchema = Type.String({ ref: 'Iso8601Timestamp', format: 'date-time' })

export type Iso8601Timestamp = Static<typeof Iso8601TimestampSchema>

export const LicenseListSchema = Type.Array(LicenseSchema, { ref: 'LicenseList' })

export type LicenseList = Static<typeof LicenseListSchema>

export const AccountStatusSchema = Type.Union([Type.Literal('Suspended'), Type.Literal('Active')], {
  ref: 'AccountStatus',
})

export type AccountStatus = Static<typeof AccountStatusSchema>

export const SigninDelegateGroupListSchema = Type.Array(SigninDelegateGroupSchema, {
  ref: 'SigninDelegateGroupList',
})

export type SigninDelegateGroupList = Static<typeof SigninDelegateGroupListSchema>

export const AccountSchema = Type.Object(
  {
    AwsAccountId: Type.Intersect([StringSchema, Type.Any({ description: 'The AWS account ID.' })]),
    AccountId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Chime account ID.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Chime account name.' }),
    ]),
    AccountType: Type.Optional(
      Type.Intersect([
        AccountTypeSchema,
        Type.Any({
          description:
            'The Amazon Chime account type. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The Amazon Chime account creation timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
    DefaultLicense: Type.Optional(
      Type.Intersect([
        LicenseSchema,
        Type.Any({ description: 'The default license for the Amazon Chime account.' }),
      ]),
    ),
    SupportedLicenses: Type.Optional(
      Type.Intersect([
        LicenseListSchema,
        Type.Any({ description: 'Supported licenses for the Amazon Chime account.' }),
      ]),
    ),
    AccountStatus: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({ description: 'The status of the account.' }),
      ]),
    ),
    SigninDelegateGroups: Type.Optional(
      Type.Intersect([
        SigninDelegateGroupListSchema,
        Type.Any({ description: 'The sign-in delegate groups associated with the account.' }),
      ]),
    ),
  },
  {
    ref: 'Account',
    description:
      'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
  },
)

export type Account = Static<typeof AccountSchema>

export const CreateAccountResponseSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({ description: 'The Amazon Chime account details.' }),
      ]),
    ),
  },
  { ref: 'CreateAccountResponse' },
)

export type CreateAccountResponse = Static<typeof CreateAccountResponseSchema>

export const CreateAppInstanceResponseSchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({
          description: 'The Amazon Resource Number (ARN) of the <code>AppInstance</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAppInstanceResponse' },
)

export type CreateAppInstanceResponse = Static<typeof CreateAppInstanceResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CreateAppInstanceAdminResponseSchema = Type.Object(
  {
    AppInstanceAdmin: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description: 'The name and ARN of the admin for the <code>AppInstance</code>.',
        }),
      ]),
    ),
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the of the admin for the <code>AppInstance</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateAppInstanceAdminResponse' },
)

export type CreateAppInstanceAdminResponse = Static<typeof CreateAppInstanceAdminResponseSchema>

export const CreateAppInstanceUserResponseSchema = Type.Object(
  {
    AppInstanceUserArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: "The user's ARN." })]),
    ),
  },
  { ref: 'CreateAppInstanceUserResponse' },
)

export type CreateAppInstanceUserResponse = Static<typeof CreateAppInstanceUserResponseSchema>

export const CreateAttendeeResponseSchema = Type.Object(
  {
    Attendee: Type.Optional(
      Type.Intersect([
        AttendeeSchema,
        Type.Any({
          description: 'The attendee information, including attendee ID and join token.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAttendeeResponse' },
)

export type CreateAttendeeResponse = Static<typeof CreateAttendeeResponseSchema>

export const BotTypeSchema = Type.Literal('ChatBot', { ref: 'BotType' })

export type BotType = Static<typeof BotTypeSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const BotSchema = Type.Object(
  {
    BotId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The bot ID.' })])),
    UserId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID for the bot user.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The bot display name.' })]),
    ),
    BotType: Type.Optional(
      Type.Intersect([BotTypeSchema, Type.Any({ description: 'The bot type.' })]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'When true, the bot is stopped from running in your account.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The bot creation timestamp, in ISO 8601 format.' }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The updated bot timestamp, in ISO 8601 format.' }),
      ]),
    ),
    BotEmail: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The bot email address.' })]),
    ),
    SecurityToken: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The security token used to authenticate Amazon Chime with the outgoing event endpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'Bot',
    description:
      'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
  },
)

export type Bot = Static<typeof BotSchema>

export const CreateBotResponseSchema = Type.Object(
  {
    Bot: Type.Optional(Type.Intersect([BotSchema, Type.Any({ description: 'The bot details.' })])),
  },
  { ref: 'CreateBotResponse' },
)

export type CreateBotResponse = Static<typeof CreateBotResponseSchema>

export const CreateChannelResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
  },
  { ref: 'CreateChannelResponse' },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const CreateChannelBanResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the response to the ban request.' }),
      ]),
    ),
    Member: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
        }),
      ]),
    ),
  },
  { ref: 'CreateChannelBanResponse' },
)

export type CreateChannelBanResponse = Static<typeof CreateChannelBanResponseSchema>

export const CreateChannelMembershipResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    Member: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The ARN and metadata of the member being added.' }),
      ]),
    ),
  },
  { ref: 'CreateChannelMembershipResponse' },
)

export type CreateChannelMembershipResponse = Static<typeof CreateChannelMembershipResponseSchema>

export const CreateChannelModeratorResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    ChannelModerator: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The ARNs of the channel and the moderator.' }),
      ]),
    ),
  },
  { ref: 'CreateChannelModeratorResponse' },
)

export type CreateChannelModeratorResponse = Static<typeof CreateChannelModeratorResponseSchema>

export const MediaPipelineSourceTypeSchema = Type.Literal('ChimeSdkMeeting', {
  ref: 'MediaPipelineSourceType',
})

export type MediaPipelineSourceType = Static<typeof MediaPipelineSourceTypeSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 1024,
})

export type Arn = Static<typeof ArnSchema>

export const MediaPipelineStatusSchema = Type.Union(
  [
    Type.Literal('Initializing'),
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Stopping'),
    Type.Literal('Stopped'),
  ],
  { ref: 'MediaPipelineStatus' },
)

export type MediaPipelineStatus = Static<typeof MediaPipelineStatusSchema>

export const MediaPipelineSinkTypeSchema = Type.Literal('S3Bucket', {
  ref: 'MediaPipelineSinkType',
})

export type MediaPipelineSinkType = Static<typeof MediaPipelineSinkTypeSchema>

export const AttendeeIdListSchema = Type.Array(GuidStringSchema, {
  ref: 'AttendeeIdList',
  minItems: 1,
})

export type AttendeeIdList = Static<typeof AttendeeIdListSchema>

export const ExternalUserIdListSchema = Type.Array(ExternalUserIdTypeSchema, {
  ref: 'ExternalUserIdList',
  minItems: 1,
})

export type ExternalUserIdList = Static<typeof ExternalUserIdListSchema>

export const SelectedVideoStreamsSchema = Type.Object(
  {
    AttendeeIds: Type.Optional(
      Type.Intersect([
        AttendeeIdListSchema,
        Type.Any({
          description: 'The attendee IDs of the streams selected for a media capture pipeline. ',
        }),
      ]),
    ),
    ExternalUserIds: Type.Optional(
      Type.Intersect([
        ExternalUserIdListSchema,
        Type.Any({
          description:
            'The external user IDs of the streams selected for a media capture pipeline.',
        }),
      ]),
    ),
  },
  {
    ref: 'SelectedVideoStreams',
    description:
      "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
  },
)

export type SelectedVideoStreams = Static<typeof SelectedVideoStreamsSchema>

export const SourceConfigurationSchema = Type.Object(
  {
    SelectedVideoStreams: Type.Optional(
      Type.Intersect([
        SelectedVideoStreamsSchema,
        Type.Any({
          description:
            "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
        }),
      ]),
    ),
  },
  {
    ref: 'SourceConfiguration',
    description: 'Source configuration for a specified media capture pipeline.',
  },
)

export type SourceConfiguration = Static<typeof SourceConfigurationSchema>

export const AudioMuxTypeSchema = Type.Union(
  [Type.Literal('AudioOnly'), Type.Literal('AudioWithActiveSpeakerVideo')],
  { ref: 'AudioMuxType' },
)

export type AudioMuxType = Static<typeof AudioMuxTypeSchema>

export const AudioArtifactsConfigurationSchema = Type.Object(
  {
    MuxType: Type.Intersect([
      AudioMuxTypeSchema,
      Type.Any({ description: 'The MUX type of the audio artifact configuration object.' }),
    ]),
  },
  { ref: 'AudioArtifactsConfiguration', description: 'The audio artifact configuration object.' },
)

export type AudioArtifactsConfiguration = Static<typeof AudioArtifactsConfigurationSchema>

export const ArtifactsStateSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ArtifactsState' },
)

export type ArtifactsState = Static<typeof ArtifactsStateSchema>

export const VideoMuxTypeSchema = Type.Literal('VideoOnly', { ref: 'VideoMuxType' })

export type VideoMuxType = Static<typeof VideoMuxTypeSchema>

export const VideoArtifactsConfigurationSchema = Type.Object(
  {
    State: Type.Intersect([
      ArtifactsStateSchema,
      Type.Any({ description: 'Indicates whether the video artifact is enabled or disabled.' }),
    ]),
    MuxType: Type.Optional(
      Type.Intersect([
        VideoMuxTypeSchema,
        Type.Any({ description: 'The MUX type of the video artifact configuration object.' }),
      ]),
    ),
  },
  { ref: 'VideoArtifactsConfiguration', description: 'The video artifact configuration object.' },
)

export type VideoArtifactsConfiguration = Static<typeof VideoArtifactsConfigurationSchema>

export const ContentMuxTypeSchema = Type.Literal('ContentOnly', { ref: 'ContentMuxType' })

export type ContentMuxType = Static<typeof ContentMuxTypeSchema>

export const ContentArtifactsConfigurationSchema = Type.Object(
  {
    State: Type.Intersect([
      ArtifactsStateSchema,
      Type.Any({ description: 'Indicates whether the content artifact is enabled or disabled.' }),
    ]),
    MuxType: Type.Optional(
      Type.Intersect([
        ContentMuxTypeSchema,
        Type.Any({ description: 'The MUX type of the artifact configuration.' }),
      ]),
    ),
  },
  { ref: 'ContentArtifactsConfiguration', description: 'The content artifact object.' },
)

export type ContentArtifactsConfiguration = Static<typeof ContentArtifactsConfigurationSchema>

export const ArtifactsConfigurationSchema = Type.Object(
  {
    Audio: Type.Intersect([
      AudioArtifactsConfigurationSchema,
      Type.Any({ description: 'The configuration for the audio artifacts.' }),
    ]),
    Video: Type.Intersect([
      VideoArtifactsConfigurationSchema,
      Type.Any({ description: 'The configuration for the video artifacts.' }),
    ]),
    Content: Type.Intersect([
      ContentArtifactsConfigurationSchema,
      Type.Any({ description: 'The configuration for the content artifacts.' }),
    ]),
  },
  { ref: 'ArtifactsConfiguration', description: 'The configuration for the artifacts.' },
)

export type ArtifactsConfiguration = Static<typeof ArtifactsConfigurationSchema>

export const ChimeSdkMeetingConfigurationSchema = Type.Object(
  {
    SourceConfiguration: Type.Optional(
      Type.Intersect([
        SourceConfigurationSchema,
        Type.Any({
          description: 'The source configuration for a specified media capture pipeline.',
        }),
      ]),
    ),
    ArtifactsConfiguration: Type.Optional(
      Type.Intersect([
        ArtifactsConfigurationSchema,
        Type.Any({
          description: 'The configuration for the artifacts in an Amazon Chime SDK meeting.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChimeSdkMeetingConfiguration',
    description:
      'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
  },
)

export type ChimeSdkMeetingConfiguration = Static<typeof ChimeSdkMeetingConfigurationSchema>

export const MediaCapturePipelineSchema = Type.Object(
  {
    MediaPipelineId: Type.Optional(
      Type.Intersect([
        GuidStringSchema,
        Type.Any({ description: 'The ID of a media capture pipeline.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        MediaPipelineSourceTypeSchema,
        Type.Any({
          description:
            'Source type from which media artifacts are saved. You must use <code>ChimeMeeting</code>.',
        }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'ARN of the source from which the media artifacts will be saved.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MediaPipelineStatusSchema,
        Type.Any({ description: 'The status of the media capture pipeline.' }),
      ]),
    ),
    SinkType: Type.Optional(
      Type.Intersect([
        MediaPipelineSinkTypeSchema,
        Type.Any({
          description:
            'Destination type to which the media artifacts are saved. You must use an S3 Bucket.',
        }),
      ]),
    ),
    SinkArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'ARN of the destination to which the media artifacts are saved.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The time at which the capture pipeline was created, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The time at which the capture pipeline was updated, in ISO 8601 format.',
        }),
      ]),
    ),
    ChimeSdkMeetingConfiguration: Type.Optional(
      Type.Intersect([
        ChimeSdkMeetingConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MediaCapturePipeline',
    description:
      'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
  },
)

export type MediaCapturePipeline = Static<typeof MediaCapturePipelineSchema>

export const CreateMediaCapturePipelineResponseSchema = Type.Object(
  {
    MediaCapturePipeline: Type.Optional(
      Type.Intersect([
        MediaCapturePipelineSchema,
        Type.Any({
          description:
            'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMediaCapturePipelineResponse' },
)

export type CreateMediaCapturePipelineResponse = Static<
  typeof CreateMediaCapturePipelineResponseSchema
>

export const ExternalMeetingIdTypeSchema = Type.String({
  ref: 'ExternalMeetingIdType',
  minLength: 2,
  maxLength: 64,
})

export type ExternalMeetingIdType = Static<typeof ExternalMeetingIdTypeSchema>

export const UriTypeSchema = Type.String({ ref: 'UriType', maxLength: 4096 })

export type UriType = Static<typeof UriTypeSchema>

export const MediaPlacementSchema = Type.Object(
  {
    AudioHostUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The audio host URL.' })]),
    ),
    AudioFallbackUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The audio fallback URL.' })]),
    ),
    ScreenDataUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The screen data URL.' })]),
    ),
    ScreenSharingUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The screen sharing URL.' })]),
    ),
    ScreenViewingUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The screen viewing URL.' })]),
    ),
    SignalingUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The signaling URL.' })]),
    ),
    TurnControlUrl: Type.Optional(
      Type.Intersect([UriTypeSchema, Type.Any({ description: 'The turn control URL.' })]),
    ),
    EventIngestionUrl: Type.Optional(
      Type.Intersect([
        UriTypeSchema,
        Type.Any({
          description: 'The event ingestion URL to which you send client meeting events.',
        }),
      ]),
    ),
  },
  {
    ref: 'MediaPlacement',
    description:
      'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
  },
)

export type MediaPlacement = Static<typeof MediaPlacementSchema>

export const MeetingSchema = Type.Object(
  {
    MeetingId: Type.Optional(
      Type.Intersect([
        GuidStringSchema,
        Type.Any({ description: 'The Amazon Chime SDK meeting ID.' }),
      ]),
    ),
    ExternalMeetingId: Type.Optional(
      Type.Intersect([
        ExternalMeetingIdTypeSchema,
        Type.Any({ description: 'The external meeting ID.' }),
      ]),
    ),
    MediaPlacement: Type.Optional(
      Type.Intersect([
        MediaPlacementSchema,
        Type.Any({ description: 'The media placement for the meeting.' }),
      ]),
    ),
    MediaRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Region in which you create the meeting. Available values: <code>af-south-1</code>, <code>ap-northeast-1</code>, <code>ap-northeast-2</code>, <code>ap-south-1</code>, <code>ap-southeast-1</code>, <code>ap-southeast-2</code>, <code>ca-central-1</code>, <code>eu-central-1</code>, <code>eu-north-1</code>, <code>eu-south-1</code>, <code>eu-west-1</code>, <code>eu-west-2</code>, <code>eu-west-3</code>, <code>sa-east-1</code>, <code>us-east-1</code>, <code>us-east-2</code>, <code>us-west-1</code>, <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Meeting', description: 'A meeting created using the Amazon Chime SDK.' },
)

export type Meeting = Static<typeof MeetingSchema>

export const CreateMeetingResponseSchema = Type.Object(
  {
    Meeting: Type.Optional(
      Type.Intersect([
        MeetingSchema,
        Type.Any({
          description:
            ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
        }),
      ]),
    ),
  },
  { ref: 'CreateMeetingResponse' },
)

export type CreateMeetingResponse = Static<typeof CreateMeetingResponseSchema>

export const CreateMeetingDialOutResponseSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        GuidStringSchema,
        Type.Any({ description: 'Unique ID that tracks API calls.' }),
      ]),
    ),
  },
  { ref: 'CreateMeetingDialOutResponse' },
)

export type CreateMeetingDialOutResponse = Static<typeof CreateMeetingDialOutResponseSchema>

export const CreateMeetingWithAttendeesResponseSchema = Type.Object(
  {
    Meeting: Type.Optional(
      Type.Intersect([
        MeetingSchema,
        Type.Any({ description: 'A meeting created using the Amazon Chime SDK.' }),
      ]),
    ),
    Attendees: Type.Optional(
      Type.Intersect([
        AttendeeListSchema,
        Type.Any({
          description: 'The attendee information, including attendees IDs and join tokens.',
        }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchCreateAttendeeErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMeetingWithAttendeesResponse' },
)

export type CreateMeetingWithAttendeesResponse = Static<
  typeof CreateMeetingWithAttendeesResponseSchema
>

export const PhoneNumberOrderStatusSchema = Type.Union(
  [
    Type.Literal('Processing'),
    Type.Literal('Successful'),
    Type.Literal('Failed'),
    Type.Literal('Partial'),
  ],
  { ref: 'PhoneNumberOrderStatus' },
)

export type PhoneNumberOrderStatus = Static<typeof PhoneNumberOrderStatusSchema>

export const OrderedPhoneNumberStatusSchema = Type.Union(
  [Type.Literal('Processing'), Type.Literal('Acquired'), Type.Literal('Failed')],
  { ref: 'OrderedPhoneNumberStatus' },
)

export type OrderedPhoneNumberStatus = Static<typeof OrderedPhoneNumberStatusSchema>

export const OrderedPhoneNumberSchema = Type.Object(
  {
    E164PhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({ description: 'The phone number, in E.164 format.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrderedPhoneNumberStatusSchema,
        Type.Any({ description: 'The phone number status.' }),
      ]),
    ),
  },
  { ref: 'OrderedPhoneNumber', description: 'A phone number for which an order has been placed.' },
)

export type OrderedPhoneNumber = Static<typeof OrderedPhoneNumberSchema>

export const OrderedPhoneNumberListSchema = Type.Array(OrderedPhoneNumberSchema, {
  ref: 'OrderedPhoneNumberList',
})

export type OrderedPhoneNumberList = Static<typeof OrderedPhoneNumberListSchema>

export const PhoneNumberOrderSchema = Type.Object(
  {
    PhoneNumberOrderId: Type.Optional(
      Type.Intersect([GuidStringSchema, Type.Any({ description: 'The phone number order ID.' })]),
    ),
    ProductType: Type.Optional(
      Type.Intersect([
        PhoneNumberProductTypeSchema,
        Type.Any({ description: 'The phone number order product type.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PhoneNumberOrderStatusSchema,
        Type.Any({ description: 'The status of the phone number order.' }),
      ]),
    ),
    OrderedPhoneNumbers: Type.Optional(
      Type.Intersect([
        OrderedPhoneNumberListSchema,
        Type.Any({
          description:
            'The ordered phone number details, such as the phone number in E.164 format and the phone number status.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The phone number order creation time stamp, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The updated phone number order time stamp, in ISO 8601 format.' }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumberOrder',
    description: 'The details of a phone number order created for Amazon Chime.',
  },
)

export type PhoneNumberOrder = Static<typeof PhoneNumberOrderSchema>

export const CreatePhoneNumberOrderResponseSchema = Type.Object(
  {
    PhoneNumberOrder: Type.Optional(
      Type.Intersect([
        PhoneNumberOrderSchema,
        Type.Any({ description: 'The phone number order details.' }),
      ]),
    ),
  },
  { ref: 'CreatePhoneNumberOrderResponse' },
)

export type CreatePhoneNumberOrderResponse = Static<typeof CreatePhoneNumberOrderResponseSchema>

export const NonEmptyString128Schema = Type.String({
  ref: 'NonEmptyString128',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
})

export type NonEmptyString128 = Static<typeof NonEmptyString128Schema>

export const String128Schema = Type.String({ ref: 'String128', maxLength: 128 })

export type String128 = Static<typeof String128Schema>

export const ProxySessionStatusSchema = Type.Union(
  [Type.Literal('Open'), Type.Literal('InProgress'), Type.Literal('Closed')],
  { ref: 'ProxySessionStatus' },
)

export type ProxySessionStatus = Static<typeof ProxySessionStatusSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 1 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const CapabilitySchema = Type.Union([Type.Literal('Voice'), Type.Literal('SMS')], {
  ref: 'Capability',
})

export type Capability = Static<typeof CapabilitySchema>

export const CapabilityListSchema = Type.Array(CapabilitySchema, { ref: 'CapabilityList' })

export type CapabilityList = Static<typeof CapabilityListSchema>

export const ParticipantSchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({ description: "The participant's phone number." }),
      ]),
    ),
    ProxyPhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({ description: "The participant's proxy phone number." }),
      ]),
    ),
  },
  {
    ref: 'Participant',
    description:
      'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
  },
)

export type Participant = Static<typeof ParticipantSchema>

export const ParticipantsSchema = Type.Array(ParticipantSchema, { ref: 'Participants' })

export type Participants = Static<typeof ParticipantsSchema>

export const NumberSelectionBehaviorSchema = Type.Union(
  [Type.Literal('PreferSticky'), Type.Literal('AvoidSticky')],
  { ref: 'NumberSelectionBehavior' },
)

export type NumberSelectionBehavior = Static<typeof NumberSelectionBehaviorSchema>

export const GeoMatchLevelSchema = Type.Union([Type.Literal('Country'), Type.Literal('AreaCode')], {
  ref: 'GeoMatchLevel',
})

export type GeoMatchLevel = Static<typeof GeoMatchLevelSchema>

export const CountrySchema = Type.String({ ref: 'Country', pattern: '^$|^[A-Z]{2,2}$' })

export type Country = Static<typeof CountrySchema>

export const AreaCodeSchema = Type.String({ ref: 'AreaCode', pattern: '^$|^[0-9]{3,3}$' })

export type AreaCode = Static<typeof AreaCodeSchema>

export const GeoMatchParamsSchema = Type.Object(
  {
    Country: Type.Intersect([CountrySchema, Type.Any({ description: 'The country.' })]),
    AreaCode: Type.Intersect([AreaCodeSchema, Type.Any({ description: 'The area code.' })]),
  },
  {
    ref: 'GeoMatchParams',
    description: 'The country and area code for a proxy phone number in a proxy phone session.',
  },
)

export type GeoMatchParams = Static<typeof GeoMatchParamsSchema>

export const ProxySessionSchema = Type.Object(
  {
    VoiceConnectorId: Type.Optional(
      Type.Intersect([
        NonEmptyString128Schema,
        Type.Any({ description: 'The Amazon Chime voice connector ID.' }),
      ]),
    ),
    ProxySessionId: Type.Optional(
      Type.Intersect([NonEmptyString128Schema, Type.Any({ description: 'The proxy session ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        String128Schema,
        Type.Any({ description: 'The name of the proxy session.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProxySessionStatusSchema,
        Type.Any({ description: 'The status of the proxy session.' }),
      ]),
    ),
    ExpiryMinutes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The number of minutes allowed for the proxy session.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilityListSchema,
        Type.Any({ description: 'The proxy session capabilities.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The created time stamp, in ISO 8601 format.' }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The updated time stamp, in ISO 8601 format.' }),
      ]),
    ),
    EndedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The ended time stamp, in ISO 8601 format.' }),
      ]),
    ),
    Participants: Type.Optional(
      Type.Intersect([
        ParticipantsSchema,
        Type.Any({ description: 'The proxy session participants.' }),
      ]),
    ),
    NumberSelectionBehavior: Type.Optional(
      Type.Intersect([
        NumberSelectionBehaviorSchema,
        Type.Any({
          description:
            'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        }),
      ]),
    ),
    GeoMatchLevel: Type.Optional(
      Type.Intersect([
        GeoMatchLevelSchema,
        Type.Any({
          description:
            'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        }),
      ]),
    ),
    GeoMatchParams: Type.Optional(
      Type.Intersect([
        GeoMatchParamsSchema,
        Type.Any({ description: 'The country and area code for the proxy phone number.' }),
      ]),
    ),
  },
  { ref: 'ProxySession', description: 'The proxy session for an Amazon Chime Voice Connector.' },
)

export type ProxySession = Static<typeof ProxySessionSchema>

export const CreateProxySessionResponseSchema = Type.Object(
  {
    ProxySession: Type.Optional(
      Type.Intersect([ProxySessionSchema, Type.Any({ description: 'The proxy session details.' })]),
    ),
  },
  { ref: 'CreateProxySessionResponse' },
)

export type CreateProxySessionResponse = Static<typeof CreateProxySessionResponseSchema>

export const RoomSchema = Type.Object(
  {
    RoomId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The room ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The room name.' })]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Chime account ID.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the room creator.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The room creation timestamp, in ISO 8601 format.' }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The room update timestamp, in ISO 8601 format.' }),
      ]),
    ),
  },
  { ref: 'Room', description: 'The Amazon Chime chat room details.' },
)

export type Room = Static<typeof RoomSchema>

export const CreateRoomResponseSchema = Type.Object(
  {
    Room: Type.Optional(
      Type.Intersect([RoomSchema, Type.Any({ description: 'The room details.' })]),
    ),
  },
  { ref: 'CreateRoomResponse' },
)

export type CreateRoomResponse = Static<typeof CreateRoomResponseSchema>

export const MemberTypeSchema = Type.Union(
  [Type.Literal('User'), Type.Literal('Bot'), Type.Literal('Webhook')],
  { ref: 'MemberType' },
)

export type MemberType = Static<typeof MemberTypeSchema>

export const MemberSchema = Type.Object(
  {
    MemberId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The member ID (user ID or bot ID).' }),
      ]),
    ),
    MemberType: Type.Optional(
      Type.Intersect([MemberTypeSchema, Type.Any({ description: 'The member type.' })]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The member email address.' }),
      ]),
    ),
    FullName: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The member name.' })]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Chime account ID.' }),
      ]),
    ),
  },
  {
    ref: 'Member',
    description: 'The member details, such as email address, name, member ID, and member type.',
  },
)

export type Member = Static<typeof MemberSchema>

export const RoomMembershipSchema = Type.Object(
  {
    RoomId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The room ID.' })]),
    ),
    Member: Type.Optional(
      Type.Intersect([
        MemberSchema,
        Type.Any({
          description:
            'The member details, such as email address, name, member ID, and member type.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([RoomMembershipRoleSchema, Type.Any({ description: 'The membership role.' })]),
    ),
    InvitedBy: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The identifier of the user that invited the room member.' }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The room membership update timestamp, in ISO 8601 format.' }),
      ]),
    ),
  },
  { ref: 'RoomMembership', description: 'The room membership details.' },
)

export type RoomMembership = Static<typeof RoomMembershipSchema>

export const CreateRoomMembershipResponseSchema = Type.Object(
  {
    RoomMembership: Type.Optional(
      Type.Intersect([
        RoomMembershipSchema,
        Type.Any({ description: 'The room membership details.' }),
      ]),
    ),
  },
  { ref: 'CreateRoomMembershipResponse' },
)

export type CreateRoomMembershipResponse = Static<typeof CreateRoomMembershipResponseSchema>

export const SipMediaApplicationNameSchema = Type.String({
  ref: 'SipMediaApplicationName',
  minLength: 1,
  maxLength: 256,
})

export type SipMediaApplicationName = Static<typeof SipMediaApplicationNameSchema>

export const FunctionArnSchema = Type.String({
  ref: 'FunctionArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  maxLength: 10000,
})

export type FunctionArn = Static<typeof FunctionArnSchema>

export const SipMediaApplicationEndpointSchema = Type.Object(
  {
    LambdaArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({
          description:
            'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
        }),
      ]),
    ),
  },
  {
    ref: 'SipMediaApplicationEndpoint',
    description: 'The endpoint assigned to the SIP media application.',
  },
)

export type SipMediaApplicationEndpoint = Static<typeof SipMediaApplicationEndpointSchema>

export const SipMediaApplicationEndpointListSchema = Type.Array(SipMediaApplicationEndpointSchema, {
  ref: 'SipMediaApplicationEndpointList',
  minItems: 1,
  maxItems: 1,
})

export type SipMediaApplicationEndpointList = Static<typeof SipMediaApplicationEndpointListSchema>

export const SipMediaApplicationSchema = Type.Object(
  {
    SipMediaApplicationId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The SIP media application ID.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The AWS Region in which the SIP media application is created.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SipMediaApplicationNameSchema,
        Type.Any({ description: 'The name of the SIP media application.' }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        SipMediaApplicationEndpointListSchema,
        Type.Any({
          description:
            'List of endpoints for SIP media application. Currently, only one endpoint per SIP media application is permitted.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The SIP media application creation timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The SIP media application updated timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'SipMediaApplication',
    description:
      'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
  },
)

export type SipMediaApplication = Static<typeof SipMediaApplicationSchema>

export const CreateSipMediaApplicationResponseSchema = Type.Object(
  {
    SipMediaApplication: Type.Optional(
      Type.Intersect([
        SipMediaApplicationSchema,
        Type.Any({ description: 'The SIP media application details.' }),
      ]),
    ),
  },
  { ref: 'CreateSipMediaApplicationResponse' },
)

export type CreateSipMediaApplicationResponse = Static<
  typeof CreateSipMediaApplicationResponseSchema
>

export const SipMediaApplicationCallSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        GuidStringSchema,
        Type.Any({ description: 'The transaction ID of a call.' }),
      ]),
    ),
  },
  {
    ref: 'SipMediaApplicationCall',
    description: 'A <code>Call</code> instance for a SIP media application.',
  },
)

export type SipMediaApplicationCall = Static<typeof SipMediaApplicationCallSchema>

export const CreateSipMediaApplicationCallResponseSchema = Type.Object(
  {
    SipMediaApplicationCall: Type.Optional(
      Type.Intersect([
        SipMediaApplicationCallSchema,
        Type.Any({ description: 'The actual call.' }),
      ]),
    ),
  },
  { ref: 'CreateSipMediaApplicationCallResponse' },
)

export type CreateSipMediaApplicationCallResponse = Static<
  typeof CreateSipMediaApplicationCallResponseSchema
>

export const SipRuleNameSchema = Type.String({ ref: 'SipRuleName', minLength: 1, maxLength: 256 })

export type SipRuleName = Static<typeof SipRuleNameSchema>

export const SipRuleTriggerTypeSchema = Type.Union(
  [Type.Literal('ToPhoneNumber'), Type.Literal('RequestUriHostname')],
  { ref: 'SipRuleTriggerType' },
)

export type SipRuleTriggerType = Static<typeof SipRuleTriggerTypeSchema>

export const SipApplicationPrioritySchema = Type.Integer({
  ref: 'SipApplicationPriority',
  minimum: 1,
})

export type SipApplicationPriority = Static<typeof SipApplicationPrioritySchema>

export const SipRuleTargetApplicationSchema = Type.Object(
  {
    SipMediaApplicationId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The SIP media application ID.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        SipApplicationPrioritySchema,
        Type.Any({ description: 'Priority of the SIP media application in the target list.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The AWS Region of the target application.' }),
      ]),
    ),
  },
  {
    ref: 'SipRuleTargetApplication',
    description:
      'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
  },
)

export type SipRuleTargetApplication = Static<typeof SipRuleTargetApplicationSchema>

export const SipRuleTargetApplicationListSchema = Type.Array(SipRuleTargetApplicationSchema, {
  ref: 'SipRuleTargetApplicationList',
  minItems: 1,
  maxItems: 25,
})

export type SipRuleTargetApplicationList = Static<typeof SipRuleTargetApplicationListSchema>

export const SipRuleSchema = Type.Object(
  {
    SipRuleId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The SIP rule ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SipRuleNameSchema, Type.Any({ description: 'The name of the SIP rule.' })]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the SIP rule is enabled or disabled. You must disable a rule before you can delete it.',
        }),
      ]),
    ),
    TriggerType: Type.Optional(
      Type.Intersect([
        SipRuleTriggerTypeSchema,
        Type.Any({
          description:
            'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
        }),
      ]),
    ),
    TriggerValue: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, then the value can be the outbound host name of the Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, then the value can be a customer-owned phone number in E164 format. <code>SipRule</code> is triggered when a SIP rule requests host name or <code>ToPhoneNumber</code> matches in the incoming SIP request.',
        }),
      ]),
    ),
    TargetApplications: Type.Optional(
      Type.Intersect([
        SipRuleTargetApplicationListSchema,
        Type.Any({
          description:
            'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The time at which the SIP rule was created, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The time at which the SIP rule was last updated, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'SipRule',
    description:
      'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
  },
)

export type SipRule = Static<typeof SipRuleSchema>

export const CreateSipRuleResponseSchema = Type.Object(
  {
    SipRule: Type.Optional(
      Type.Intersect([
        SipRuleSchema,
        Type.Any({
          description:
            'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSipRuleResponse' },
)

export type CreateSipRuleResponse = Static<typeof CreateSipRuleResponseSchema>

export const EmailAddressSchema = Type.String({ ref: 'EmailAddress', pattern: '.+@.+\\..+' })

export type EmailAddress = Static<typeof EmailAddressSchema>

export const RegistrationStatusSchema = Type.Union(
  [Type.Literal('Unregistered'), Type.Literal('Registered'), Type.Literal('Suspended')],
  { ref: 'RegistrationStatus' },
)

export type RegistrationStatus = Static<typeof RegistrationStatusSchema>

export const InviteStatusSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Accepted'), Type.Literal('Failed')],
  { ref: 'InviteStatus' },
)

export type InviteStatus = Static<typeof InviteStatusSchema>

export const UserSchema = Type.Object(
  {
    UserId: Type.Intersect([StringSchema, Type.Any({ description: 'The user ID.' })]),
    AccountId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Amazon Chime account ID.' })]),
    ),
    PrimaryEmail: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: 'The primary email address of the user.' }),
      ]),
    ),
    PrimaryProvisionedNumber: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The primary phone number associated with the user.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The display name of the user.' }),
      ]),
    ),
    LicenseType: Type.Optional(
      Type.Intersect([LicenseSchema, Type.Any({ description: 'The license type for the user.' })]),
    ),
    UserType: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The user type.' })]),
    ),
    UserRegistrationStatus: Type.Optional(
      Type.Intersect([
        RegistrationStatusSchema,
        Type.Any({ description: 'The user registration status.' }),
      ]),
    ),
    UserInvitationStatus: Type.Optional(
      Type.Intersect([InviteStatusSchema, Type.Any({ description: 'The user invite status.' })]),
    ),
    RegisteredOn: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'Date and time when the user is registered, in ISO 8601 format.' }),
      ]),
    ),
    InvitedOn: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description:
            'Date and time when the user is invited to the Amazon Chime account, in ISO 8601 format.',
        }),
      ]),
    ),
    AlexaForBusinessMetadata: Type.Optional(
      Type.Intersect([
        AlexaForBusinessMetadataSchema,
        Type.Any({ description: 'The Alexa for Business metadata.' }),
      ]),
    ),
    PersonalPIN: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's personal meeting PIN." })]),
    ),
  },
  { ref: 'User', description: 'The user on the Amazon Chime account.' },
)

export type User = Static<typeof UserSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'The user on the Amazon Chime account.' }),
      ]),
    ),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const VoiceConnectorAwsRegionSchema = Type.Union(
  [Type.Literal('us-east-1'), Type.Literal('us-west-2')],
  { ref: 'VoiceConnectorAwsRegion' },
)

export type VoiceConnectorAwsRegion = Static<typeof VoiceConnectorAwsRegionSchema>

export const VoiceConnectorNameSchema = Type.String({
  ref: 'VoiceConnectorName',
  minLength: 1,
  maxLength: 256,
})

export type VoiceConnectorName = Static<typeof VoiceConnectorNameSchema>

export const VoiceConnectorSchema = Type.Object(
  {
    VoiceConnectorId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector ID.' }),
      ]),
    ),
    AwsRegion: Type.Optional(
      Type.Intersect([
        VoiceConnectorAwsRegionSchema,
        Type.Any({
          description:
            ' The AWS Region in which the Amazon Chime Voice Connector is created. Default: <code>us-east-1</code>. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        VoiceConnectorNameSchema,
        Type.Any({ description: 'The name of the Amazon Chime Voice Connector.' }),
      ]),
    ),
    OutboundHostName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The outbound host name for the Amazon Chime Voice Connector.' }),
      ]),
    ),
    RequireEncryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Designates whether encryption is required for the Amazon Chime Voice Connector.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The Amazon Chime Voice Connector creation timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The updated Amazon Chime Voice Connector timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
    VoiceConnectorArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ARN of the specified Amazon Chime Voice Connector.' }),
      ]),
    ),
  },
  {
    ref: 'VoiceConnector',
    description:
      'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
  },
)

export type VoiceConnector = Static<typeof VoiceConnectorSchema>

export const CreateVoiceConnectorResponseSchema = Type.Object(
  {
    VoiceConnector: Type.Optional(
      Type.Intersect([
        VoiceConnectorSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector details.' }),
      ]),
    ),
  },
  { ref: 'CreateVoiceConnectorResponse' },
)

export type CreateVoiceConnectorResponse = Static<typeof CreateVoiceConnectorResponseSchema>

export const VoiceConnectorGroupNameSchema = Type.String({
  ref: 'VoiceConnectorGroupName',
  minLength: 1,
  maxLength: 256,
})

export type VoiceConnectorGroupName = Static<typeof VoiceConnectorGroupNameSchema>

export const VoiceConnectorItemPrioritySchema = Type.Integer({
  ref: 'VoiceConnectorItemPriority',
  minimum: 1,
  maximum: 99,
})

export type VoiceConnectorItemPriority = Static<typeof VoiceConnectorItemPrioritySchema>

export const VoiceConnectorItemSchema = Type.Object(
  {
    VoiceConnectorId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The Amazon Chime Voice Connector ID.' }),
    ]),
    Priority: Type.Intersect([
      VoiceConnectorItemPrioritySchema,
      Type.Any({
        description:
          'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
      }),
    ]),
  },
  {
    ref: 'VoiceConnectorItem',
    description:
      'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
  },
)

export type VoiceConnectorItem = Static<typeof VoiceConnectorItemSchema>

export const VoiceConnectorItemListSchema = Type.Array(VoiceConnectorItemSchema, {
  ref: 'VoiceConnectorItemList',
})

export type VoiceConnectorItemList = Static<typeof VoiceConnectorItemListSchema>

export const VoiceConnectorGroupSchema = Type.Object(
  {
    VoiceConnectorGroupId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector group ID.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        VoiceConnectorGroupNameSchema,
        Type.Any({ description: 'The name of the Amazon Chime Voice Connector group.' }),
      ]),
    ),
    VoiceConnectorItems: Type.Optional(
      Type.Intersect([
        VoiceConnectorItemListSchema,
        Type.Any({
          description: 'The Amazon Chime Voice Connectors to which to route inbound calls.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description:
            'The Amazon Chime Voice Connector group creation time stamp, in ISO 8601 format.',
        }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description:
            'The updated Amazon Chime Voice Connector group time stamp, in ISO 8601 format.',
        }),
      ]),
    ),
    VoiceConnectorGroupArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ARN of the specified Amazon Chime Voice Connector group.' }),
      ]),
    ),
  },
  {
    ref: 'VoiceConnectorGroup',
    description:
      'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
  },
)

export type VoiceConnectorGroup = Static<typeof VoiceConnectorGroupSchema>

export const CreateVoiceConnectorGroupResponseSchema = Type.Object(
  {
    VoiceConnectorGroup: Type.Optional(
      Type.Intersect([
        VoiceConnectorGroupSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector group details.' }),
      ]),
    ),
  },
  { ref: 'CreateVoiceConnectorGroupResponse' },
)

export type CreateVoiceConnectorGroupResponse = Static<
  typeof CreateVoiceConnectorGroupResponseSchema
>

export const DeleteAccountResponseSchema = Type.Object({}, { ref: 'DeleteAccountResponse' })

export type DeleteAccountResponse = Static<typeof DeleteAccountResponseSchema>

export const UnprocessableEntityExceptionSchema = Type.Any({ ref: 'UnprocessableEntityException' })

export type UnprocessableEntityException = Static<typeof UnprocessableEntityExceptionSchema>

export const NonEmptyResourceNameSchema = Type.String({
  ref: 'NonEmptyResourceName',
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 256,
})

export type NonEmptyResourceName = Static<typeof NonEmptyResourceNameSchema>

export const MetadataSchema = Type.String({
  ref: 'Metadata',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type Metadata = Static<typeof MetadataSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AppInstanceSchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the messaging instance.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyResourceNameSchema,
        Type.Any({ description: 'The name of an <code>AppInstance</code>.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of an <code>AppInstance</code>.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which an <code>AppInstance</code> was created. In epoch milliseconds.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time an <code>AppInstance</code> was last updated. In epoch milliseconds.',
        }),
      ]),
    ),
  },
  {
    ref: 'AppInstance',
    description:
      'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
  },
)

export type AppInstance = Static<typeof AppInstanceSchema>

export const DescribeAppInstanceResponseSchema = Type.Object(
  {
    AppInstance: Type.Optional(
      Type.Intersect([
        AppInstanceSchema,
        Type.Any({
          description:
            'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAppInstanceResponse' },
)

export type DescribeAppInstanceResponse = Static<typeof DescribeAppInstanceResponseSchema>

export const AppInstanceAdminSchema = Type.Object(
  {
    Admin: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The <code>AppInstanceAdmin</code> data.' }),
      ]),
    ),
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({
          description:
            'The ARN of the <code>AppInstance</code> for which the user is an administrator.',
        }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which an administrator was created.' }),
      ]),
    ),
  },
  { ref: 'AppInstanceAdmin', description: 'The details of an <code>AppInstanceAdmin</code>.' },
)

export type AppInstanceAdmin = Static<typeof AppInstanceAdminSchema>

export const DescribeAppInstanceAdminResponseSchema = Type.Object(
  {
    AppInstanceAdmin: Type.Optional(
      Type.Intersect([
        AppInstanceAdminSchema,
        Type.Any({
          description:
            'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAppInstanceAdminResponse' },
)

export type DescribeAppInstanceAdminResponse = Static<typeof DescribeAppInstanceAdminResponseSchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 100,
})

export type UserName = Static<typeof UserNameSchema>

export const AppInstanceUserSchema = Type.Object(
  {
    AppInstanceUserArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({ description: 'The name of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the <code>AppInstanceUser</code> was created.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the <code>AppInstanceUser</code> was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'AppInstanceUser', description: 'The details of an <code>AppInstanceUser</code>.' },
)

export type AppInstanceUser = Static<typeof AppInstanceUserSchema>

export const DescribeAppInstanceUserResponseSchema = Type.Object(
  {
    AppInstanceUser: Type.Optional(
      Type.Intersect([
        AppInstanceUserSchema,
        Type.Any({ description: 'The name of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
  },
  { ref: 'DescribeAppInstanceUserResponse' },
)

export type DescribeAppInstanceUserResponse = Static<typeof DescribeAppInstanceUserResponseSchema>

export const ChannelModeSchema = Type.Union(
  [Type.Literal('UNRESTRICTED'), Type.Literal('RESTRICTED')],
  { ref: 'ChannelMode' },
)

export type ChannelMode = Static<typeof ChannelModeSchema>

export const ChannelPrivacySchema = Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')], {
  ref: 'ChannelPrivacy',
})

export type ChannelPrivacy = Static<typeof ChannelPrivacySchema>

export const ChannelSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyResourceNameSchema,
        Type.Any({ description: 'The name of the channel.' }),
      ]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    Mode: Type.Optional(
      Type.Intersect([ChannelModeSchema, Type.Any({ description: 'The mode of the channel.' })]),
    ),
    Privacy: Type.Optional(
      Type.Intersect([
        ChannelPrivacySchema,
        Type.Any({ description: "The channel's privacy setting." }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([MetadataSchema, Type.Any({ description: "The channel's metadata." })]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The <code>AppInstanceUser</code> who created the channel.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the <code>AppInstanceUser</code> created the channel.',
        }),
      ]),
    ),
    LastMessageTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which a member sent the last message in the channel.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a channel was last updated.' }),
      ]),
    ),
  },
  { ref: 'Channel', description: 'The details of a channel.' },
)

export type Channel = Static<typeof ChannelSchema>

export const DescribeChannelResponseSchema = Type.Object(
  {
    Channel: Type.Optional(
      Type.Intersect([ChannelSchema, Type.Any({ description: 'The channel details.' })]),
    ),
  },
  { ref: 'DescribeChannelResponse' },
)

export type DescribeChannelResponse = Static<typeof DescribeChannelResponseSchema>

export const ChannelBanSchema = Type.Object(
  {
    Member: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The member being banned from the channel.' }),
      ]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the channel from which a member is being banned.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the ban was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The <code>AppInstanceUser</code> who created the ban.' }),
      ]),
    ),
  },
  { ref: 'ChannelBan', description: 'The details of a channel ban.' },
)

export type ChannelBan = Static<typeof ChannelBanSchema>

export const DescribeChannelBanResponseSchema = Type.Object(
  {
    ChannelBan: Type.Optional(
      Type.Intersect([ChannelBanSchema, Type.Any({ description: 'The details of the ban.' })]),
    ),
  },
  { ref: 'DescribeChannelBanResponse' },
)

export type DescribeChannelBanResponse = Static<typeof DescribeChannelBanResponseSchema>

export const ChannelMembershipSchema = Type.Object(
  {
    InvitedBy: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The identifier of the member who invited another member.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ChannelMembershipTypeSchema,
        Type.Any({ description: 'The membership type set for the channel member.' }),
      ]),
    ),
    Member: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The data of the channel member.' }),
      ]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: "The ARN of the member's channel." }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the channel membership was created.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a channel membership was last updated.' }),
      ]),
    ),
  },
  { ref: 'ChannelMembership', description: 'The details of a channel member.' },
)

export type ChannelMembership = Static<typeof ChannelMembershipSchema>

export const DescribeChannelMembershipResponseSchema = Type.Object(
  {
    ChannelMembership: Type.Optional(
      Type.Intersect([
        ChannelMembershipSchema,
        Type.Any({ description: 'The details of the membership.' }),
      ]),
    ),
  },
  { ref: 'DescribeChannelMembershipResponse' },
)

export type DescribeChannelMembershipResponse = Static<
  typeof DescribeChannelMembershipResponseSchema
>

export const ChannelSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyResourceNameSchema,
        Type.Any({ description: 'The name of the channel.' }),
      ]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    Mode: Type.Optional(
      Type.Intersect([ChannelModeSchema, Type.Any({ description: 'The mode of the channel.' })]),
    ),
    Privacy: Type.Optional(
      Type.Intersect([
        ChannelPrivacySchema,
        Type.Any({ description: 'The privacy setting of the channel.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([MetadataSchema, Type.Any({ description: 'The metadata of the channel.' })]),
    ),
    LastMessageTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the last message in a channel was sent.' }),
      ]),
    ),
  },
  { ref: 'ChannelSummary', description: 'Summary of the details of a <code>Channel</code>.' },
)

export type ChannelSummary = Static<typeof ChannelSummarySchema>

export const AppInstanceUserMembershipSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ChannelMembershipTypeSchema,
        Type.Any({ description: 'The type of <code>ChannelMembership</code>.' }),
      ]),
    ),
    ReadMarkerTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a message was last read.' }),
      ]),
    ),
  },
  {
    ref: 'AppInstanceUserMembershipSummary',
    description: 'Summary of the membership details of an <code>AppInstanceUser</code>.',
  },
)

export type AppInstanceUserMembershipSummary = Static<typeof AppInstanceUserMembershipSummarySchema>

export const ChannelMembershipForAppInstanceUserSummarySchema = Type.Object(
  {
    ChannelSummary: Type.Optional(
      Type.Intersect([
        ChannelSummarySchema,
        Type.Any({ description: 'Summary of the details of a <code>Channel</code>.' }),
      ]),
    ),
    AppInstanceUserMembershipSummary: Type.Optional(
      Type.Intersect([
        AppInstanceUserMembershipSummarySchema,
        Type.Any({
          description: 'Summary of the membership details of an <code>AppInstanceUser</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChannelMembershipForAppInstanceUserSummary',
    description: 'Summary of the channel membership details of an <code>AppInstanceUser</code>.',
  },
)

export type ChannelMembershipForAppInstanceUserSummary = Static<
  typeof ChannelMembershipForAppInstanceUserSummarySchema
>

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = Type.Object(
  {
    ChannelMembership: Type.Optional(
      Type.Intersect([
        ChannelMembershipForAppInstanceUserSummarySchema,
        Type.Any({ description: 'The channel to which a user belongs.' }),
      ]),
    ),
  },
  { ref: 'DescribeChannelMembershipForAppInstanceUserResponse' },
)

export type DescribeChannelMembershipForAppInstanceUserResponse = Static<
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema
>

export const ChannelModeratedByAppInstanceUserSummarySchema = Type.Object(
  {
    ChannelSummary: Type.Optional(
      Type.Intersect([
        ChannelSummarySchema,
        Type.Any({ description: 'Summary of the details of a <code>Channel</code>.' }),
      ]),
    ),
  },
  {
    ref: 'ChannelModeratedByAppInstanceUserSummary',
    description: 'Summary of the details of a moderated channel.',
  },
)

export type ChannelModeratedByAppInstanceUserSummary = Static<
  typeof ChannelModeratedByAppInstanceUserSummarySchema
>

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = Type.Object(
  {
    Channel: Type.Optional(
      Type.Intersect([
        ChannelModeratedByAppInstanceUserSummarySchema,
        Type.Any({ description: 'The moderated channel.' }),
      ]),
    ),
  },
  { ref: 'DescribeChannelModeratedByAppInstanceUserResponse' },
)

export type DescribeChannelModeratedByAppInstanceUserResponse = Static<
  typeof DescribeChannelModeratedByAppInstanceUserResponseSchema
>

export const ChannelModeratorSchema = Type.Object(
  {
    Moderator: Type.Optional(
      Type.Intersect([IdentitySchema, Type.Any({ description: "The moderator's data." })]),
    ),
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: "The ARN of the moderator's channel." }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the moderator was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The <code>AppInstanceUser</code> who created the moderator.' }),
      ]),
    ),
  },
  { ref: 'ChannelModerator', description: 'The details of a channel moderator.' },
)

export type ChannelModerator = Static<typeof ChannelModeratorSchema>

export const DescribeChannelModeratorResponseSchema = Type.Object(
  {
    ChannelModerator: Type.Optional(
      Type.Intersect([
        ChannelModeratorSchema,
        Type.Any({ description: 'The details of the channel moderator.' }),
      ]),
    ),
  },
  { ref: 'DescribeChannelModeratorResponse' },
)

export type DescribeChannelModeratorResponse = Static<typeof DescribeChannelModeratorResponseSchema>

export const DisassociatePhoneNumberFromUserResponseSchema = Type.Object(
  {},
  { ref: 'DisassociatePhoneNumberFromUserResponse' },
)

export type DisassociatePhoneNumberFromUserResponse = Static<
  typeof DisassociatePhoneNumberFromUserResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociatePhoneNumbersFromVoiceConnectorResponse' },
)

export type DisassociatePhoneNumbersFromVoiceConnectorResponse = Static<
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = Type.Object(
  {
    PhoneNumberErrors: Type.Optional(
      Type.Intersect([
        PhoneNumberErrorListSchema,
        Type.Any({
          description:
            'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupResponse' },
)

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponse = Static<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema
>

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateSigninDelegateGroupsFromAccountResponse' },
)

export type DisassociateSigninDelegateGroupsFromAccountResponse = Static<
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema
>

export const GetAccountResponseSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({ description: 'The Amazon Chime account details.' }),
      ]),
    ),
  },
  { ref: 'GetAccountResponse' },
)

export type GetAccountResponse = Static<typeof GetAccountResponseSchema>

export const AccountSettingsSchema = Type.Object(
  {
    DisableRemoteControl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Setting that stops or starts remote control of shared screens during meetings.',
        }),
      ]),
    ),
    EnableDialOut: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountSettings',
    description:
      'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
  },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const GetAccountSettingsResponseSchema = Type.Object(
  {
    AccountSettings: Type.Optional(
      Type.Intersect([
        AccountSettingsSchema,
        Type.Any({ description: 'The Amazon Chime account settings.' }),
      ]),
    ),
  },
  { ref: 'GetAccountSettingsResponse' },
)

export type GetAccountSettingsResponse = Static<typeof GetAccountSettingsResponseSchema>

export const RetentionDaysSchema = Type.Integer({ ref: 'RetentionDays', minimum: 1, maximum: 5475 })

export type RetentionDays = Static<typeof RetentionDaysSchema>

export const ChannelRetentionSettingsSchema = Type.Object(
  {
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({ description: 'The time in days to retain the messages in a channel.' }),
      ]),
    ),
  },
  {
    ref: 'ChannelRetentionSettings',
    description: 'The details of the retention settings for a channel.',
  },
)

export type ChannelRetentionSettings = Static<typeof ChannelRetentionSettingsSchema>

export const AppInstanceRetentionSettingsSchema = Type.Object(
  {
    ChannelRetentionSettings: Type.Optional(
      Type.Intersect([
        ChannelRetentionSettingsSchema,
        Type.Any({
          description: 'The length of time in days to retain the messages in a channel.',
        }),
      ]),
    ),
  },
  {
    ref: 'AppInstanceRetentionSettings',
    description: 'The details of the data-retention settings for an <code>AppInstance</code>.',
  },
)

export type AppInstanceRetentionSettings = Static<typeof AppInstanceRetentionSettingsSchema>

export const GetAppInstanceRetentionSettingsResponseSchema = Type.Object(
  {
    AppInstanceRetentionSettings: Type.Optional(
      Type.Intersect([
        AppInstanceRetentionSettingsSchema,
        Type.Any({ description: 'The retention settings for the <code>AppInstance</code>.' }),
      ]),
    ),
    InitiateDeletionTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
        }),
      ]),
    ),
  },
  { ref: 'GetAppInstanceRetentionSettingsResponse' },
)

export type GetAppInstanceRetentionSettingsResponse = Static<
  typeof GetAppInstanceRetentionSettingsResponseSchema
>

export const AppInstanceDataTypeSchema = Type.Union(
  [Type.Literal('Channel'), Type.Literal('ChannelMessage')],
  { ref: 'AppInstanceDataType' },
)

export type AppInstanceDataType = Static<typeof AppInstanceDataTypeSchema>

export const AppInstanceStreamingConfigurationSchema = Type.Object(
  {
    AppInstanceDataType: Type.Intersect([
      AppInstanceDataTypeSchema,
      Type.Any({ description: 'The type of data to be streamed.' }),
    ]),
    ResourceArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The resource ARN.' })]),
  },
  {
    ref: 'AppInstanceStreamingConfiguration',
    description: 'The details of the streaming configuration of an <code>AppInstance</code>.',
  },
)

export type AppInstanceStreamingConfiguration = Static<
  typeof AppInstanceStreamingConfigurationSchema
>

export const AppInstanceStreamingConfigurationListSchema = Type.Array(
  AppInstanceStreamingConfigurationSchema,
  { ref: 'AppInstanceStreamingConfigurationList', minItems: 1, maxItems: 2 },
)

export type AppInstanceStreamingConfigurationList = Static<
  typeof AppInstanceStreamingConfigurationListSchema
>

export const GetAppInstanceStreamingConfigurationsResponseSchema = Type.Object(
  {
    AppInstanceStreamingConfigurations: Type.Optional(
      Type.Intersect([
        AppInstanceStreamingConfigurationListSchema,
        Type.Any({ description: 'The streaming settings.' }),
      ]),
    ),
  },
  { ref: 'GetAppInstanceStreamingConfigurationsResponse' },
)

export type GetAppInstanceStreamingConfigurationsResponse = Static<
  typeof GetAppInstanceStreamingConfigurationsResponseSchema
>

export const GetAttendeeResponseSchema = Type.Object(
  {
    Attendee: Type.Optional(
      Type.Intersect([
        AttendeeSchema,
        Type.Any({ description: 'The Amazon Chime SDK attendee information.' }),
      ]),
    ),
  },
  { ref: 'GetAttendeeResponse' },
)

export type GetAttendeeResponse = Static<typeof GetAttendeeResponseSchema>

export const GetBotResponseSchema = Type.Object(
  {
    Bot: Type.Optional(
      Type.Intersect([BotSchema, Type.Any({ description: 'The chat bot details.' })]),
    ),
  },
  { ref: 'GetBotResponse' },
)

export type GetBotResponse = Static<typeof GetBotResponseSchema>

export const MessageIdSchema = Type.String({
  ref: 'MessageId',
  pattern: '[-_a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type MessageId = Static<typeof MessageIdSchema>

export const ContentSchema = Type.String({
  ref: 'Content',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 4096,
})

export type Content = Static<typeof ContentSchema>

export const ChannelMessageTypeSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('CONTROL')],
  { ref: 'ChannelMessageType' },
)

export type ChannelMessageType = Static<typeof ChannelMessageTypeSchema>

export const NonNullableBooleanSchema = Type.Boolean({ ref: 'NonNullableBoolean' })

export type NonNullableBoolean = Static<typeof NonNullableBooleanSchema>

export const ChannelMessagePersistenceTypeSchema = Type.Union(
  [Type.Literal('PERSISTENT'), Type.Literal('NON_PERSISTENT')],
  { ref: 'ChannelMessagePersistenceType' },
)

export type ChannelMessagePersistenceType = Static<typeof ChannelMessagePersistenceTypeSchema>

export const ChannelMessageSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([MessageIdSchema, Type.Any({ description: 'The ID of a message.' })]),
    ),
    Content: Type.Optional(
      Type.Intersect([ContentSchema, Type.Any({ description: 'The message content.' })]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([MetadataSchema, Type.Any({ description: 'The message metadata.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([ChannelMessageTypeSchema, Type.Any({ description: 'The message type.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the message was created.' }),
      ]),
    ),
    LastEditedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a message was edited.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a message was updated.' }),
      ]),
    ),
    Sender: Type.Optional(
      Type.Intersect([IdentitySchema, Type.Any({ description: 'The message sender.' })]),
    ),
    Redacted: Type.Optional(
      Type.Intersect([
        NonNullableBooleanSchema,
        Type.Any({ description: 'Hides the content of a message.' }),
      ]),
    ),
    Persistence: Type.Optional(
      Type.Intersect([
        ChannelMessagePersistenceTypeSchema,
        Type.Any({ description: 'The persistence setting for a channel message.' }),
      ]),
    ),
  },
  { ref: 'ChannelMessage', description: 'The details of a message in a channel.' },
)

export type ChannelMessage = Static<typeof ChannelMessageSchema>

export const GetChannelMessageResponseSchema = Type.Object(
  {
    ChannelMessage: Type.Optional(
      Type.Intersect([
        ChannelMessageSchema,
        Type.Any({ description: 'The details of and content in the message.' }),
      ]),
    ),
  },
  { ref: 'GetChannelMessageResponse' },
)

export type GetChannelMessageResponse = Static<typeof GetChannelMessageResponseSchema>

export const EventsConfigurationSchema = Type.Object(
  {
    BotId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The bot ID.' })])),
    OutboundEventsHTTPSEndpoint: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'HTTPS endpoint that allows a bot to receive outgoing events.' }),
      ]),
    ),
    LambdaFunctionArn: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: 'Lambda function ARN that allows a bot to receive outgoing events.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventsConfiguration',
    description:
      'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
  },
)

export type EventsConfiguration = Static<typeof EventsConfigurationSchema>

export const GetEventsConfigurationResponseSchema = Type.Object(
  {
    EventsConfiguration: Type.Optional(
      Type.Intersect([
        EventsConfigurationSchema,
        Type.Any({ description: 'The events configuration details.' }),
      ]),
    ),
  },
  { ref: 'GetEventsConfigurationResponse' },
)

export type GetEventsConfigurationResponse = Static<typeof GetEventsConfigurationResponseSchema>

export const BusinessCallingSettingsSchema = Type.Object(
  {
    CdrBucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon S3 bucket designated for call detail record storage.',
        }),
      ]),
    ),
  },
  {
    ref: 'BusinessCallingSettings',
    description:
      "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
  },
)

export type BusinessCallingSettings = Static<typeof BusinessCallingSettingsSchema>

export const VoiceConnectorSettingsSchema = Type.Object(
  {
    CdrBucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon S3 bucket designated for call detail record storage.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceConnectorSettings',
    description:
      'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
  },
)

export type VoiceConnectorSettings = Static<typeof VoiceConnectorSettingsSchema>

export const GetGlobalSettingsResponseSchema = Type.Object(
  {
    BusinessCalling: Type.Optional(
      Type.Intersect([
        BusinessCallingSettingsSchema,
        Type.Any({ description: 'The Amazon Chime Business Calling settings.' }),
      ]),
    ),
    VoiceConnector: Type.Optional(
      Type.Intersect([
        VoiceConnectorSettingsSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector settings.' }),
      ]),
    ),
  },
  { ref: 'GetGlobalSettingsResponse' },
)

export type GetGlobalSettingsResponse = Static<typeof GetGlobalSettingsResponseSchema>

export const GetMediaCapturePipelineResponseSchema = Type.Object(
  {
    MediaCapturePipeline: Type.Optional(
      Type.Intersect([
        MediaCapturePipelineSchema,
        Type.Any({ description: 'The media capture pipeline object.' }),
      ]),
    ),
  },
  { ref: 'GetMediaCapturePipelineResponse' },
)

export type GetMediaCapturePipelineResponse = Static<typeof GetMediaCapturePipelineResponseSchema>

export const GetMeetingResponseSchema = Type.Object(
  {
    Meeting: Type.Optional(
      Type.Intersect([
        MeetingSchema,
        Type.Any({ description: 'The Amazon Chime SDK meeting information.' }),
      ]),
    ),
  },
  { ref: 'GetMeetingResponse' },
)

export type GetMeetingResponse = Static<typeof GetMeetingResponseSchema>

export const UrlTypeSchema = Type.String({ ref: 'UrlType', maxLength: 4096 })

export type UrlType = Static<typeof UrlTypeSchema>

export const MessagingSessionEndpointSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        UrlTypeSchema,
        Type.Any({ description: 'The endpoint to which you establish a websocket connection.' }),
      ]),
    ),
  },
  {
    ref: 'MessagingSessionEndpoint',
    description: 'The websocket endpoint used to connect to Amazon Chime SDK messaging.',
  },
)

export type MessagingSessionEndpoint = Static<typeof MessagingSessionEndpointSchema>

export const GetMessagingSessionEndpointResponseSchema = Type.Object(
  {
    Endpoint: Type.Optional(
      Type.Intersect([
        MessagingSessionEndpointSchema,
        Type.Any({ description: 'The endpoint returned in the response.' }),
      ]),
    ),
  },
  { ref: 'GetMessagingSessionEndpointResponse' },
)

export type GetMessagingSessionEndpointResponse = Static<
  typeof GetMessagingSessionEndpointResponseSchema
>

export const Alpha2CountryCodeSchema = Type.String({
  ref: 'Alpha2CountryCode',
  pattern: '[A-Z]{2}',
})

export type Alpha2CountryCode = Static<typeof Alpha2CountryCodeSchema>

export const PhoneNumberTypeSchema = Type.Union([Type.Literal('Local'), Type.Literal('TollFree')], {
  ref: 'PhoneNumberType',
})

export type PhoneNumberType = Static<typeof PhoneNumberTypeSchema>

export const PhoneNumberStatusSchema = Type.Union(
  [
    Type.Literal('AcquireInProgress'),
    Type.Literal('AcquireFailed'),
    Type.Literal('Unassigned'),
    Type.Literal('Assigned'),
    Type.Literal('ReleaseInProgress'),
    Type.Literal('DeleteInProgress'),
    Type.Literal('ReleaseFailed'),
    Type.Literal('DeleteFailed'),
  ],
  { ref: 'PhoneNumberStatus' },
)

export type PhoneNumberStatus = Static<typeof PhoneNumberStatusSchema>

export const PhoneNumberCapabilitiesSchema = Type.Object(
  {
    InboundCall: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies inbound calling for the specified phone number.',
        }),
      ]),
    ),
    OutboundCall: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies outbound calling for the specified phone number.',
        }),
      ]),
    ),
    InboundSMS: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies inbound SMS messaging for the specified phone number.',
        }),
      ]),
    ),
    OutboundSMS: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies outbound SMS messaging for the specified phone number.',
        }),
      ]),
    ),
    InboundMMS: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies inbound MMS messaging for the specified phone number.',
        }),
      ]),
    ),
    OutboundMMS: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Allows or denies outbound MMS messaging for the specified phone number.',
        }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumberCapabilities',
    description:
      'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
  },
)

export type PhoneNumberCapabilities = Static<typeof PhoneNumberCapabilitiesSchema>

export const PhoneNumberAssociationNameSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('UserId'),
    Type.Literal('VoiceConnectorId'),
    Type.Literal('VoiceConnectorGroupId'),
    Type.Literal('SipRuleId'),
  ],
  { ref: 'PhoneNumberAssociationName' },
)

export type PhoneNumberAssociationName = Static<typeof PhoneNumberAssociationNameSchema>

export const PhoneNumberAssociationSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the ID for the entity specified in Name.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PhoneNumberAssociationNameSchema,
        Type.Any({
          description:
            'Defines the association with an Amazon Chime account ID, user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
        }),
      ]),
    ),
    AssociatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The timestamp of the phone number association, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumberAssociation',
    description:
      'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
  },
)

export type PhoneNumberAssociation = Static<typeof PhoneNumberAssociationSchema>

export const PhoneNumberAssociationListSchema = Type.Array(PhoneNumberAssociationSchema, {
  ref: 'PhoneNumberAssociationList',
})

export type PhoneNumberAssociationList = Static<typeof PhoneNumberAssociationListSchema>

export const CallingNameStatusSchema = Type.Union(
  [
    Type.Literal('Unassigned'),
    Type.Literal('UpdateInProgress'),
    Type.Literal('UpdateSucceeded'),
    Type.Literal('UpdateFailed'),
  ],
  { ref: 'CallingNameStatus' },
)

export type CallingNameStatus = Static<typeof CallingNameStatusSchema>

export const PhoneNumberSchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The phone number ID.' })]),
    ),
    E164PhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({ description: 'The phone number, in E.164 format.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        Alpha2CountryCodeSchema,
        Type.Any({ description: 'The phone number country. Format: ISO 3166-1 alpha-2.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([PhoneNumberTypeSchema, Type.Any({ description: 'The phone number type.' })]),
    ),
    ProductType: Type.Optional(
      Type.Intersect([
        PhoneNumberProductTypeSchema,
        Type.Any({ description: 'The phone number product type.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PhoneNumberStatusSchema,
        Type.Any({ description: 'The phone number status.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        PhoneNumberCapabilitiesSchema,
        Type.Any({ description: 'The phone number capabilities.' }),
      ]),
    ),
    Associations: Type.Optional(
      Type.Intersect([
        PhoneNumberAssociationListSchema,
        Type.Any({ description: 'The phone number associations.' }),
      ]),
    ),
    CallingName: Type.Optional(
      Type.Intersect([
        CallingNameSchema,
        Type.Any({ description: 'The outbound calling name associated with the phone number.' }),
      ]),
    ),
    CallingNameStatus: Type.Optional(
      Type.Intersect([
        CallingNameStatusSchema,
        Type.Any({ description: 'The outbound calling name status.' }),
      ]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The phone number creation timestamp, in ISO 8601 format.' }),
      ]),
    ),
    UpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The updated phone number timestamp, in ISO 8601 format.' }),
      ]),
    ),
    DeletionTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The deleted phone number timestamp, in ISO 8601 format.' }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumber',
    description:
      'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
  },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const GetPhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([PhoneNumberSchema, Type.Any({ description: 'The phone number details.' })]),
    ),
  },
  { ref: 'GetPhoneNumberResponse' },
)

export type GetPhoneNumberResponse = Static<typeof GetPhoneNumberResponseSchema>

export const GetPhoneNumberOrderResponseSchema = Type.Object(
  {
    PhoneNumberOrder: Type.Optional(
      Type.Intersect([
        PhoneNumberOrderSchema,
        Type.Any({ description: 'The phone number order details.' }),
      ]),
    ),
  },
  { ref: 'GetPhoneNumberOrderResponse' },
)

export type GetPhoneNumberOrderResponse = Static<typeof GetPhoneNumberOrderResponseSchema>

export const GetPhoneNumberSettingsResponseSchema = Type.Object(
  {
    CallingName: Type.Optional(
      Type.Intersect([
        CallingNameSchema,
        Type.Any({ description: 'The default outbound calling name for the account.' }),
      ]),
    ),
    CallingNameUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description: 'The updated outbound calling name timestamp, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetPhoneNumberSettingsResponse' },
)

export type GetPhoneNumberSettingsResponse = Static<typeof GetPhoneNumberSettingsResponseSchema>

export const GetProxySessionResponseSchema = Type.Object(
  {
    ProxySession: Type.Optional(
      Type.Intersect([ProxySessionSchema, Type.Any({ description: 'The proxy session details.' })]),
    ),
  },
  { ref: 'GetProxySessionResponse' },
)

export type GetProxySessionResponse = Static<typeof GetProxySessionResponseSchema>

export const RoomRetentionSettingsSchema = Type.Object(
  {
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({ description: 'The number of days for which to retain chat-room messages.' }),
      ]),
    ),
  },
  {
    ref: 'RoomRetentionSettings',
    description:
      'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
  },
)

export type RoomRetentionSettings = Static<typeof RoomRetentionSettingsSchema>

export const ConversationRetentionSettingsSchema = Type.Object(
  {
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({ description: 'The number of days for which to retain conversation messages.' }),
      ]),
    ),
  },
  {
    ref: 'ConversationRetentionSettings',
    description:
      'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
  },
)

export type ConversationRetentionSettings = Static<typeof ConversationRetentionSettingsSchema>

export const RetentionSettingsSchema = Type.Object(
  {
    RoomRetentionSettings: Type.Optional(
      Type.Intersect([
        RoomRetentionSettingsSchema,
        Type.Any({ description: 'The chat room retention settings.' }),
      ]),
    ),
    ConversationRetentionSettings: Type.Optional(
      Type.Intersect([
        ConversationRetentionSettingsSchema,
        Type.Any({ description: 'The chat conversation retention settings.' }),
      ]),
    ),
  },
  {
    ref: 'RetentionSettings',
    description:
      'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
  },
)

export type RetentionSettings = Static<typeof RetentionSettingsSchema>

export const GetRetentionSettingsResponseSchema = Type.Object(
  {
    RetentionSettings: Type.Optional(
      Type.Intersect([
        RetentionSettingsSchema,
        Type.Any({ description: 'The retention settings.' }),
      ]),
    ),
    InitiateDeletionTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description:
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'GetRetentionSettingsResponse' },
)

export type GetRetentionSettingsResponse = Static<typeof GetRetentionSettingsResponseSchema>

export const GetRoomResponseSchema = Type.Object(
  {
    Room: Type.Optional(
      Type.Intersect([RoomSchema, Type.Any({ description: 'The room details.' })]),
    ),
  },
  { ref: 'GetRoomResponse' },
)

export type GetRoomResponse = Static<typeof GetRoomResponseSchema>

export const GetSipMediaApplicationResponseSchema = Type.Object(
  {
    SipMediaApplication: Type.Optional(
      Type.Intersect([
        SipMediaApplicationSchema,
        Type.Any({ description: 'The SIP media application details.' }),
      ]),
    ),
  },
  { ref: 'GetSipMediaApplicationResponse' },
)

export type GetSipMediaApplicationResponse = Static<typeof GetSipMediaApplicationResponseSchema>

export const SipMediaApplicationLoggingConfigurationSchema = Type.Object(
  {
    EnableSipMediaApplicationMessageLogs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Enables application message logs for the SIP media application.',
        }),
      ]),
    ),
  },
  {
    ref: 'SipMediaApplicationLoggingConfiguration',
    description: 'Logging configuration of the SIP media application.',
  },
)

export type SipMediaApplicationLoggingConfiguration = Static<
  typeof SipMediaApplicationLoggingConfigurationSchema
>

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = Type.Object(
  {
    SipMediaApplicationLoggingConfiguration: Type.Optional(
      Type.Intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        Type.Any({ description: 'The actual logging configuration.' }),
      ]),
    ),
  },
  { ref: 'GetSipMediaApplicationLoggingConfigurationResponse' },
)

export type GetSipMediaApplicationLoggingConfigurationResponse = Static<
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema
>

export const GetSipRuleResponseSchema = Type.Object(
  {
    SipRule: Type.Optional(
      Type.Intersect([SipRuleSchema, Type.Any({ description: 'The SIP rule details.' })]),
    ),
  },
  { ref: 'GetSipRuleResponse' },
)

export type GetSipRuleResponse = Static<typeof GetSipRuleResponseSchema>

export const GetUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The user details.' })]),
    ),
  },
  { ref: 'GetUserResponse' },
)

export type GetUserResponse = Static<typeof GetUserResponseSchema>

export const TelephonySettingsSchema = Type.Object(
  {
    InboundCalling: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Allows or denies inbound calling.' }),
    ]),
    OutboundCalling: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Allows or denies outbound calling.' }),
    ]),
    SMS: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Allows or denies SMS messaging.' }),
    ]),
  },
  {
    ref: 'TelephonySettings',
    description:
      'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
  },
)

export type TelephonySettings = Static<typeof TelephonySettingsSchema>

export const UserSettingsSchema = Type.Object(
  {
    Telephony: Type.Intersect([
      TelephonySettingsSchema,
      Type.Any({ description: 'The telephony settings associated with the user.' }),
    ]),
  },
  {
    ref: 'UserSettings',
    description:
      'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
  },
)

export type UserSettings = Static<typeof UserSettingsSchema>

export const GetUserSettingsResponseSchema = Type.Object(
  {
    UserSettings: Type.Optional(
      Type.Intersect([UserSettingsSchema, Type.Any({ description: 'The user settings.' })]),
    ),
  },
  { ref: 'GetUserSettingsResponse' },
)

export type GetUserSettingsResponse = Static<typeof GetUserSettingsResponseSchema>

export const GetVoiceConnectorResponseSchema = Type.Object(
  {
    VoiceConnector: Type.Optional(
      Type.Intersect([
        VoiceConnectorSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorResponse' },
)

export type GetVoiceConnectorResponse = Static<typeof GetVoiceConnectorResponseSchema>

export const DNISEmergencyCallingConfigurationSchema = Type.Object(
  {
    EmergencyPhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({
        description: 'The DNIS phone number to route emergency calls to, in E.164 format.',
      }),
    ]),
    TestPhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({
          description: 'The DNIS phone number to route test emergency calls to, in E.164 format.',
        }),
      ]),
    ),
    CallingCountry: Type.Intersect([
      Alpha2CountryCodeSchema,
      Type.Any({
        description:
          'The country from which emergency calls are allowed, in ISO 3166-1 alpha-2 format.',
      }),
    ]),
  },
  {
    ref: 'DNISEmergencyCallingConfiguration',
    description:
      "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
  },
)

export type DNISEmergencyCallingConfiguration = Static<
  typeof DNISEmergencyCallingConfigurationSchema
>

export const DNISEmergencyCallingConfigurationListSchema = Type.Array(
  DNISEmergencyCallingConfigurationSchema,
  { ref: 'DNISEmergencyCallingConfigurationList' },
)

export type DNISEmergencyCallingConfigurationList = Static<
  typeof DNISEmergencyCallingConfigurationListSchema
>

export const EmergencyCallingConfigurationSchema = Type.Object(
  {
    DNIS: Type.Optional(
      Type.Intersect([
        DNISEmergencyCallingConfigurationListSchema,
        Type.Any({
          description:
            'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
        }),
      ]),
    ),
  },
  {
    ref: 'EmergencyCallingConfiguration',
    description:
      'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
  },
)

export type EmergencyCallingConfiguration = Static<typeof EmergencyCallingConfigurationSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = Type.Object(
  {
    EmergencyCallingConfiguration: Type.Optional(
      Type.Intersect([
        EmergencyCallingConfigurationSchema,
        Type.Any({ description: 'The emergency calling configuration details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorEmergencyCallingConfigurationResponse' },
)

export type GetVoiceConnectorEmergencyCallingConfigurationResponse = Static<
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const GetVoiceConnectorGroupResponseSchema = Type.Object(
  {
    VoiceConnectorGroup: Type.Optional(
      Type.Intersect([
        VoiceConnectorGroupSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector group details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorGroupResponse' },
)

export type GetVoiceConnectorGroupResponse = Static<typeof GetVoiceConnectorGroupResponseSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    EnableSIPLogs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
        }),
      ]),
    ),
    EnableMediaMetricLogs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfiguration',
    description:
      'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const GetVoiceConnectorLoggingConfigurationResponseSchema = Type.Object(
  {
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({ description: 'The logging configuration details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorLoggingConfigurationResponse' },
)

export type GetVoiceConnectorLoggingConfigurationResponse = Static<
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema
>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 0, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const OriginationRouteProtocolSchema = Type.Union(
  [Type.Literal('TCP'), Type.Literal('UDP')],
  { ref: 'OriginationRouteProtocol' },
)

export type OriginationRouteProtocol = Static<typeof OriginationRouteProtocolSchema>

export const OriginationRoutePrioritySchema = Type.Integer({
  ref: 'OriginationRoutePriority',
  minimum: 1,
  maximum: 100,
})

export type OriginationRoutePriority = Static<typeof OriginationRoutePrioritySchema>

export const OriginationRouteWeightSchema = Type.Integer({
  ref: 'OriginationRouteWeight',
  minimum: 1,
  maximum: 100,
})

export type OriginationRouteWeight = Static<typeof OriginationRouteWeightSchema>

export const OriginationRouteSchema = Type.Object(
  {
    Host: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The FQDN or IP address to contact for origination traffic.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({ description: 'The designated origination route port. Defaults to 5060.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        OriginationRouteProtocolSchema,
        Type.Any({
          description:
            'The protocol to use for the origination route. Encryption-enabled Amazon Chime Voice Connectors use TCP protocol by default.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        OriginationRoutePrioritySchema,
        Type.Any({
          description:
            'The priority associated with the host, with 1 being the highest priority. Higher priority hosts are attempted first.',
        }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        OriginationRouteWeightSchema,
        Type.Any({
          description:
            'The weight associated with the host. If hosts are equal in priority, calls are redistributed among them based on their relative weight.',
        }),
      ]),
    ),
  },
  {
    ref: 'OriginationRoute',
    description:
      '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  },
)

export type OriginationRoute = Static<typeof OriginationRouteSchema>

export const OriginationRouteListSchema = Type.Array(OriginationRouteSchema, {
  ref: 'OriginationRouteList',
})

export type OriginationRouteList = Static<typeof OriginationRouteListSchema>

export const OriginationSchema = Type.Object(
  {
    Routes: Type.Optional(
      Type.Intersect([
        OriginationRouteListSchema,
        Type.Any({
          description:
            'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
        }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Origination',
    description:
      '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  },
)

export type Origination = Static<typeof OriginationSchema>

export const GetVoiceConnectorOriginationResponseSchema = Type.Object(
  {
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({ description: 'The origination setting details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorOriginationResponse' },
)

export type GetVoiceConnectorOriginationResponse = Static<
  typeof GetVoiceConnectorOriginationResponseSchema
>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ProxySchema = Type.Object(
  {
    DefaultSessionExpiryMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The default number of minutes allowed for proxy sessions.' }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
        }),
      ]),
    ),
    FallBackPhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({
          description: 'The phone number to route calls to after a proxy session expires.',
        }),
      ]),
    ),
    PhoneNumberCountries: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The countries for proxy phone numbers to be selected from.' }),
      ]),
    ),
  },
  { ref: 'Proxy', description: 'The proxy configuration for an Amazon Chime Voice Connector.' },
)

export type Proxy = Static<typeof ProxySchema>

export const GetVoiceConnectorProxyResponseSchema = Type.Object(
  {
    Proxy: Type.Optional(
      Type.Intersect([ProxySchema, Type.Any({ description: 'The proxy configuration details.' })]),
    ),
  },
  { ref: 'GetVoiceConnectorProxyResponse' },
)

export type GetVoiceConnectorProxyResponse = Static<typeof GetVoiceConnectorProxyResponseSchema>

export const DataRetentionInHoursSchema = Type.Integer({ ref: 'DataRetentionInHours', minimum: 0 })

export type DataRetentionInHours = Static<typeof DataRetentionInHoursSchema>

export const NotificationTargetSchema = Type.Union(
  [Type.Literal('EventBridge'), Type.Literal('SNS'), Type.Literal('SQS')],
  { ref: 'NotificationTarget' },
)

export type NotificationTarget = Static<typeof NotificationTargetSchema>

export const StreamingNotificationTargetSchema = Type.Object(
  {
    NotificationTarget: Type.Intersect([
      NotificationTargetSchema,
      Type.Any({ description: 'The streaming notification target.' }),
    ]),
  },
  {
    ref: 'StreamingNotificationTarget',
    description: 'The targeted recipient for a streaming configuration notification.',
  },
)

export type StreamingNotificationTarget = Static<typeof StreamingNotificationTargetSchema>

export const StreamingNotificationTargetListSchema = Type.Array(StreamingNotificationTargetSchema, {
  ref: 'StreamingNotificationTargetList',
  minItems: 1,
  maxItems: 3,
})

export type StreamingNotificationTargetList = Static<typeof StreamingNotificationTargetListSchema>

export const StreamingConfigurationSchema = Type.Object(
  {
    DataRetentionInHours: Type.Intersect([
      DataRetentionInHoursSchema,
      Type.Any({ description: 'The retention period, in hours, for the Amazon Kinesis data.' }),
    ]),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'When true, media streaming to Amazon Kinesis is turned off.' }),
      ]),
    ),
    StreamingNotificationTargets: Type.Optional(
      Type.Intersect([
        StreamingNotificationTargetListSchema,
        Type.Any({ description: 'The streaming notification targets.' }),
      ]),
    ),
  },
  {
    ref: 'StreamingConfiguration',
    description:
      'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
  },
)

export type StreamingConfiguration = Static<typeof StreamingConfigurationSchema>

export const GetVoiceConnectorStreamingConfigurationResponseSchema = Type.Object(
  {
    StreamingConfiguration: Type.Optional(
      Type.Intersect([
        StreamingConfigurationSchema,
        Type.Any({ description: 'The streaming configuration details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorStreamingConfigurationResponse' },
)

export type GetVoiceConnectorStreamingConfigurationResponse = Static<
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema
>

export const CpsLimitSchema = Type.Integer({ ref: 'CpsLimit', minimum: 1 })

export type CpsLimit = Static<typeof CpsLimitSchema>

export const CallingRegionSchema = Type.String({ ref: 'CallingRegion' })

export type CallingRegion = Static<typeof CallingRegionSchema>

export const CallingRegionListSchema = Type.Array(CallingRegionSchema, { ref: 'CallingRegionList' })

export type CallingRegionList = Static<typeof CallingRegionListSchema>

export const TerminationSchema = Type.Object(
  {
    CpsLimit: Type.Optional(
      Type.Intersect([
        CpsLimitSchema,
        Type.Any({
          description:
            'The limit on calls per second. Max value based on account service quota. Default value of 1.',
        }),
      ]),
    ),
    DefaultPhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({ description: 'The default caller ID phone number.' }),
      ]),
    ),
    CallingRegions: Type.Optional(
      Type.Intersect([
        CallingRegionListSchema,
        Type.Any({
          description:
            'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
        }),
      ]),
    ),
    CidrAllowedList: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The IP addresses allowed to make calls, in CIDR format. Required.',
        }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'When termination settings are disabled, outbound calls can not be made.',
        }),
      ]),
    ),
  },
  {
    ref: 'Termination',
    description:
      'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
  },
)

export type Termination = Static<typeof TerminationSchema>

export const GetVoiceConnectorTerminationResponseSchema = Type.Object(
  {
    Termination: Type.Optional(
      Type.Intersect([
        TerminationSchema,
        Type.Any({ description: 'The termination setting details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorTerminationResponse' },
)

export type GetVoiceConnectorTerminationResponse = Static<
  typeof GetVoiceConnectorTerminationResponseSchema
>

export const TerminationHealthSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({ description: 'The timestamp, in ISO 8601 format.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The source IP address.' })]),
    ),
  },
  {
    ref: 'TerminationHealth',
    description:
      'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
  },
)

export type TerminationHealth = Static<typeof TerminationHealthSchema>

export const GetVoiceConnectorTerminationHealthResponseSchema = Type.Object(
  {
    TerminationHealth: Type.Optional(
      Type.Intersect([
        TerminationHealthSchema,
        Type.Any({ description: 'The termination health details.' }),
      ]),
    ),
  },
  { ref: 'GetVoiceConnectorTerminationHealthResponse' },
)

export type GetVoiceConnectorTerminationHealthResponse = Static<
  typeof GetVoiceConnectorTerminationHealthResponseSchema
>

export const EmailStatusSchema = Type.Union(
  [Type.Literal('NotSent'), Type.Literal('Sent'), Type.Literal('Failed')],
  { ref: 'EmailStatus' },
)

export type EmailStatus = Static<typeof EmailStatusSchema>

export const InviteSchema = Type.Object(
  {
    InviteId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The invite ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([InviteStatusSchema, Type.Any({ description: 'The status of the invite.' })]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: 'The email address to which the invite is sent.' }),
      ]),
    ),
    EmailStatus: Type.Optional(
      Type.Intersect([
        EmailStatusSchema,
        Type.Any({ description: 'The status of the invite email.' }),
      ]),
    ),
  },
  {
    ref: 'Invite',
    description:
      'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
  },
)

export type Invite = Static<typeof InviteSchema>

export const InviteListSchema = Type.Array(InviteSchema, { ref: 'InviteList' })

export type InviteList = Static<typeof InviteListSchema>

export const InviteUsersResponseSchema = Type.Object(
  {
    Invites: Type.Optional(
      Type.Intersect([
        InviteListSchema,
        Type.Any({ description: 'The email invitation details.' }),
      ]),
    ),
  },
  { ref: 'InviteUsersResponse' },
)

export type InviteUsersResponse = Static<typeof InviteUsersResponseSchema>

export const AccountListSchema = Type.Array(AccountSchema, { ref: 'AccountList' })

export type AccountList = Static<typeof AccountListSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({ description: 'List of Amazon Chime accounts and account details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListAccountsResponse' },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const AppInstanceAdminSummarySchema = Type.Object(
  {
    Admin: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The details of the <code>AppInstanceAdmin</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AppInstanceAdminSummary',
    description: 'Summary of the details of an <code>AppInstanceAdmin</code>.',
  },
)

export type AppInstanceAdminSummary = Static<typeof AppInstanceAdminSummarySchema>

export const AppInstanceAdminListSchema = Type.Array(AppInstanceAdminSummarySchema, {
  ref: 'AppInstanceAdminList',
})

export type AppInstanceAdminList = Static<typeof AppInstanceAdminListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.*',
  minLength: 0,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAppInstanceAdminsResponseSchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstance</code>.' }),
      ]),
    ),
    AppInstanceAdmins: Type.Optional(
      Type.Intersect([
        AppInstanceAdminListSchema,
        Type.Any({ description: 'The information for each administrator.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned from previous API requests until the number of administrators is reached.',
        }),
      ]),
    ),
  },
  { ref: 'ListAppInstanceAdminsResponse' },
)

export type ListAppInstanceAdminsResponse = Static<typeof ListAppInstanceAdminsResponseSchema>

export const AppInstanceUserSummarySchema = Type.Object(
  {
    AppInstanceUserArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({ description: 'The name of an <code>AppInstanceUser</code>.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AppInstanceUserSummary',
    description: 'Summary of the details of an <code>AppInstanceUser</code>.',
  },
)

export type AppInstanceUserSummary = Static<typeof AppInstanceUserSummarySchema>

export const AppInstanceUserListSchema = Type.Array(AppInstanceUserSummarySchema, {
  ref: 'AppInstanceUserList',
})

export type AppInstanceUserList = Static<typeof AppInstanceUserListSchema>

export const ListAppInstanceUsersResponseSchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstance</code>.' }),
      ]),
    ),
    AppInstanceUsers: Type.Optional(
      Type.Intersect([
        AppInstanceUserListSchema,
        Type.Any({
          description: 'The information for each requested <code>AppInstanceUser</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested users are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListAppInstanceUsersResponse' },
)

export type ListAppInstanceUsersResponse = Static<typeof ListAppInstanceUsersResponseSchema>

export const AppInstanceSummarySchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The <code>AppInstance</code> ARN.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyResourceNameSchema,
        Type.Any({ description: 'The name of the <code>AppInstance</code>.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the <code>AppInstance</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AppInstanceSummary',
    description: 'Summary of the data for an <code>AppInstance</code>.',
  },
)

export type AppInstanceSummary = Static<typeof AppInstanceSummarySchema>

export const AppInstanceListSchema = Type.Array(AppInstanceSummarySchema, {
  ref: 'AppInstanceList',
})

export type AppInstanceList = Static<typeof AppInstanceListSchema>

export const ListAppInstancesResponseSchema = Type.Object(
  {
    AppInstances: Type.Optional(
      Type.Intersect([
        AppInstanceListSchema,
        Type.Any({ description: 'The information for each <code>AppInstance</code>.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
        }),
      ]),
    ),
  },
  { ref: 'ListAppInstancesResponse' },
)

export type ListAppInstancesResponse = Static<typeof ListAppInstancesResponseSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const ListAttendeeTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag key-value pairs.' })]),
    ),
  },
  { ref: 'ListAttendeeTagsResponse' },
)

export type ListAttendeeTagsResponse = Static<typeof ListAttendeeTagsResponseSchema>

export const ListAttendeesResponseSchema = Type.Object(
  {
    Attendees: Type.Optional(
      Type.Intersect([
        AttendeeListSchema,
        Type.Any({ description: 'The Amazon Chime SDK attendee information.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListAttendeesResponse' },
)

export type ListAttendeesResponse = Static<typeof ListAttendeesResponseSchema>

export const BotListSchema = Type.Array(BotSchema, { ref: 'BotList' })

export type BotList = Static<typeof BotListSchema>

export const ListBotsResponseSchema = Type.Object(
  {
    Bots: Type.Optional(
      Type.Intersect([BotListSchema, Type.Any({ description: 'List of bots and bot details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListBotsResponse' },
)

export type ListBotsResponse = Static<typeof ListBotsResponseSchema>

export const ChannelBanSummarySchema = Type.Object(
  {
    Member: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The member being banned from a channel.' }),
      ]),
    ),
  },
  { ref: 'ChannelBanSummary', description: 'Summary of the details of a <code>ChannelBan</code>.' },
)

export type ChannelBanSummary = Static<typeof ChannelBanSummarySchema>

export const ChannelBanSummaryListSchema = Type.Array(ChannelBanSummarySchema, {
  ref: 'ChannelBanSummaryList',
})

export type ChannelBanSummaryList = Static<typeof ChannelBanSummaryListSchema>

export const ListChannelBansResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested bans are returned.',
        }),
      ]),
    ),
    ChannelBans: Type.Optional(
      Type.Intersect([
        ChannelBanSummaryListSchema,
        Type.Any({ description: 'The information for each requested ban.' }),
      ]),
    ),
  },
  { ref: 'ListChannelBansResponse' },
)

export type ListChannelBansResponse = Static<typeof ListChannelBansResponseSchema>

export const ChannelMembershipSummarySchema = Type.Object(
  {
    Member: Type.Optional(
      Type.Intersect([IdentitySchema, Type.Any({ description: "A member's summary data." })]),
    ),
  },
  {
    ref: 'ChannelMembershipSummary',
    description: 'Summary of the details of a <code>ChannelMembership</code>.',
  },
)

export type ChannelMembershipSummary = Static<typeof ChannelMembershipSummarySchema>

export const ChannelMembershipSummaryListSchema = Type.Array(ChannelMembershipSummarySchema, {
  ref: 'ChannelMembershipSummaryList',
})

export type ChannelMembershipSummaryList = Static<typeof ChannelMembershipSummaryListSchema>

export const ListChannelMembershipsResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    ChannelMemberships: Type.Optional(
      Type.Intersect([
        ChannelMembershipSummaryListSchema,
        Type.Any({ description: 'The information for the requested channel memberships.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested channel memberships are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelMembershipsResponse' },
)

export type ListChannelMembershipsResponse = Static<typeof ListChannelMembershipsResponseSchema>

export const ChannelMembershipForAppInstanceUserSummaryListSchema = Type.Array(
  ChannelMembershipForAppInstanceUserSummarySchema,
  { ref: 'ChannelMembershipForAppInstanceUserSummaryList' },
)

export type ChannelMembershipForAppInstanceUserSummaryList = Static<
  typeof ChannelMembershipForAppInstanceUserSummaryListSchema
>

export const ListChannelMembershipsForAppInstanceUserResponseSchema = Type.Object(
  {
    ChannelMemberships: Type.Optional(
      Type.Intersect([
        ChannelMembershipForAppInstanceUserSummaryListSchema,
        Type.Any({ description: 'The information for the requested channel memberships.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested users are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelMembershipsForAppInstanceUserResponse' },
)

export type ListChannelMembershipsForAppInstanceUserResponse = Static<
  typeof ListChannelMembershipsForAppInstanceUserResponseSchema
>

export const ChannelMessageSummarySchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([MessageIdSchema, Type.Any({ description: 'The ID of the message.' })]),
    ),
    Content: Type.Optional(
      Type.Intersect([ContentSchema, Type.Any({ description: 'The content of the message.' })]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([MetadataSchema, Type.Any({ description: 'The metadata of the message.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([ChannelMessageTypeSchema, Type.Any({ description: 'The type of message.' })]),
    ),
    CreatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the message summary was created.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a message was last updated.' }),
      ]),
    ),
    LastEditedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which a message was last edited.' }),
      ]),
    ),
    Sender: Type.Optional(
      Type.Intersect([IdentitySchema, Type.Any({ description: 'The message sender.' })]),
    ),
    Redacted: Type.Optional(
      Type.Intersect([
        NonNullableBooleanSchema,
        Type.Any({ description: 'Indicates whether a message was redacted.' }),
      ]),
    ),
  },
  {
    ref: 'ChannelMessageSummary',
    description: 'Summary of the messages in a <code>Channel</code>.',
  },
)

export type ChannelMessageSummary = Static<typeof ChannelMessageSummarySchema>

export const ChannelMessageSummaryListSchema = Type.Array(ChannelMessageSummarySchema, {
  ref: 'ChannelMessageSummaryList',
})

export type ChannelMessageSummaryList = Static<typeof ChannelMessageSummaryListSchema>

export const ListChannelMessagesResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the channel containing the requested messages.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested messages are returned.',
        }),
      ]),
    ),
    ChannelMessages: Type.Optional(
      Type.Intersect([
        ChannelMessageSummaryListSchema,
        Type.Any({ description: 'The information about, and content of, each requested message.' }),
      ]),
    ),
  },
  { ref: 'ListChannelMessagesResponse' },
)

export type ListChannelMessagesResponse = Static<typeof ListChannelMessagesResponseSchema>

export const ChannelModeratorSummarySchema = Type.Object(
  {
    Moderator: Type.Optional(
      Type.Intersect([IdentitySchema, Type.Any({ description: 'The data for a moderator.' })]),
    ),
  },
  {
    ref: 'ChannelModeratorSummary',
    description: 'Summary of the details of a <code>ChannelModerator</code>.',
  },
)

export type ChannelModeratorSummary = Static<typeof ChannelModeratorSummarySchema>

export const ChannelModeratorSummaryListSchema = Type.Array(ChannelModeratorSummarySchema, {
  ref: 'ChannelModeratorSummaryList',
})

export type ChannelModeratorSummaryList = Static<typeof ChannelModeratorSummaryListSchema>

export const ListChannelModeratorsResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token passed by previous API calls until all requested moderators are returned.',
        }),
      ]),
    ),
    ChannelModerators: Type.Optional(
      Type.Intersect([
        ChannelModeratorSummaryListSchema,
        Type.Any({ description: 'The information about and names of each moderator.' }),
      ]),
    ),
  },
  { ref: 'ListChannelModeratorsResponse' },
)

export type ListChannelModeratorsResponse = Static<typeof ListChannelModeratorsResponseSchema>

export const ChannelSummaryListSchema = Type.Array(ChannelSummarySchema, {
  ref: 'ChannelSummaryList',
})

export type ChannelSummaryList = Static<typeof ChannelSummaryListSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        ChannelSummaryListSchema,
        Type.Any({ description: 'The information about each channel.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned from previous API requests until the number of channels is reached.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const ChannelModeratedByAppInstanceUserSummaryListSchema = Type.Array(
  ChannelModeratedByAppInstanceUserSummarySchema,
  { ref: 'ChannelModeratedByAppInstanceUserSummaryList' },
)

export type ChannelModeratedByAppInstanceUserSummaryList = Static<
  typeof ChannelModeratedByAppInstanceUserSummaryListSchema
>

export const ListChannelsModeratedByAppInstanceUserResponseSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        ChannelModeratedByAppInstanceUserSummaryListSchema,
        Type.Any({ description: 'The moderated channels in the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned from previous API requests until the number of channels moderated by the user is reached.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsModeratedByAppInstanceUserResponse' },
)

export type ListChannelsModeratedByAppInstanceUserResponse = Static<
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema
>

export const MediaCapturePipelineListSchema = Type.Array(MediaCapturePipelineSchema, {
  ref: 'MediaCapturePipelineList',
})

export type MediaCapturePipelineList = Static<typeof MediaCapturePipelineListSchema>

export const ListMediaCapturePipelinesResponseSchema = Type.Object(
  {
    MediaCapturePipelines: Type.Optional(
      Type.Intersect([
        MediaCapturePipelineListSchema,
        Type.Any({ description: 'The media capture pipeline objects in the list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token used to retrieve the next page of results. ' }),
      ]),
    ),
  },
  { ref: 'ListMediaCapturePipelinesResponse' },
)

export type ListMediaCapturePipelinesResponse = Static<
  typeof ListMediaCapturePipelinesResponseSchema
>

export const ListMeetingTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag key-value pairs.' })]),
    ),
  },
  { ref: 'ListMeetingTagsResponse' },
)

export type ListMeetingTagsResponse = Static<typeof ListMeetingTagsResponseSchema>

export const MeetingListSchema = Type.Array(MeetingSchema, { ref: 'MeetingList' })

export type MeetingList = Static<typeof MeetingListSchema>

export const ListMeetingsResponseSchema = Type.Object(
  {
    Meetings: Type.Optional(
      Type.Intersect([
        MeetingListSchema,
        Type.Any({ description: 'The Amazon Chime SDK meeting information.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListMeetingsResponse' },
)

export type ListMeetingsResponse = Static<typeof ListMeetingsResponseSchema>

export const PhoneNumberOrderListSchema = Type.Array(PhoneNumberOrderSchema, {
  ref: 'PhoneNumberOrderList',
})

export type PhoneNumberOrderList = Static<typeof PhoneNumberOrderListSchema>

export const ListPhoneNumberOrdersResponseSchema = Type.Object(
  {
    PhoneNumberOrders: Type.Optional(
      Type.Intersect([
        PhoneNumberOrderListSchema,
        Type.Any({ description: 'The phone number order details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListPhoneNumberOrdersResponse' },
)

export type ListPhoneNumberOrdersResponse = Static<typeof ListPhoneNumberOrdersResponseSchema>

export const PhoneNumberListSchema = Type.Array(PhoneNumberSchema, { ref: 'PhoneNumberList' })

export type PhoneNumberList = Static<typeof PhoneNumberListSchema>

export const ListPhoneNumbersResponseSchema = Type.Object(
  {
    PhoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumberListSchema,
        Type.Any({ description: 'The phone number details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListPhoneNumbersResponse' },
)

export type ListPhoneNumbersResponse = Static<typeof ListPhoneNumbersResponseSchema>

export const ProxySessionsSchema = Type.Array(ProxySessionSchema, { ref: 'ProxySessions' })

export type ProxySessions = Static<typeof ProxySessionsSchema>

export const NextTokenStringSchema = Type.String({ ref: 'NextTokenString', maxLength: 65535 })

export type NextTokenString = Static<typeof NextTokenStringSchema>

export const ListProxySessionsResponseSchema = Type.Object(
  {
    ProxySessions: Type.Optional(
      Type.Intersect([
        ProxySessionsSchema,
        Type.Any({ description: 'The proxy session details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListProxySessionsResponse' },
)

export type ListProxySessionsResponse = Static<typeof ListProxySessionsResponseSchema>

export const RoomMembershipListSchema = Type.Array(RoomMembershipSchema, {
  ref: 'RoomMembershipList',
})

export type RoomMembershipList = Static<typeof RoomMembershipListSchema>

export const ListRoomMembershipsResponseSchema = Type.Object(
  {
    RoomMemberships: Type.Optional(
      Type.Intersect([
        RoomMembershipListSchema,
        Type.Any({ description: 'The room membership details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListRoomMembershipsResponse' },
)

export type ListRoomMembershipsResponse = Static<typeof ListRoomMembershipsResponseSchema>

export const RoomListSchema = Type.Array(RoomSchema, { ref: 'RoomList' })

export type RoomList = Static<typeof RoomListSchema>

export const ListRoomsResponseSchema = Type.Object(
  {
    Rooms: Type.Optional(
      Type.Intersect([RoomListSchema, Type.Any({ description: 'The room details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListRoomsResponse' },
)

export type ListRoomsResponse = Static<typeof ListRoomsResponseSchema>

export const SipMediaApplicationListSchema = Type.Array(SipMediaApplicationSchema, {
  ref: 'SipMediaApplicationList',
})

export type SipMediaApplicationList = Static<typeof SipMediaApplicationListSchema>

export const ListSipMediaApplicationsResponseSchema = Type.Object(
  {
    SipMediaApplications: Type.Optional(
      Type.Intersect([
        SipMediaApplicationListSchema,
        Type.Any({ description: 'List of SIP media applications and application details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListSipMediaApplicationsResponse' },
)

export type ListSipMediaApplicationsResponse = Static<typeof ListSipMediaApplicationsResponseSchema>

export const SipRuleListSchema = Type.Array(SipRuleSchema, { ref: 'SipRuleList' })

export type SipRuleList = Static<typeof SipRuleListSchema>

export const ListSipRulesResponseSchema = Type.Object(
  {
    SipRules: Type.Optional(
      Type.Intersect([
        SipRuleListSchema,
        Type.Any({ description: 'List of SIP rules and rule details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListSipRulesResponse' },
)

export type ListSipRulesResponse = Static<typeof ListSipRulesResponseSchema>

export const PhoneNumberTypeListSchema = Type.Array(PhoneNumberTypeSchema, {
  ref: 'PhoneNumberTypeList',
})

export type PhoneNumberTypeList = Static<typeof PhoneNumberTypeListSchema>

export const PhoneNumberCountrySchema = Type.Object(
  {
    CountryCode: Type.Optional(
      Type.Intersect([
        Alpha2CountryCodeSchema,
        Type.Any({ description: 'The phone number country code. Format: ISO 3166-1 alpha-2.' }),
      ]),
    ),
    SupportedPhoneNumberTypes: Type.Optional(
      Type.Intersect([
        PhoneNumberTypeListSchema,
        Type.Any({ description: 'The supported phone number types. ' }),
      ]),
    ),
  },
  { ref: 'PhoneNumberCountry', description: 'The phone number country.' },
)

export type PhoneNumberCountry = Static<typeof PhoneNumberCountrySchema>

export const PhoneNumberCountriesListSchema = Type.Array(PhoneNumberCountrySchema, {
  ref: 'PhoneNumberCountriesList',
})

export type PhoneNumberCountriesList = Static<typeof PhoneNumberCountriesListSchema>

export const ListSupportedPhoneNumberCountriesResponseSchema = Type.Object(
  {
    PhoneNumberCountries: Type.Optional(
      Type.Intersect([
        PhoneNumberCountriesListSchema,
        Type.Any({ description: 'The supported phone number countries.' }),
      ]),
    ),
  },
  { ref: 'ListSupportedPhoneNumberCountriesResponse' },
)

export type ListSupportedPhoneNumberCountriesResponse = Static<
  typeof ListSupportedPhoneNumberCountriesResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag-key value pairs.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({ description: 'List of users and user details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const VoiceConnectorGroupListSchema = Type.Array(VoiceConnectorGroupSchema, {
  ref: 'VoiceConnectorGroupList',
})

export type VoiceConnectorGroupList = Static<typeof VoiceConnectorGroupListSchema>

export const ListVoiceConnectorGroupsResponseSchema = Type.Object(
  {
    VoiceConnectorGroups: Type.Optional(
      Type.Intersect([
        VoiceConnectorGroupListSchema,
        Type.Any({ description: 'The details of the Amazon Chime Voice Connector groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListVoiceConnectorGroupsResponse' },
)

export type ListVoiceConnectorGroupsResponse = Static<typeof ListVoiceConnectorGroupsResponseSchema>

export const SensitiveStringListSchema = Type.Array(SensitiveStringSchema, {
  ref: 'SensitiveStringList',
})

export type SensitiveStringList = Static<typeof SensitiveStringListSchema>

export const ListVoiceConnectorTerminationCredentialsResponseSchema = Type.Object(
  {
    Usernames: Type.Optional(
      Type.Intersect([
        SensitiveStringListSchema,
        Type.Any({ description: 'A list of user names.' }),
      ]),
    ),
  },
  { ref: 'ListVoiceConnectorTerminationCredentialsResponse' },
)

export type ListVoiceConnectorTerminationCredentialsResponse = Static<
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema
>

export const VoiceConnectorListSchema = Type.Array(VoiceConnectorSchema, {
  ref: 'VoiceConnectorList',
})

export type VoiceConnectorList = Static<typeof VoiceConnectorListSchema>

export const ListVoiceConnectorsResponseSchema = Type.Object(
  {
    VoiceConnectors: Type.Optional(
      Type.Intersect([
        VoiceConnectorListSchema,
        Type.Any({ description: 'The details of the Amazon Chime Voice Connectors.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListVoiceConnectorsResponse' },
)

export type ListVoiceConnectorsResponse = Static<typeof ListVoiceConnectorsResponseSchema>

export const LogoutUserResponseSchema = Type.Object({}, { ref: 'LogoutUserResponse' })

export type LogoutUserResponse = Static<typeof LogoutUserResponseSchema>

export const PutAppInstanceRetentionSettingsResponseSchema = Type.Object(
  {
    AppInstanceRetentionSettings: Type.Optional(
      Type.Intersect([
        AppInstanceRetentionSettingsSchema,
        Type.Any({ description: 'The time in days to retain data. Data type: number.' }),
      ]),
    ),
    InitiateDeletionTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the API deletes data.' }),
      ]),
    ),
  },
  { ref: 'PutAppInstanceRetentionSettingsResponse' },
)

export type PutAppInstanceRetentionSettingsResponse = Static<
  typeof PutAppInstanceRetentionSettingsResponseSchema
>

export const PutAppInstanceStreamingConfigurationsResponseSchema = Type.Object(
  {
    AppInstanceStreamingConfigurations: Type.Optional(
      Type.Intersect([
        AppInstanceStreamingConfigurationListSchema,
        Type.Any({ description: 'The streaming configurations of an <code>AppInstance</code>.' }),
      ]),
    ),
  },
  { ref: 'PutAppInstanceStreamingConfigurationsResponse' },
)

export type PutAppInstanceStreamingConfigurationsResponse = Static<
  typeof PutAppInstanceStreamingConfigurationsResponseSchema
>

export const PutEventsConfigurationResponseSchema = Type.Object(
  {
    EventsConfiguration: Type.Optional(
      Type.Intersect([
        EventsConfigurationSchema,
        Type.Any({
          description:
            'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
        }),
      ]),
    ),
  },
  { ref: 'PutEventsConfigurationResponse' },
)

export type PutEventsConfigurationResponse = Static<typeof PutEventsConfigurationResponseSchema>

export const PutRetentionSettingsResponseSchema = Type.Object(
  {
    RetentionSettings: Type.Optional(
      Type.Intersect([
        RetentionSettingsSchema,
        Type.Any({ description: 'The retention settings.' }),
      ]),
    ),
    InitiateDeletionTimestamp: Type.Optional(
      Type.Intersect([
        Iso8601TimestampSchema,
        Type.Any({
          description:
            'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
        }),
      ]),
    ),
  },
  { ref: 'PutRetentionSettingsResponse' },
)

export type PutRetentionSettingsResponse = Static<typeof PutRetentionSettingsResponseSchema>

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = Type.Object(
  {
    SipMediaApplicationLoggingConfiguration: Type.Optional(
      Type.Intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        Type.Any({ description: 'The logging configuration of the SIP media application.' }),
      ]),
    ),
  },
  { ref: 'PutSipMediaApplicationLoggingConfigurationResponse' },
)

export type PutSipMediaApplicationLoggingConfigurationResponse = Static<
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = Type.Object(
  {
    EmergencyCallingConfiguration: Type.Optional(
      Type.Intersect([
        EmergencyCallingConfigurationSchema,
        Type.Any({ description: 'The emergency calling configuration details.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorEmergencyCallingConfigurationResponse' },
)

export type PutVoiceConnectorEmergencyCallingConfigurationResponse = Static<
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema
>

export const PutVoiceConnectorLoggingConfigurationResponseSchema = Type.Object(
  {
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({ description: 'The updated logging configuration details.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorLoggingConfigurationResponse' },
)

export type PutVoiceConnectorLoggingConfigurationResponse = Static<
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema
>

export const PutVoiceConnectorOriginationResponseSchema = Type.Object(
  {
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({ description: 'The updated origination setting details.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorOriginationResponse' },
)

export type PutVoiceConnectorOriginationResponse = Static<
  typeof PutVoiceConnectorOriginationResponseSchema
>

export const PutVoiceConnectorProxyResponseSchema = Type.Object(
  {
    Proxy: Type.Optional(
      Type.Intersect([ProxySchema, Type.Any({ description: 'The proxy configuration details.' })]),
    ),
  },
  { ref: 'PutVoiceConnectorProxyResponse' },
)

export type PutVoiceConnectorProxyResponse = Static<typeof PutVoiceConnectorProxyResponseSchema>

export const PutVoiceConnectorStreamingConfigurationResponseSchema = Type.Object(
  {
    StreamingConfiguration: Type.Optional(
      Type.Intersect([
        StreamingConfigurationSchema,
        Type.Any({ description: 'The updated streaming configuration details.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorStreamingConfigurationResponse' },
)

export type PutVoiceConnectorStreamingConfigurationResponse = Static<
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema
>

export const PutVoiceConnectorTerminationResponseSchema = Type.Object(
  {
    Termination: Type.Optional(
      Type.Intersect([
        TerminationSchema,
        Type.Any({ description: 'The updated termination setting details.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorTerminationResponse' },
)

export type PutVoiceConnectorTerminationResponse = Static<
  typeof PutVoiceConnectorTerminationResponseSchema
>

export const CredentialSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The RFC2617 compliant user name associated with the SIP credentials, in US-ASCII format.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The RFC2617 compliant password associated with the SIP credentials, in US-ASCII format.',
        }),
      ]),
    ),
  },
  {
    ref: 'Credential',
    description:
      'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
  },
)

export type Credential = Static<typeof CredentialSchema>

export const RedactChannelMessageResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({
          description: 'The ARN of the channel containing the messages that you want to redact.',
        }),
      ]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'The ID of the message being redacted.' }),
      ]),
    ),
  },
  { ref: 'RedactChannelMessageResponse' },
)

export type RedactChannelMessageResponse = Static<typeof RedactChannelMessageResponseSchema>

export const RedactConversationMessageResponseSchema = Type.Object(
  {},
  { ref: 'RedactConversationMessageResponse' },
)

export type RedactConversationMessageResponse = Static<
  typeof RedactConversationMessageResponseSchema
>

export const RedactRoomMessageResponseSchema = Type.Object({}, { ref: 'RedactRoomMessageResponse' })

export type RedactRoomMessageResponse = Static<typeof RedactRoomMessageResponseSchema>

export const RegenerateSecurityTokenResponseSchema = Type.Object(
  {
    Bot: Type.Optional(
      Type.Intersect([
        BotSchema,
        Type.Any({
          description:
            'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
        }),
      ]),
    ),
  },
  { ref: 'RegenerateSecurityTokenResponse' },
)

export type RegenerateSecurityTokenResponse = Static<typeof RegenerateSecurityTokenResponseSchema>

export const ResetPersonalPINResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'The user details and new personal meeting PIN.' }),
      ]),
    ),
  },
  { ref: 'ResetPersonalPINResponse' },
)

export type ResetPersonalPINResponse = Static<typeof ResetPersonalPINResponseSchema>

export const RestorePhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([PhoneNumberSchema, Type.Any({ description: 'The phone number details.' })]),
    ),
  },
  { ref: 'RestorePhoneNumberResponse' },
)

export type RestorePhoneNumberResponse = Static<typeof RestorePhoneNumberResponseSchema>

export const E164PhoneNumberListSchema = Type.Array(E164PhoneNumberSchema, {
  ref: 'E164PhoneNumberList',
})

export type E164PhoneNumberList = Static<typeof E164PhoneNumberListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = Type.Object(
  {
    E164PhoneNumbers: Type.Optional(
      Type.Intersect([
        E164PhoneNumberListSchema,
        Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token used to retrieve the next page of search results.' }),
      ]),
    ),
  },
  { ref: 'SearchAvailablePhoneNumbersResponse' },
)

export type SearchAvailablePhoneNumbersResponse = Static<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const SendChannelMessageResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'The ID string assigned to each message.' }),
      ]),
    ),
  },
  { ref: 'SendChannelMessageResponse' },
)

export type SendChannelMessageResponse = Static<typeof SendChannelMessageResponseSchema>

export const StartMeetingTranscriptionResponseSchema = Type.Object(
  {},
  { ref: 'StartMeetingTranscriptionResponse' },
)

export type StartMeetingTranscriptionResponse = Static<
  typeof StartMeetingTranscriptionResponseSchema
>

export const TranscribeLanguageCodeSchema = Type.Union(
  [
    Type.Literal('en-US'),
    Type.Literal('en-GB'),
    Type.Literal('es-US'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('en-AU'),
    Type.Literal('it-IT'),
    Type.Literal('de-DE'),
    Type.Literal('pt-BR'),
    Type.Literal('ja-JP'),
    Type.Literal('ko-KR'),
    Type.Literal('zh-CN'),
    Type.Literal('th-TH'),
    Type.Literal('hi-IN'),
  ],
  { ref: 'TranscribeLanguageCode' },
)

export type TranscribeLanguageCode = Static<typeof TranscribeLanguageCodeSchema>

export const TranscribeVocabularyFilterMethodSchema = Type.Union(
  [Type.Literal('remove'), Type.Literal('mask'), Type.Literal('tag')],
  { ref: 'TranscribeVocabularyFilterMethod' },
)

export type TranscribeVocabularyFilterMethod = Static<typeof TranscribeVocabularyFilterMethodSchema>

export const TranscribeRegionSchema = Type.Union(
  [
    Type.Literal('us-east-2'),
    Type.Literal('us-east-1'),
    Type.Literal('us-west-2'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ca-central-1'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('sa-east-1'),
    Type.Literal('auto'),
  ],
  { ref: 'TranscribeRegion' },
)

export type TranscribeRegion = Static<typeof TranscribeRegionSchema>

export const TranscribePartialResultsStabilitySchema = Type.Union(
  [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
  { ref: 'TranscribePartialResultsStability' },
)

export type TranscribePartialResultsStability = Static<
  typeof TranscribePartialResultsStabilitySchema
>

export const TranscribeContentIdentificationTypeSchema = Type.Literal('PII', {
  ref: 'TranscribeContentIdentificationType',
})

export type TranscribeContentIdentificationType = Static<
  typeof TranscribeContentIdentificationTypeSchema
>

export const TranscribeContentRedactionTypeSchema = Type.Literal('PII', {
  ref: 'TranscribeContentRedactionType',
})

export type TranscribeContentRedactionType = Static<typeof TranscribeContentRedactionTypeSchema>

export const TranscribePiiEntityTypesSchema = Type.String({
  ref: 'TranscribePiiEntityTypes',
  pattern: '^[A-Z_, ]+',
  minLength: 1,
  maxLength: 300,
})

export type TranscribePiiEntityTypes = Static<typeof TranscribePiiEntityTypesSchema>

export const TranscribeLanguageModelNameSchema = Type.String({
  ref: 'TranscribeLanguageModelName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type TranscribeLanguageModelName = Static<typeof TranscribeLanguageModelNameSchema>

export const TranscribeLanguageOptionsSchema = Type.String({
  ref: 'TranscribeLanguageOptions',
  pattern: '^[a-zA-Z-,]+',
  minLength: 1,
  maxLength: 200,
})

export type TranscribeLanguageOptions = Static<typeof TranscribeLanguageOptionsSchema>

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = Type.String({
  ref: 'TranscribeVocabularyNamesOrFilterNamesString',
  pattern: '^[a-zA-Z0-9,-._]+',
  minLength: 1,
  maxLength: 3000,
})

export type TranscribeVocabularyNamesOrFilterNamesString = Static<
  typeof TranscribeVocabularyNamesOrFilterNamesStringSchema
>

export const EngineTranscribeSettingsSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        TranscribeLanguageCodeSchema,
        Type.Any({
          description:
            "<p>Specify the language code that represents the language spoken.</p> <p>If you're unsure of the language spoken in your audio, consider using <code>IdentifyLanguage</code> to enable automatic language identification.</p>",
        }),
      ]),
    ),
    VocabularyFilterMethod: Type.Optional(
      Type.Intersect([
        TranscribeVocabularyFilterMethodSchema,
        Type.Any({
          description:
            '<p>Specify how you want your vocabulary filter applied to your transcript.</p> <p> To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
        }),
      ]),
    ),
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specify the name of the custom vocabulary filter that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive. </p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more vocabulary filters with your transcription, use the <code>VocabularyFilterNames</code> parameter instead.</p>',
        }),
      ]),
    ),
    VocabularyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specify the name of the custom vocabulary that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more custom vocabularies with your transcription, use the <code>VocabularyNames</code> parameter instead.</p>',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        TranscribeRegionSchema,
        Type.Any({
          description:
            '<p>The AWS Region in which to use Amazon Transcribe.</p> <p>If you don\'t specify a Region, then the <code>MediaRegion</code> parameter of the <a href="https://docs.aws.amazon.com/chime-sdk/latest/APIReference/API_meeting-chime_CreateMeeting.html">CreateMeeting.html</a> API will be used. However, if Amazon Transcribe is not available in the <code>MediaRegion</code>, then a TranscriptFailed event is sent.</p> <p>Use <code>auto</code> to use Amazon Transcribe in a Region near the meeting’s <code>MediaRegion</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/transcription-options.html#choose-region">Choosing a transcription Region</a> in the <i>Amazon Chime SDK Developer Guide</i>.</p>',
        }),
      ]),
    ),
    EnablePartialResultsStabilization: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables partial result stabilization for your transcription. Partial result stabilization can reduce latency in your output, but may impact accuracy.',
        }),
      ]),
    ),
    PartialResultsStability: Type.Optional(
      Type.Intersect([
        TranscribePartialResultsStabilitySchema,
        Type.Any({
          description:
            '<p>Specify the level of stability to use when you enable partial results stabilization (<code>EnablePartialResultsStabilization</code>).</p> <p>Low stability provides the highest accuracy. High stability transcribes faster, but with slightly lower accuracy.</p>',
        }),
      ]),
    ),
    ContentIdentificationType: Type.Optional(
      Type.Intersect([
        TranscribeContentIdentificationTypeSchema,
        Type.Any({
          description:
            "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
        }),
      ]),
    ),
    ContentRedactionType: Type.Optional(
      Type.Intersect([
        TranscribeContentRedactionTypeSchema,
        Type.Any({
          description:
            "<p>Content redaction is performed at the segment level. If you don't include <code>PiiEntityTypes</code>, all PII is redacted.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
        }),
      ]),
    ),
    PiiEntityTypes: Type.Optional(
      Type.Intersect([
        TranscribePiiEntityTypesSchema,
        Type.Any({
          description:
            "<p>Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.</p> <p>Values must be comma-separated and can include: <code>ADDRESS</code>, <code>BANK_ACCOUNT_NUMBER</code>, <code>BANK_ROUTING</code>, <code>CREDIT_DEBIT_CVV</code>, <code>CREDIT_DEBIT_EXPIRY</code> <code>CREDIT_DEBIT_NUMBER</code>, <code>EMAIL</code>,<code>NAME</code>, <code>PHONE</code>, <code>PIN</code>, <code>SSN</code>, or <code>ALL</code>.</p> <p>Note that if you include <code>PiiEntityTypes</code>, you must also include <code>ContentIdentificationType</code> or <code>ContentRedactionType</code>.</p> <p>If you include <code>ContentRedactionType</code> or <code>ContentIdentificationType</code>, but do not include <code>PiiEntityTypes</code>, all PII is redacted or identified.</p>",
        }),
      ]),
    ),
    LanguageModelName: Type.Optional(
      Type.Intersect([
        TranscribeLanguageModelNameSchema,
        Type.Any({
          description:
            "<p>Specify the name of the custom language model that you want to use when processing your transcription. Note that language model names are case sensitive.</p> <p>The language of the specified language model must match the language code. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>If you use Amazon Transcribe in multiple Regions, the custom language model must be available in Amazon Transcribe in each Region.</p>",
        }),
      ]),
    ),
    IdentifyLanguage: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Enables automatic language identification for your transcription.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally use <code>LanguageOptions</code> to include a list of language codes that you think may be present in your audio stream. Including language options can improve transcription accuracy.</p> <p>You can also use <code>PreferredLanguage</code> to include a preferred language. Doing so can help Amazon Transcribe identify the language faster.</p> <p>You must include either <code>LanguageCode</code> or <code>IdentifyLanguage</code>.</p> <p>Language identification can't be combined with custom language models or redaction.</p>",
        }),
      ]),
    ),
    LanguageOptions: Type.Optional(
      Type.Intersect([
        TranscribeLanguageOptionsSchema,
        Type.Any({
          description:
            "<p>Specify two or more language codes that represent the languages you think may be present in your media; including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>If you include <code>LanguageOptions</code>, you must also include <code>IdentifyLanguage</code>.</p> <important> <p>You can only include one language dialect per language. For example, you cannot include <code>en-US</code> and <code>en-AU</code>.</p> </important>",
        }),
      ]),
    ),
    PreferredLanguage: Type.Optional(
      Type.Intersect([
        TranscribeLanguageCodeSchema,
        Type.Any({
          description:
            '<p>Specify a preferred language from the subset of languages codes you specified in <code>LanguageOptions</code>.</p> <p>You can only use this parameter if you include <code>IdentifyLanguage</code> and <code>LanguageOptions</code>.</p>',
        }),
      ]),
    ),
    VocabularyNames: Type.Optional(
      Type.Intersect([
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        Type.Any({
          description:
            "<p>Specify the names of the custom vocabularies that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you don't include <code>IdentifyLanguage</code> and want to use a custom vocabulary with your transcription, use the <code>VocabularyName</code> parameter instead.</p>",
        }),
      ]),
    ),
    VocabularyFilterNames: Type.Optional(
      Type.Intersect([
        TranscribeVocabularyNamesOrFilterNamesStringSchema,
        Type.Any({
          description:
            "<p>Specify the names of the custom vocabulary filters that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p> If you're <i>not</i> including <code>IdentifyLanguage</code> and want to use a custom vocabulary filter with your transcription, use the <code>VocabularyFilterName</code> parameter instead.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'EngineTranscribeSettings',
    description:
      '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
  },
)

export type EngineTranscribeSettings = Static<typeof EngineTranscribeSettingsSchema>

export const TranscribeMedicalLanguageCodeSchema = Type.Literal('en-US', {
  ref: 'TranscribeMedicalLanguageCode',
})

export type TranscribeMedicalLanguageCode = Static<typeof TranscribeMedicalLanguageCodeSchema>

export const TranscribeMedicalSpecialtySchema = Type.Union(
  [
    Type.Literal('PRIMARYCARE'),
    Type.Literal('CARDIOLOGY'),
    Type.Literal('NEUROLOGY'),
    Type.Literal('ONCOLOGY'),
    Type.Literal('RADIOLOGY'),
    Type.Literal('UROLOGY'),
  ],
  { ref: 'TranscribeMedicalSpecialty' },
)

export type TranscribeMedicalSpecialty = Static<typeof TranscribeMedicalSpecialtySchema>

export const TranscribeMedicalTypeSchema = Type.Union(
  [Type.Literal('CONVERSATION'), Type.Literal('DICTATION')],
  { ref: 'TranscribeMedicalType' },
)

export type TranscribeMedicalType = Static<typeof TranscribeMedicalTypeSchema>

export const TranscribeMedicalRegionSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-2'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ca-central-1'),
    Type.Literal('eu-west-1'),
    Type.Literal('auto'),
  ],
  { ref: 'TranscribeMedicalRegion' },
)

export type TranscribeMedicalRegion = Static<typeof TranscribeMedicalRegionSchema>

export const TranscribeMedicalContentIdentificationTypeSchema = Type.Literal('PHI', {
  ref: 'TranscribeMedicalContentIdentificationType',
})

export type TranscribeMedicalContentIdentificationType = Static<
  typeof TranscribeMedicalContentIdentificationTypeSchema
>

export const EngineTranscribeMedicalSettingsSchema = Type.Object(
  {
    LanguageCode: Type.Intersect([
      TranscribeMedicalLanguageCodeSchema,
      Type.Any({
        description: 'The language code specified for the Amazon Transcribe Medical engine.',
      }),
    ]),
    Specialty: Type.Intersect([
      TranscribeMedicalSpecialtySchema,
      Type.Any({
        description: 'The specialty specified for the Amazon Transcribe Medical engine.',
      }),
    ]),
    Type: Type.Intersect([
      TranscribeMedicalTypeSchema,
      Type.Any({ description: 'The type of transcription.' }),
    ]),
    VocabularyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the vocabulary passed to Amazon Transcribe Medical.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        TranscribeMedicalRegionSchema,
        Type.Any({
          description:
            "The AWS Region passed to Amazon Transcribe Medical. If you don't specify a Region, Amazon Chime uses the meeting's Region.",
        }),
      ]),
    ),
    ContentIdentificationType: Type.Optional(
      Type.Intersect([
        TranscribeMedicalContentIdentificationTypeSchema,
        Type.Any({
          description:
            "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'EngineTranscribeMedicalSettings',
    description: 'Settings specific to the Amazon Transcribe Medical engine.',
  },
)

export type EngineTranscribeMedicalSettings = Static<typeof EngineTranscribeMedicalSettingsSchema>

export const StopMeetingTranscriptionResponseSchema = Type.Object(
  {},
  { ref: 'StopMeetingTranscriptionResponse' },
)

export type StopMeetingTranscriptionResponse = Static<typeof StopMeetingTranscriptionResponseSchema>

export const UpdateAccountResponseSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({ description: 'The updated Amazon Chime account details.' }),
      ]),
    ),
  },
  { ref: 'UpdateAccountResponse' },
)

export type UpdateAccountResponse = Static<typeof UpdateAccountResponseSchema>

export const UpdateAccountSettingsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAccountSettingsResponse' },
)

export type UpdateAccountSettingsResponse = Static<typeof UpdateAccountSettingsResponseSchema>

export const UpdateAppInstanceResponseSchema = Type.Object(
  {
    AppInstanceArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstance</code>. ' }),
      ]),
    ),
  },
  { ref: 'UpdateAppInstanceResponse' },
)

export type UpdateAppInstanceResponse = Static<typeof UpdateAppInstanceResponseSchema>

export const UpdateAppInstanceUserResponseSchema = Type.Object(
  {
    AppInstanceUserArn: Type.Optional(
      Type.Intersect([
        ChimeArnSchema,
        Type.Any({ description: 'The ARN of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
  },
  { ref: 'UpdateAppInstanceUserResponse' },
)

export type UpdateAppInstanceUserResponse = Static<typeof UpdateAppInstanceUserResponseSchema>

export const UpdateBotResponseSchema = Type.Object(
  {
    Bot: Type.Optional(
      Type.Intersect([BotSchema, Type.Any({ description: 'The updated bot details.' })]),
    ),
  },
  { ref: 'UpdateBotResponse' },
)

export type UpdateBotResponse = Static<typeof UpdateBotResponseSchema>

export const UpdateChannelResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
  },
  { ref: 'UpdateChannelResponse' },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateChannelMessageResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'The ID string of the message being updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateChannelMessageResponse' },
)

export type UpdateChannelMessageResponse = Static<typeof UpdateChannelMessageResponseSchema>

export const UpdateChannelReadMarkerResponseSchema = Type.Object(
  {
    ChannelArn: Type.Optional(
      Type.Intersect([ChimeArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
  },
  { ref: 'UpdateChannelReadMarkerResponse' },
)

export type UpdateChannelReadMarkerResponse = Static<typeof UpdateChannelReadMarkerResponseSchema>

export const UpdatePhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({ description: 'The updated phone number details.' }),
      ]),
    ),
  },
  { ref: 'UpdatePhoneNumberResponse' },
)

export type UpdatePhoneNumberResponse = Static<typeof UpdatePhoneNumberResponseSchema>

export const UpdateProxySessionResponseSchema = Type.Object(
  {
    ProxySession: Type.Optional(
      Type.Intersect([ProxySessionSchema, Type.Any({ description: 'The proxy session details.' })]),
    ),
  },
  { ref: 'UpdateProxySessionResponse' },
)

export type UpdateProxySessionResponse = Static<typeof UpdateProxySessionResponseSchema>

export const UpdateRoomResponseSchema = Type.Object(
  {
    Room: Type.Optional(
      Type.Intersect([RoomSchema, Type.Any({ description: 'The room details.' })]),
    ),
  },
  { ref: 'UpdateRoomResponse' },
)

export type UpdateRoomResponse = Static<typeof UpdateRoomResponseSchema>

export const UpdateRoomMembershipResponseSchema = Type.Object(
  {
    RoomMembership: Type.Optional(
      Type.Intersect([
        RoomMembershipSchema,
        Type.Any({ description: 'The room membership details.' }),
      ]),
    ),
  },
  { ref: 'UpdateRoomMembershipResponse' },
)

export type UpdateRoomMembershipResponse = Static<typeof UpdateRoomMembershipResponseSchema>

export const UpdateSipMediaApplicationResponseSchema = Type.Object(
  {
    SipMediaApplication: Type.Optional(
      Type.Intersect([
        SipMediaApplicationSchema,
        Type.Any({ description: 'The updated SIP media application details.' }),
      ]),
    ),
  },
  { ref: 'UpdateSipMediaApplicationResponse' },
)

export type UpdateSipMediaApplicationResponse = Static<
  typeof UpdateSipMediaApplicationResponseSchema
>

export const UpdateSipMediaApplicationCallResponseSchema = Type.Object(
  {
    SipMediaApplicationCall: Type.Optional(
      Type.Intersect([
        SipMediaApplicationCallSchema,
        Type.Any({ description: 'A <code>Call</code> instance for a SIP media application.' }),
      ]),
    ),
  },
  { ref: 'UpdateSipMediaApplicationCallResponse' },
)

export type UpdateSipMediaApplicationCallResponse = Static<
  typeof UpdateSipMediaApplicationCallResponseSchema
>

export const UpdateSipRuleResponseSchema = Type.Object(
  {
    SipRule: Type.Optional(
      Type.Intersect([SipRuleSchema, Type.Any({ description: 'Updated SIP rule details.' })]),
    ),
  },
  { ref: 'UpdateSipRuleResponse' },
)

export type UpdateSipRuleResponse = Static<typeof UpdateSipRuleResponseSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([UserSchema, Type.Any({ description: 'The updated user details.' })]),
    ),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const UpdateVoiceConnectorResponseSchema = Type.Object(
  {
    VoiceConnector: Type.Optional(
      Type.Intersect([
        VoiceConnectorSchema,
        Type.Any({ description: 'The updated Amazon Chime Voice Connector details.' }),
      ]),
    ),
  },
  { ref: 'UpdateVoiceConnectorResponse' },
)

export type UpdateVoiceConnectorResponse = Static<typeof UpdateVoiceConnectorResponseSchema>

export const UpdateVoiceConnectorGroupResponseSchema = Type.Object(
  {
    VoiceConnectorGroup: Type.Optional(
      Type.Intersect([
        VoiceConnectorGroupSchema,
        Type.Any({ description: 'The updated Amazon Chime Voice Connector group details.' }),
      ]),
    ),
  },
  { ref: 'UpdateVoiceConnectorGroupResponse' },
)

export type UpdateVoiceConnectorGroupResponse = Static<
  typeof UpdateVoiceConnectorGroupResponseSchema
>

export const ValidationResultSchema = Type.Integer({
  ref: 'ValidationResult',
  minimum: 0,
  maximum: 2,
})

export type ValidationResult = Static<typeof ValidationResultSchema>

export const SensitiveNonEmptyStringSchema = Type.String({
  ref: 'SensitiveNonEmptyString',
  pattern: '.*\\S.*',
})

export type SensitiveNonEmptyString = Static<typeof SensitiveNonEmptyStringSchema>

export const AddressSchema = Type.Object(
  {
    streetName: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The address street, such as <code>8th Avenue</code>.' }),
      ]),
    ),
    streetSuffix: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({
          description:
            'The address suffix, such as the <code>N</code> in <code>8th Avenue N</code>.',
        }),
      ]),
    ),
    postDirectional: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({
          description:
            'An address suffix location, such as the <code>S. Unit A</code> in <code>Central Park S. Unit A</code>.',
        }),
      ]),
    ),
    preDirectional: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({
          description:
            'An address prefix location, such as the <code>N</code> in <code>N. Third St.</code>.',
        }),
      ]),
    ),
    streetNumber: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The numeric portion of an address.' }),
      ]),
    ),
    city: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The city of an address.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The state of an address.' }),
      ]),
    ),
    postalCode: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The postal code of an address.' }),
      ]),
    ),
    postalCodePlus4: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The Zip + 4 or postal code + 4 of an address.' }),
      ]),
    ),
    country: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The country of an address. ' }),
      ]),
    ),
  },
  { ref: 'Address', description: 'A validated address.' },
)

export type Address = Static<typeof AddressSchema>

export const CandidateAddressSchema = Type.Object(
  {
    streetInfo: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The street information of a candidate address' }),
      ]),
    ),
    streetNumber: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The numeric portion of a candidate address.' }),
      ]),
    ),
    city: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The city of a candidate address.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The state of a candidate address.' }),
      ]),
    ),
    postalCode: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The postal code of a candidate address.' }),
      ]),
    ),
    postalCodePlus4: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The Zip + 4 or postal code + 4 of a candidate address.' }),
      ]),
    ),
    country: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The country of a candidate address.' }),
      ]),
    ),
  },
  { ref: 'CandidateAddress', description: 'A suggested address.' },
)

export type CandidateAddress = Static<typeof CandidateAddressSchema>

export const CandidateAddressListSchema = Type.Array(CandidateAddressSchema, {
  ref: 'CandidateAddressList',
})

export type CandidateAddressList = Static<typeof CandidateAddressListSchema>

export const ValidateE911AddressResponseSchema = Type.Object(
  {
    ValidationResult: Type.Optional(
      Type.Intersect([
        ValidationResultSchema,
        Type.Any({
          description:
            'Number indicating the result of address validation. <code>0</code> means the address was perfect as is and successfully validated. <code>1</code> means the address was corrected. <code>2</code> means the address sent was not close enough and was not validated.',
        }),
      ]),
    ),
    AddressExternalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID that represents the address.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The validated address.' })]),
    ),
    CandidateAddressList: Type.Optional(
      Type.Intersect([
        CandidateAddressListSchema,
        Type.Any({ description: 'The list of address suggestions.' }),
      ]),
    ),
  },
  { ref: 'ValidateE911AddressResponse' },
)

export type ValidateE911AddressResponse = Static<typeof ValidateE911AddressResponseSchema>

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 100,
})

export type AccountName = Static<typeof AccountNameSchema>

export const AssociatePhoneNumberWithUserRequestSchema = Type.Object(
  {
    E164PhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({ description: 'The phone number, in E.164 format.' }),
    ]),
  },
  { ref: 'AssociatePhoneNumberWithUserRequest' },
)

export type AssociatePhoneNumberWithUserRequest = Static<
  typeof AssociatePhoneNumberWithUserRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = Type.Object(
  {
    E164PhoneNumbers: Type.Intersect([
      E164PhoneNumberListSchema,
      Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
    ]),
    ForceAssociate: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        }),
      ]),
    ),
  },
  { ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupRequest' },
)

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequest = Static<
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema
>

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = Type.Object(
  {
    E164PhoneNumbers: Type.Intersect([
      E164PhoneNumberListSchema,
      Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
    ]),
    ForceAssociate: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        }),
      ]),
    ),
  },
  { ref: 'AssociatePhoneNumbersWithVoiceConnectorRequest' },
)

export type AssociatePhoneNumbersWithVoiceConnectorRequest = Static<
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema
>

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = Type.Object(
  {
    SigninDelegateGroups: Type.Intersect([
      SigninDelegateGroupListSchema,
      Type.Any({ description: 'The sign-in delegate groups.' }),
    ]),
  },
  { ref: 'AssociateSigninDelegateGroupsWithAccountRequest' },
)

export type AssociateSigninDelegateGroupsWithAccountRequest = Static<
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema
>

export const AttendeeTagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'AttendeeTagKeyList',
  minItems: 1,
  maxItems: 10,
})

export type AttendeeTagKeyList = Static<typeof AttendeeTagKeyListSchema>

export const CreateAttendeeRequestItemListSchema = Type.Array(CreateAttendeeRequestItemSchema, {
  ref: 'CreateAttendeeRequestItemList',
})

export type CreateAttendeeRequestItemList = Static<typeof CreateAttendeeRequestItemListSchema>

export const BatchCreateAttendeeRequestSchema = Type.Object(
  {
    Attendees: Type.Intersect([
      CreateAttendeeRequestItemListSchema,
      Type.Any({ description: 'The request containing the attendees to create.' }),
    ]),
  },
  { ref: 'BatchCreateAttendeeRequest' },
)

export type BatchCreateAttendeeRequest = Static<typeof BatchCreateAttendeeRequestSchema>

export const MemberArnsSchema = Type.Array(ChimeArnSchema, {
  ref: 'MemberArns',
  minItems: 1,
  maxItems: 100,
})

export type MemberArns = Static<typeof MemberArnsSchema>

export const BatchCreateChannelMembershipRequestSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ChannelMembershipTypeSchema,
        Type.Any({
          description:
            'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        }),
      ]),
    ),
    MemberArns: Type.Intersect([
      MemberArnsSchema,
      Type.Any({ description: 'The ARNs of the members you want to add to the channel.' }),
    ]),
  },
  { ref: 'BatchCreateChannelMembershipRequest' },
)

export type BatchCreateChannelMembershipRequest = Static<
  typeof BatchCreateChannelMembershipRequestSchema
>

export const MembershipItemListSchema = Type.Array(MembershipItemSchema, {
  ref: 'MembershipItemList',
  maxItems: 50,
})

export type MembershipItemList = Static<typeof MembershipItemListSchema>

export const BatchCreateRoomMembershipRequestSchema = Type.Object(
  {
    MembershipItemList: Type.Intersect([
      MembershipItemListSchema,
      Type.Any({ description: 'The list of membership items.' }),
    ]),
  },
  { ref: 'BatchCreateRoomMembershipRequest' },
)

export type BatchCreateRoomMembershipRequest = Static<typeof BatchCreateRoomMembershipRequestSchema>

export const NonEmptyStringListSchema = Type.Array(StringSchema, {
  ref: 'NonEmptyStringList',
  minItems: 1,
})

export type NonEmptyStringList = Static<typeof NonEmptyStringListSchema>

export const BatchDeletePhoneNumberRequestSchema = Type.Object(
  {
    PhoneNumberIds: Type.Intersect([
      NonEmptyStringListSchema,
      Type.Any({ description: 'List of phone number IDs.' }),
    ]),
  },
  { ref: 'BatchDeletePhoneNumberRequest' },
)

export type BatchDeletePhoneNumberRequest = Static<typeof BatchDeletePhoneNumberRequestSchema>

export const UserIdListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'UserIdList',
  maxItems: 50,
})

export type UserIdList = Static<typeof UserIdListSchema>

export const BatchSuspendUserRequestSchema = Type.Object(
  {
    UserIdList: Type.Intersect([
      UserIdListSchema,
      Type.Any({ description: 'The request containing the user IDs to suspend.' }),
    ]),
  },
  { ref: 'BatchSuspendUserRequest' },
)

export type BatchSuspendUserRequest = Static<typeof BatchSuspendUserRequestSchema>

export const BatchUnsuspendUserRequestSchema = Type.Object(
  {
    UserIdList: Type.Intersect([
      UserIdListSchema,
      Type.Any({ description: 'The request containing the user IDs to unsuspend.' }),
    ]),
  },
  { ref: 'BatchUnsuspendUserRequest' },
)

export type BatchUnsuspendUserRequest = Static<typeof BatchUnsuspendUserRequestSchema>

export const UpdatePhoneNumberRequestItemListSchema = Type.Array(
  UpdatePhoneNumberRequestItemSchema,
  { ref: 'UpdatePhoneNumberRequestItemList' },
)

export type UpdatePhoneNumberRequestItemList = Static<typeof UpdatePhoneNumberRequestItemListSchema>

export const BatchUpdatePhoneNumberRequestSchema = Type.Object(
  {
    UpdatePhoneNumberRequestItems: Type.Intersect([
      UpdatePhoneNumberRequestItemListSchema,
      Type.Any({
        description:
          'The request containing the phone number IDs and product types or calling names to update.',
      }),
    ]),
  },
  { ref: 'BatchUpdatePhoneNumberRequest' },
)

export type BatchUpdatePhoneNumberRequest = Static<typeof BatchUpdatePhoneNumberRequestSchema>

export const UpdateUserRequestItemListSchema = Type.Array(UpdateUserRequestItemSchema, {
  ref: 'UpdateUserRequestItemList',
  maxItems: 20,
})

export type UpdateUserRequestItemList = Static<typeof UpdateUserRequestItemListSchema>

export const BatchUpdateUserRequestSchema = Type.Object(
  {
    UpdateUserRequestItems: Type.Intersect([
      UpdateUserRequestItemListSchema,
      Type.Any({ description: 'The request containing the user IDs and details to update.' }),
    ]),
  },
  { ref: 'BatchUpdateUserRequest' },
)

export type BatchUpdateUserRequest = Static<typeof BatchUpdateUserRequestSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[-_a-zA-Z0-9]*',
  minLength: 2,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CountryListSchema = Type.Array(CountrySchema, {
  ref: 'CountryList',
  minItems: 1,
  maxItems: 100,
})

export type CountryList = Static<typeof CountryListSchema>

export const CreateAccountRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AccountNameSchema,
      Type.Any({ description: 'The name of the Amazon Chime account.' }),
    ]),
  },
  { ref: 'CreateAccountRequest' },
)

export type CreateAccountRequest = Static<typeof CreateAccountRequestSchema>

export const CreateAppInstanceAdminRequestSchema = Type.Object(
  {
    AppInstanceAdminArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({
        description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
      }),
    ]),
  },
  { ref: 'CreateAppInstanceAdminRequest' },
)

export type CreateAppInstanceAdminRequest = Static<typeof CreateAppInstanceAdminRequestSchema>

export const CreateAppInstanceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyResourceNameSchema,
      Type.Any({ description: 'The name of the <code>AppInstance</code>.' }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags assigned to the <code>AppInstance</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateAppInstanceRequest' },
)

export type CreateAppInstanceRequest = Static<typeof CreateAppInstanceRequestSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '[A-Za-z0-9]([A-Za-z0-9\\:\\-\\_\\.\\@]{0,62}[A-Za-z0-9])?',
  minLength: 1,
  maxLength: 64,
})

export type UserId = Static<typeof UserIdSchema>

export const CreateAppInstanceUserRequestSchema = Type.Object(
  {
    AppInstanceArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({ description: 'The ARN of the <code>AppInstance</code> request.' }),
    ]),
    AppInstanceUserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The user ID of the <code>AppInstance</code>.' }),
    ]),
    Name: Type.Intersect([UserNameSchema, Type.Any({ description: "The user's name." })]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: "The request's metadata. Limited to a 1KB string in UTF-8." }),
      ]),
    ),
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description: 'The token assigned to the user requesting an <code>AppInstance</code>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags assigned to the <code>AppInstanceUser</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateAppInstanceUserRequest' },
)

export type CreateAppInstanceUserRequest = Static<typeof CreateAppInstanceUserRequestSchema>

export const CreateAttendeeRequestSchema = Type.Object(
  {
    ExternalUserId: Type.Intersect([
      ExternalUserIdTypeSchema,
      Type.Any({
        description:
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        AttendeeTagListSchema,
        Type.Any({ description: 'The tag key-value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateAttendeeRequest' },
)

export type CreateAttendeeRequest = Static<typeof CreateAttendeeRequestSchema>

export const CreateBotRequestSchema = Type.Object(
  {
    DisplayName: Type.Intersect([
      SensitiveStringSchema,
      Type.Any({ description: 'The bot display name.' }),
    ]),
    Domain: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The domain of the Amazon Chime Enterprise account.' }),
      ]),
    ),
  },
  { ref: 'CreateBotRequest' },
)

export type CreateBotRequest = Static<typeof CreateBotRequestSchema>

export const CreateChannelBanRequestSchema = Type.Object(
  {
    MemberArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({ description: 'The ARN of the member being banned.' }),
    ]),
  },
  { ref: 'CreateChannelBanRequest' },
)

export type CreateChannelBanRequest = Static<typeof CreateChannelBanRequestSchema>

export const CreateChannelMembershipRequestSchema = Type.Object(
  {
    MemberArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({ description: 'The ARN of the member you want to add to the channel.' }),
    ]),
    Type: Type.Intersect([
      ChannelMembershipTypeSchema,
      Type.Any({
        description:
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      }),
    ]),
  },
  { ref: 'CreateChannelMembershipRequest' },
)

export type CreateChannelMembershipRequest = Static<typeof CreateChannelMembershipRequestSchema>

export const CreateChannelModeratorRequestSchema = Type.Object(
  {
    ChannelModeratorArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({ description: 'The ARN of the moderator.' }),
    ]),
  },
  { ref: 'CreateChannelModeratorRequest' },
)

export type CreateChannelModeratorRequest = Static<typeof CreateChannelModeratorRequestSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    AppInstanceArn: Type.Intersect([
      ChimeArnSchema,
      Type.Any({ description: 'The ARN of the channel request.' }),
    ]),
    Name: Type.Intersect([
      NonEmptyResourceNameSchema,
      Type.Any({ description: 'The name of the channel.' }),
    ]),
    Mode: Type.Optional(
      Type.Intersect([
        ChannelModeSchema,
        Type.Any({
          description:
            'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
        }),
      ]),
    ),
    Privacy: Type.Optional(
      Type.Intersect([
        ChannelPrivacySchema,
        Type.Any({
          description:
            "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description: 'The metadata of the creation request. Limited to 1KB and UTF-8.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description: 'The client token for the request. An <code>Idempotency</code> token.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags for the creation request.' }),
      ]),
    ),
  },
  { ref: 'CreateChannelRequest' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const CreateMediaCapturePipelineRequestSchema = Type.Object(
  {
    SourceType: Type.Intersect([
      MediaPipelineSourceTypeSchema,
      Type.Any({
        description:
          'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
      }),
    ]),
    SourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'ARN of the source from which the media artifacts are captured.' }),
    ]),
    SinkType: Type.Intersect([
      MediaPipelineSinkTypeSchema,
      Type.Any({
        description:
          'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
      }),
    ]),
    SinkArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the sink type.' })]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
        }),
      ]),
    ),
    ChimeSdkMeetingConfiguration: Type.Optional(
      Type.Intersect([
        ChimeSdkMeetingConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMediaCapturePipelineRequest' },
)

export type CreateMediaCapturePipelineRequest = Static<
  typeof CreateMediaCapturePipelineRequestSchema
>

export const CreateMeetingDialOutRequestSchema = Type.Object(
  {
    FromPhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({
        description: 'Phone number used as the caller ID when the remote party receives a call.',
      }),
    ]),
    ToPhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({ description: 'Phone number called when inviting someone to a meeting.' }),
    ]),
    JoinToken: Type.Intersect([
      JoinTokenStringSchema,
      Type.Any({
        description:
          'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
      }),
    ]),
  },
  { ref: 'CreateMeetingDialOutRequest' },
)

export type CreateMeetingDialOutRequest = Static<typeof CreateMeetingDialOutRequestSchema>

export const MeetingTagListSchema = Type.Array(TagSchema, {
  ref: 'MeetingTagList',
  minItems: 1,
  maxItems: 50,
})

export type MeetingTagList = Static<typeof MeetingTagListSchema>

export const MeetingNotificationConfigurationSchema = Type.Object(
  {
    SnsTopicArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The SNS topic ARN.' })]),
    ),
    SqsQueueArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The SQS queue ARN.' })]),
    ),
  },
  {
    ref: 'MeetingNotificationConfiguration',
    description:
      ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
  },
)

export type MeetingNotificationConfiguration = Static<typeof MeetingNotificationConfigurationSchema>

export const CreateMeetingRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
    ]),
    ExternalMeetingId: Type.Optional(
      Type.Intersect([
        ExternalMeetingIdTypeSchema,
        Type.Any({ description: 'The external meeting ID.' }),
      ]),
    ),
    MeetingHostId: Type.Optional(
      Type.Intersect([ExternalUserIdTypeSchema, Type.Any({ description: 'Reserved.' })]),
    ),
    MediaRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MeetingTagListSchema, Type.Any({ description: 'The tag key-value pairs.' })]),
    ),
    NotificationsConfiguration: Type.Optional(
      Type.Intersect([
        MeetingNotificationConfigurationSchema,
        Type.Any({
          description:
            'The configuration for resource targets to receive notifications when meeting and attendee events occur.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMeetingRequest' },
)

export type CreateMeetingRequest = Static<typeof CreateMeetingRequestSchema>

export const CreateMeetingWithAttendeesRequestItemListSchema = Type.Array(
  CreateAttendeeRequestItemSchema,
  { ref: 'CreateMeetingWithAttendeesRequestItemList', minItems: 1, maxItems: 10 },
)

export type CreateMeetingWithAttendeesRequestItemList = Static<
  typeof CreateMeetingWithAttendeesRequestItemListSchema
>

export const CreateMeetingWithAttendeesRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
    ]),
    ExternalMeetingId: Type.Optional(
      Type.Intersect([
        ExternalMeetingIdTypeSchema,
        Type.Any({ description: 'The external meeting ID.' }),
      ]),
    ),
    MeetingHostId: Type.Optional(
      Type.Intersect([ExternalUserIdTypeSchema, Type.Any({ description: 'Reserved.' })]),
    ),
    MediaRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([MeetingTagListSchema, Type.Any({ description: 'The tag key-value pairs.' })]),
    ),
    NotificationsConfiguration: Type.Optional(
      Type.Intersect([
        MeetingNotificationConfigurationSchema,
        Type.Any({
          description:
            'The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (us-east-1).',
        }),
      ]),
    ),
    Attendees: Type.Optional(
      Type.Intersect([
        CreateMeetingWithAttendeesRequestItemListSchema,
        Type.Any({ description: 'The request containing the attendees to create.' }),
      ]),
    ),
  },
  { ref: 'CreateMeetingWithAttendeesRequest' },
)

export type CreateMeetingWithAttendeesRequest = Static<
  typeof CreateMeetingWithAttendeesRequestSchema
>

export const CreatePhoneNumberOrderRequestSchema = Type.Object(
  {
    ProductType: Type.Intersect([
      PhoneNumberProductTypeSchema,
      Type.Any({ description: 'The phone number product type.' }),
    ]),
    E164PhoneNumbers: Type.Intersect([
      E164PhoneNumberListSchema,
      Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
    ]),
  },
  { ref: 'CreatePhoneNumberOrderRequest' },
)

export type CreatePhoneNumberOrderRequest = Static<typeof CreatePhoneNumberOrderRequestSchema>

export const ParticipantPhoneNumberListSchema = Type.Array(E164PhoneNumberSchema, {
  ref: 'ParticipantPhoneNumberList',
  minItems: 2,
  maxItems: 2,
})

export type ParticipantPhoneNumberList = Static<typeof ParticipantPhoneNumberListSchema>

export const ProxySessionNameStringSchema = Type.String({
  ref: 'ProxySessionNameString',
  pattern: '^$|^[a-zA-Z0-9 ]{0,30}$',
})

export type ProxySessionNameString = Static<typeof ProxySessionNameStringSchema>

export const CreateProxySessionRequestSchema = Type.Object(
  {
    ParticipantPhoneNumbers: Type.Intersect([
      ParticipantPhoneNumberListSchema,
      Type.Any({ description: 'The participant phone numbers.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ProxySessionNameStringSchema,
        Type.Any({ description: 'The name of the proxy session.' }),
      ]),
    ),
    ExpiryMinutes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The number of minutes allowed for the proxy session.' }),
      ]),
    ),
    Capabilities: Type.Intersect([
      CapabilityListSchema,
      Type.Any({ description: 'The proxy session capabilities.' }),
    ]),
    NumberSelectionBehavior: Type.Optional(
      Type.Intersect([
        NumberSelectionBehaviorSchema,
        Type.Any({
          description:
            'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        }),
      ]),
    ),
    GeoMatchLevel: Type.Optional(
      Type.Intersect([
        GeoMatchLevelSchema,
        Type.Any({
          description:
            'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        }),
      ]),
    ),
    GeoMatchParams: Type.Optional(
      Type.Intersect([
        GeoMatchParamsSchema,
        Type.Any({ description: 'The country and area code for the proxy phone number.' }),
      ]),
    ),
  },
  { ref: 'CreateProxySessionRequest' },
)

export type CreateProxySessionRequest = Static<typeof CreateProxySessionRequestSchema>

export const CreateRoomMembershipRequestSchema = Type.Object(
  {
    MemberId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The Amazon Chime member ID (user ID or bot ID).' }),
    ]),
    Role: Type.Optional(
      Type.Intersect([
        RoomMembershipRoleSchema,
        Type.Any({ description: 'The role of the member.' }),
      ]),
    ),
  },
  { ref: 'CreateRoomMembershipRequest' },
)

export type CreateRoomMembershipRequest = Static<typeof CreateRoomMembershipRequestSchema>

export const CreateRoomRequestSchema = Type.Object(
  {
    Name: Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The room name.' })]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The idempotency token for the request.' }),
      ]),
    ),
  },
  { ref: 'CreateRoomRequest' },
)

export type CreateRoomRequest = Static<typeof CreateRoomRequestSchema>

export const SipHeadersMapSchema = Type.Record(Type.String(), SensitiveStringSchema, {
  ref: 'SipHeadersMap',
  minProperties: 0,
  maxProperties: 20,
})

export type SipHeadersMap = Static<typeof SipHeadersMapSchema>

export const CreateSipMediaApplicationCallRequestSchema = Type.Object(
  {
    FromPhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({
        description:
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
      }),
    ]),
    ToPhoneNumber: Type.Intersect([
      E164PhoneNumberSchema,
      Type.Any({ description: 'The phone number that the service should call.' }),
    ]),
    SipHeaders: Type.Optional(
      Type.Intersect([
        SipHeadersMapSchema,
        Type.Any({ description: 'The SIP headers added to an outbound call leg.' }),
      ]),
    ),
  },
  { ref: 'CreateSipMediaApplicationCallRequest' },
)

export type CreateSipMediaApplicationCallRequest = Static<
  typeof CreateSipMediaApplicationCallRequestSchema
>

export const CreateSipMediaApplicationRequestSchema = Type.Object(
  {
    AwsRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The AWS Region assigned to the SIP media application.' }),
    ]),
    Name: Type.Intersect([
      SipMediaApplicationNameSchema,
      Type.Any({ description: 'The SIP media application name.' }),
    ]),
    Endpoints: Type.Intersect([
      SipMediaApplicationEndpointListSchema,
      Type.Any({
        description:
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
      }),
    ]),
  },
  { ref: 'CreateSipMediaApplicationRequest' },
)

export type CreateSipMediaApplicationRequest = Static<typeof CreateSipMediaApplicationRequestSchema>

export const CreateSipRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      SipRuleNameSchema,
      Type.Any({ description: 'The name of the SIP rule.' }),
    ]),
    TriggerType: Type.Intersect([
      SipRuleTriggerTypeSchema,
      Type.Any({
        description:
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      }),
    ]),
    TriggerValue: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
      }),
    ]),
    Disabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Enables or disables a rule. You must disable rules before you can delete them.',
        }),
      ]),
    ),
    TargetApplications: Type.Intersect([
      SipRuleTargetApplicationListSchema,
      Type.Any({
        description:
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
      }),
    ]),
  },
  { ref: 'CreateSipRuleRequest' },
)

export type CreateSipRuleRequest = Static<typeof CreateSipRuleRequestSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The user name.' })]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailAddressSchema, Type.Any({ description: "The user's email address." })]),
    ),
    UserType: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The user type.' })]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CreateVoiceConnectorGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      VoiceConnectorGroupNameSchema,
      Type.Any({ description: 'The name of the Amazon Chime Voice Connector group.' }),
    ]),
    VoiceConnectorItems: Type.Optional(
      Type.Intersect([
        VoiceConnectorItemListSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connectors to route inbound calls to.' }),
      ]),
    ),
  },
  { ref: 'CreateVoiceConnectorGroupRequest' },
)

export type CreateVoiceConnectorGroupRequest = Static<typeof CreateVoiceConnectorGroupRequestSchema>

export const CreateVoiceConnectorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      VoiceConnectorNameSchema,
      Type.Any({ description: 'The name of the Amazon Chime Voice Connector.' }),
    ]),
    AwsRegion: Type.Optional(
      Type.Intersect([
        VoiceConnectorAwsRegionSchema,
        Type.Any({
          description:
            ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
        }),
      ]),
    ),
    RequireEncryption: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
    ]),
  },
  { ref: 'CreateVoiceConnectorRequest' },
)

export type CreateVoiceConnectorRequest = Static<typeof CreateVoiceConnectorRequestSchema>

export const CredentialListSchema = Type.Array(CredentialSchema, { ref: 'CredentialList' })

export type CredentialList = Static<typeof CredentialListSchema>

export const DeleteAccountRequestSchema = Type.Object({}, { ref: 'DeleteAccountRequest' })

export type DeleteAccountRequest = Static<typeof DeleteAccountRequestSchema>

export const DeleteAppInstanceAdminRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAppInstanceAdminRequest' },
)

export type DeleteAppInstanceAdminRequest = Static<typeof DeleteAppInstanceAdminRequestSchema>

export const DeleteAppInstanceRequestSchema = Type.Object({}, { ref: 'DeleteAppInstanceRequest' })

export type DeleteAppInstanceRequest = Static<typeof DeleteAppInstanceRequestSchema>

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAppInstanceStreamingConfigurationsRequest' },
)

export type DeleteAppInstanceStreamingConfigurationsRequest = Static<
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema
>

export const DeleteAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAppInstanceUserRequest' },
)

export type DeleteAppInstanceUserRequest = Static<typeof DeleteAppInstanceUserRequestSchema>

export const DeleteAttendeeRequestSchema = Type.Object({}, { ref: 'DeleteAttendeeRequest' })

export type DeleteAttendeeRequest = Static<typeof DeleteAttendeeRequestSchema>

export const DeleteChannelBanRequestSchema = Type.Object({}, { ref: 'DeleteChannelBanRequest' })

export type DeleteChannelBanRequest = Static<typeof DeleteChannelBanRequestSchema>

export const DeleteChannelMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DeleteChannelMembershipRequest' },
)

export type DeleteChannelMembershipRequest = Static<typeof DeleteChannelMembershipRequestSchema>

export const DeleteChannelMessageRequestSchema = Type.Object(
  {},
  { ref: 'DeleteChannelMessageRequest' },
)

export type DeleteChannelMessageRequest = Static<typeof DeleteChannelMessageRequestSchema>

export const DeleteChannelModeratorRequestSchema = Type.Object(
  {},
  { ref: 'DeleteChannelModeratorRequest' },
)

export type DeleteChannelModeratorRequest = Static<typeof DeleteChannelModeratorRequestSchema>

export const DeleteChannelRequestSchema = Type.Object({}, { ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeleteEventsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteEventsConfigurationRequest' },
)

export type DeleteEventsConfigurationRequest = Static<typeof DeleteEventsConfigurationRequestSchema>

export const DeleteMediaCapturePipelineRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMediaCapturePipelineRequest' },
)

export type DeleteMediaCapturePipelineRequest = Static<
  typeof DeleteMediaCapturePipelineRequestSchema
>

export const DeleteMeetingRequestSchema = Type.Object({}, { ref: 'DeleteMeetingRequest' })

export type DeleteMeetingRequest = Static<typeof DeleteMeetingRequestSchema>

export const DeletePhoneNumberRequestSchema = Type.Object({}, { ref: 'DeletePhoneNumberRequest' })

export type DeletePhoneNumberRequest = Static<typeof DeletePhoneNumberRequestSchema>

export const DeleteProxySessionRequestSchema = Type.Object({}, { ref: 'DeleteProxySessionRequest' })

export type DeleteProxySessionRequest = Static<typeof DeleteProxySessionRequestSchema>

export const DeleteRoomMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRoomMembershipRequest' },
)

export type DeleteRoomMembershipRequest = Static<typeof DeleteRoomMembershipRequestSchema>

export const DeleteRoomRequestSchema = Type.Object({}, { ref: 'DeleteRoomRequest' })

export type DeleteRoomRequest = Static<typeof DeleteRoomRequestSchema>

export const DeleteSipMediaApplicationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSipMediaApplicationRequest' },
)

export type DeleteSipMediaApplicationRequest = Static<typeof DeleteSipMediaApplicationRequestSchema>

export const DeleteSipRuleRequestSchema = Type.Object({}, { ref: 'DeleteSipRuleRequest' })

export type DeleteSipRuleRequest = Static<typeof DeleteSipRuleRequestSchema>

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequest = Static<
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const DeleteVoiceConnectorGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorGroupRequest' },
)

export type DeleteVoiceConnectorGroupRequest = Static<typeof DeleteVoiceConnectorGroupRequestSchema>

export const DeleteVoiceConnectorOriginationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorOriginationRequest' },
)

export type DeleteVoiceConnectorOriginationRequest = Static<
  typeof DeleteVoiceConnectorOriginationRequestSchema
>

export const DeleteVoiceConnectorProxyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorProxyRequest' },
)

export type DeleteVoiceConnectorProxyRequest = Static<typeof DeleteVoiceConnectorProxyRequestSchema>

export const DeleteVoiceConnectorRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorRequest' },
)

export type DeleteVoiceConnectorRequest = Static<typeof DeleteVoiceConnectorRequestSchema>

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorStreamingConfigurationRequest' },
)

export type DeleteVoiceConnectorStreamingConfigurationRequest = Static<
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema
>

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = Type.Object(
  {
    Usernames: Type.Intersect([
      SensitiveStringListSchema,
      Type.Any({
        description:
          'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
      }),
    ]),
  },
  { ref: 'DeleteVoiceConnectorTerminationCredentialsRequest' },
)

export type DeleteVoiceConnectorTerminationCredentialsRequest = Static<
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema
>

export const DeleteVoiceConnectorTerminationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteVoiceConnectorTerminationRequest' },
)

export type DeleteVoiceConnectorTerminationRequest = Static<
  typeof DeleteVoiceConnectorTerminationRequestSchema
>

export const DescribeAppInstanceAdminRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAppInstanceAdminRequest' },
)

export type DescribeAppInstanceAdminRequest = Static<typeof DescribeAppInstanceAdminRequestSchema>

export const DescribeAppInstanceRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAppInstanceRequest' },
)

export type DescribeAppInstanceRequest = Static<typeof DescribeAppInstanceRequestSchema>

export const DescribeAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAppInstanceUserRequest' },
)

export type DescribeAppInstanceUserRequest = Static<typeof DescribeAppInstanceUserRequestSchema>

export const DescribeChannelBanRequestSchema = Type.Object({}, { ref: 'DescribeChannelBanRequest' })

export type DescribeChannelBanRequest = Static<typeof DescribeChannelBanRequestSchema>

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'DescribeChannelMembershipForAppInstanceUserRequest' },
)

export type DescribeChannelMembershipForAppInstanceUserRequest = Static<
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema
>

export const DescribeChannelMembershipRequestSchema = Type.Object(
  {},
  { ref: 'DescribeChannelMembershipRequest' },
)

export type DescribeChannelMembershipRequest = Static<typeof DescribeChannelMembershipRequestSchema>

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'DescribeChannelModeratedByAppInstanceUserRequest' },
)

export type DescribeChannelModeratedByAppInstanceUserRequest = Static<
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema
>

export const DescribeChannelModeratorRequestSchema = Type.Object(
  {},
  { ref: 'DescribeChannelModeratorRequest' },
)

export type DescribeChannelModeratorRequest = Static<typeof DescribeChannelModeratorRequestSchema>

export const DescribeChannelRequestSchema = Type.Object({}, { ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = Static<typeof DescribeChannelRequestSchema>

export const DisassociatePhoneNumberFromUserRequestSchema = Type.Object(
  {},
  { ref: 'DisassociatePhoneNumberFromUserRequest' },
)

export type DisassociatePhoneNumberFromUserRequest = Static<
  typeof DisassociatePhoneNumberFromUserRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = Type.Object(
  {
    E164PhoneNumbers: Type.Intersect([
      E164PhoneNumberListSchema,
      Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
    ]),
  },
  { ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupRequest' },
)

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequest = Static<
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema
>

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = Type.Object(
  {
    E164PhoneNumbers: Type.Intersect([
      E164PhoneNumberListSchema,
      Type.Any({ description: 'List of phone numbers, in E.164 format.' }),
    ]),
  },
  { ref: 'DisassociatePhoneNumbersFromVoiceConnectorRequest' },
)

export type DisassociatePhoneNumbersFromVoiceConnectorRequest = Static<
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema
>

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = Type.Object(
  {
    GroupNames: Type.Intersect([
      NonEmptyStringListSchema,
      Type.Any({ description: 'The sign-in delegate group names.' }),
    ]),
  },
  { ref: 'DisassociateSigninDelegateGroupsFromAccountRequest' },
)

export type DisassociateSigninDelegateGroupsFromAccountRequest = Static<
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema
>

export const GetAccountRequestSchema = Type.Object({}, { ref: 'GetAccountRequest' })

export type GetAccountRequest = Static<typeof GetAccountRequestSchema>

export const GetAccountSettingsRequestSchema = Type.Object({}, { ref: 'GetAccountSettingsRequest' })

export type GetAccountSettingsRequest = Static<typeof GetAccountSettingsRequestSchema>

export const GetAppInstanceRetentionSettingsRequestSchema = Type.Object(
  {},
  { ref: 'GetAppInstanceRetentionSettingsRequest' },
)

export type GetAppInstanceRetentionSettingsRequest = Static<
  typeof GetAppInstanceRetentionSettingsRequestSchema
>

export const GetAppInstanceStreamingConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'GetAppInstanceStreamingConfigurationsRequest' },
)

export type GetAppInstanceStreamingConfigurationsRequest = Static<
  typeof GetAppInstanceStreamingConfigurationsRequestSchema
>

export const GetAttendeeRequestSchema = Type.Object({}, { ref: 'GetAttendeeRequest' })

export type GetAttendeeRequest = Static<typeof GetAttendeeRequestSchema>

export const GetBotRequestSchema = Type.Object({}, { ref: 'GetBotRequest' })

export type GetBotRequest = Static<typeof GetBotRequestSchema>

export const GetChannelMessageRequestSchema = Type.Object({}, { ref: 'GetChannelMessageRequest' })

export type GetChannelMessageRequest = Static<typeof GetChannelMessageRequestSchema>

export const GetEventsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetEventsConfigurationRequest' },
)

export type GetEventsConfigurationRequest = Static<typeof GetEventsConfigurationRequestSchema>

export const GetMediaCapturePipelineRequestSchema = Type.Object(
  {},
  { ref: 'GetMediaCapturePipelineRequest' },
)

export type GetMediaCapturePipelineRequest = Static<typeof GetMediaCapturePipelineRequestSchema>

export const GetMeetingRequestSchema = Type.Object({}, { ref: 'GetMeetingRequest' })

export type GetMeetingRequest = Static<typeof GetMeetingRequestSchema>

export const GetMessagingSessionEndpointRequestSchema = Type.Object(
  {},
  { ref: 'GetMessagingSessionEndpointRequest' },
)

export type GetMessagingSessionEndpointRequest = Static<
  typeof GetMessagingSessionEndpointRequestSchema
>

export const GetPhoneNumberOrderRequestSchema = Type.Object(
  {},
  { ref: 'GetPhoneNumberOrderRequest' },
)

export type GetPhoneNumberOrderRequest = Static<typeof GetPhoneNumberOrderRequestSchema>

export const GetPhoneNumberRequestSchema = Type.Object({}, { ref: 'GetPhoneNumberRequest' })

export type GetPhoneNumberRequest = Static<typeof GetPhoneNumberRequestSchema>

export const GetProxySessionRequestSchema = Type.Object({}, { ref: 'GetProxySessionRequest' })

export type GetProxySessionRequest = Static<typeof GetProxySessionRequestSchema>

export const GetRetentionSettingsRequestSchema = Type.Object(
  {},
  { ref: 'GetRetentionSettingsRequest' },
)

export type GetRetentionSettingsRequest = Static<typeof GetRetentionSettingsRequestSchema>

export const GetRoomRequestSchema = Type.Object({}, { ref: 'GetRoomRequest' })

export type GetRoomRequest = Static<typeof GetRoomRequestSchema>

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetSipMediaApplicationLoggingConfigurationRequest' },
)

export type GetSipMediaApplicationLoggingConfigurationRequest = Static<
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema
>

export const GetSipMediaApplicationRequestSchema = Type.Object(
  {},
  { ref: 'GetSipMediaApplicationRequest' },
)

export type GetSipMediaApplicationRequest = Static<typeof GetSipMediaApplicationRequestSchema>

export const GetSipRuleRequestSchema = Type.Object({}, { ref: 'GetSipRuleRequest' })

export type GetSipRuleRequest = Static<typeof GetSipRuleRequestSchema>

export const GetUserRequestSchema = Type.Object({}, { ref: 'GetUserRequest' })

export type GetUserRequest = Static<typeof GetUserRequestSchema>

export const GetUserSettingsRequestSchema = Type.Object({}, { ref: 'GetUserSettingsRequest' })

export type GetUserSettingsRequest = Static<typeof GetUserSettingsRequestSchema>

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export type GetVoiceConnectorEmergencyCallingConfigurationRequest = Static<
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const GetVoiceConnectorGroupRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorGroupRequest' },
)

export type GetVoiceConnectorGroupRequest = Static<typeof GetVoiceConnectorGroupRequestSchema>

export const GetVoiceConnectorLoggingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorLoggingConfigurationRequest' },
)

export type GetVoiceConnectorLoggingConfigurationRequest = Static<
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema
>

export const GetVoiceConnectorOriginationRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorOriginationRequest' },
)

export type GetVoiceConnectorOriginationRequest = Static<
  typeof GetVoiceConnectorOriginationRequestSchema
>

export const GetVoiceConnectorProxyRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorProxyRequest' },
)

export type GetVoiceConnectorProxyRequest = Static<typeof GetVoiceConnectorProxyRequestSchema>

export const GetVoiceConnectorRequestSchema = Type.Object({}, { ref: 'GetVoiceConnectorRequest' })

export type GetVoiceConnectorRequest = Static<typeof GetVoiceConnectorRequestSchema>

export const GetVoiceConnectorStreamingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorStreamingConfigurationRequest' },
)

export type GetVoiceConnectorStreamingConfigurationRequest = Static<
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema
>

export const GetVoiceConnectorTerminationHealthRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorTerminationHealthRequest' },
)

export type GetVoiceConnectorTerminationHealthRequest = Static<
  typeof GetVoiceConnectorTerminationHealthRequestSchema
>

export const GetVoiceConnectorTerminationRequestSchema = Type.Object(
  {},
  { ref: 'GetVoiceConnectorTerminationRequest' },
)

export type GetVoiceConnectorTerminationRequest = Static<
  typeof GetVoiceConnectorTerminationRequestSchema
>

export const UserEmailListSchema = Type.Array(EmailAddressSchema, {
  ref: 'UserEmailList',
  maxItems: 50,
})

export type UserEmailList = Static<typeof UserEmailListSchema>

export const InviteUsersRequestSchema = Type.Object(
  {
    UserEmailList: Type.Intersect([
      UserEmailListSchema,
      Type.Any({ description: 'The user email addresses to which to send the email invitation.' }),
    ]),
    UserType: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The user type.' })]),
    ),
  },
  { ref: 'InviteUsersRequest' },
)

export type InviteUsersRequest = Static<typeof InviteUsersRequestSchema>

export const ProfileServiceMaxResultsSchema = Type.Integer({
  ref: 'ProfileServiceMaxResults',
  minimum: 1,
  maximum: 200,
})

export type ProfileServiceMaxResults = Static<typeof ProfileServiceMaxResultsSchema>

export const ListAccountsRequestSchema = Type.Object({}, { ref: 'ListAccountsRequest' })

export type ListAccountsRequest = Static<typeof ListAccountsRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAppInstanceAdminsRequestSchema = Type.Object(
  {},
  { ref: 'ListAppInstanceAdminsRequest' },
)

export type ListAppInstanceAdminsRequest = Static<typeof ListAppInstanceAdminsRequestSchema>

export const ListAppInstanceUsersRequestSchema = Type.Object(
  {},
  { ref: 'ListAppInstanceUsersRequest' },
)

export type ListAppInstanceUsersRequest = Static<typeof ListAppInstanceUsersRequestSchema>

export const ListAppInstancesRequestSchema = Type.Object({}, { ref: 'ListAppInstancesRequest' })

export type ListAppInstancesRequest = Static<typeof ListAppInstancesRequestSchema>

export const ListAttendeeTagsRequestSchema = Type.Object({}, { ref: 'ListAttendeeTagsRequest' })

export type ListAttendeeTagsRequest = Static<typeof ListAttendeeTagsRequestSchema>

export const ResultMaxSchema = Type.Integer({ ref: 'ResultMax', minimum: 1, maximum: 99 })

export type ResultMax = Static<typeof ResultMaxSchema>

export const ListAttendeesRequestSchema = Type.Object({}, { ref: 'ListAttendeesRequest' })

export type ListAttendeesRequest = Static<typeof ListAttendeesRequestSchema>

export const ListBotsRequestSchema = Type.Object({}, { ref: 'ListBotsRequest' })

export type ListBotsRequest = Static<typeof ListBotsRequestSchema>

export const ListChannelBansRequestSchema = Type.Object({}, { ref: 'ListChannelBansRequest' })

export type ListChannelBansRequest = Static<typeof ListChannelBansRequestSchema>

export const ListChannelMembershipsForAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelMembershipsForAppInstanceUserRequest' },
)

export type ListChannelMembershipsForAppInstanceUserRequest = Static<
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema
>

export const ListChannelMembershipsRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelMembershipsRequest' },
)

export type ListChannelMembershipsRequest = Static<typeof ListChannelMembershipsRequestSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListChannelMessagesRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelMessagesRequest' },
)

export type ListChannelMessagesRequest = Static<typeof ListChannelMessagesRequestSchema>

export const ListChannelModeratorsRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelModeratorsRequest' },
)

export type ListChannelModeratorsRequest = Static<typeof ListChannelModeratorsRequestSchema>

export const ListChannelsModeratedByAppInstanceUserRequestSchema = Type.Object(
  {},
  { ref: 'ListChannelsModeratedByAppInstanceUserRequest' },
)

export type ListChannelsModeratedByAppInstanceUserRequest = Static<
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema
>

export const ListChannelsRequestSchema = Type.Object({}, { ref: 'ListChannelsRequest' })

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const ListMediaCapturePipelinesRequestSchema = Type.Object(
  {},
  { ref: 'ListMediaCapturePipelinesRequest' },
)

export type ListMediaCapturePipelinesRequest = Static<typeof ListMediaCapturePipelinesRequestSchema>

export const ListMeetingTagsRequestSchema = Type.Object({}, { ref: 'ListMeetingTagsRequest' })

export type ListMeetingTagsRequest = Static<typeof ListMeetingTagsRequestSchema>

export const ListMeetingsRequestSchema = Type.Object({}, { ref: 'ListMeetingsRequest' })

export type ListMeetingsRequest = Static<typeof ListMeetingsRequestSchema>

export const ListPhoneNumberOrdersRequestSchema = Type.Object(
  {},
  { ref: 'ListPhoneNumberOrdersRequest' },
)

export type ListPhoneNumberOrdersRequest = Static<typeof ListPhoneNumberOrdersRequestSchema>

export const ListPhoneNumbersRequestSchema = Type.Object({}, { ref: 'ListPhoneNumbersRequest' })

export type ListPhoneNumbersRequest = Static<typeof ListPhoneNumbersRequestSchema>

export const ListProxySessionsRequestSchema = Type.Object({}, { ref: 'ListProxySessionsRequest' })

export type ListProxySessionsRequest = Static<typeof ListProxySessionsRequestSchema>

export const ListRoomMembershipsRequestSchema = Type.Object(
  {},
  { ref: 'ListRoomMembershipsRequest' },
)

export type ListRoomMembershipsRequest = Static<typeof ListRoomMembershipsRequestSchema>

export const ListRoomsRequestSchema = Type.Object({}, { ref: 'ListRoomsRequest' })

export type ListRoomsRequest = Static<typeof ListRoomsRequestSchema>

export const ListSipMediaApplicationsRequestSchema = Type.Object(
  {},
  { ref: 'ListSipMediaApplicationsRequest' },
)

export type ListSipMediaApplicationsRequest = Static<typeof ListSipMediaApplicationsRequestSchema>

export const ListSipRulesRequestSchema = Type.Object({}, { ref: 'ListSipRulesRequest' })

export type ListSipRulesRequest = Static<typeof ListSipRulesRequestSchema>

export const ListSupportedPhoneNumberCountriesRequestSchema = Type.Object(
  {},
  { ref: 'ListSupportedPhoneNumberCountriesRequest' },
)

export type ListSupportedPhoneNumberCountriesRequest = Static<
  typeof ListSupportedPhoneNumberCountriesRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListUsersRequestSchema = Type.Object({}, { ref: 'ListUsersRequest' })

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const ListVoiceConnectorGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListVoiceConnectorGroupsRequest' },
)

export type ListVoiceConnectorGroupsRequest = Static<typeof ListVoiceConnectorGroupsRequestSchema>

export const ListVoiceConnectorTerminationCredentialsRequestSchema = Type.Object(
  {},
  { ref: 'ListVoiceConnectorTerminationCredentialsRequest' },
)

export type ListVoiceConnectorTerminationCredentialsRequest = Static<
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema
>

export const ListVoiceConnectorsRequestSchema = Type.Object(
  {},
  { ref: 'ListVoiceConnectorsRequest' },
)

export type ListVoiceConnectorsRequest = Static<typeof ListVoiceConnectorsRequestSchema>

export const LogoutUserRequestSchema = Type.Object({}, { ref: 'LogoutUserRequest' })

export type LogoutUserRequest = Static<typeof LogoutUserRequestSchema>

export const MeetingTagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'MeetingTagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type MeetingTagKeyList = Static<typeof MeetingTagKeyListSchema>

export const NonEmptyContentSchema = Type.String({
  ref: 'NonEmptyContent',
  pattern: '[\\s\\S]*',
  minLength: 1,
})

export type NonEmptyContent = Static<typeof NonEmptyContentSchema>

export const PhoneNumberMaxResultsSchema = Type.Integer({
  ref: 'PhoneNumberMaxResults',
  minimum: 1,
  maximum: 500,
})

export type PhoneNumberMaxResults = Static<typeof PhoneNumberMaxResultsSchema>

export const PutAppInstanceRetentionSettingsRequestSchema = Type.Object(
  {
    AppInstanceRetentionSettings: Type.Intersect([
      AppInstanceRetentionSettingsSchema,
      Type.Any({ description: 'The time in days to retain data. Data type: number.' }),
    ]),
  },
  { ref: 'PutAppInstanceRetentionSettingsRequest' },
)

export type PutAppInstanceRetentionSettingsRequest = Static<
  typeof PutAppInstanceRetentionSettingsRequestSchema
>

export const PutAppInstanceStreamingConfigurationsRequestSchema = Type.Object(
  {
    AppInstanceStreamingConfigurations: Type.Intersect([
      AppInstanceStreamingConfigurationListSchema,
      Type.Any({
        description: 'The streaming configurations set for an <code>AppInstance</code>.',
      }),
    ]),
  },
  { ref: 'PutAppInstanceStreamingConfigurationsRequest' },
)

export type PutAppInstanceStreamingConfigurationsRequest = Static<
  typeof PutAppInstanceStreamingConfigurationsRequestSchema
>

export const PutEventsConfigurationRequestSchema = Type.Object(
  {
    OutboundEventsHTTPSEndpoint: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'HTTPS endpoint that allows the bot to receive outgoing events.' }),
      ]),
    ),
    LambdaFunctionArn: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: 'Lambda function ARN that allows the bot to receive outgoing events.',
        }),
      ]),
    ),
  },
  { ref: 'PutEventsConfigurationRequest' },
)

export type PutEventsConfigurationRequest = Static<typeof PutEventsConfigurationRequestSchema>

export const PutRetentionSettingsRequestSchema = Type.Object(
  {
    RetentionSettings: Type.Intersect([
      RetentionSettingsSchema,
      Type.Any({ description: 'The retention settings.' }),
    ]),
  },
  { ref: 'PutRetentionSettingsRequest' },
)

export type PutRetentionSettingsRequest = Static<typeof PutRetentionSettingsRequestSchema>

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = Type.Object(
  {
    SipMediaApplicationLoggingConfiguration: Type.Optional(
      Type.Intersect([
        SipMediaApplicationLoggingConfigurationSchema,
        Type.Any({ description: 'The actual logging configuration.' }),
      ]),
    ),
  },
  { ref: 'PutSipMediaApplicationLoggingConfigurationRequest' },
)

export type PutSipMediaApplicationLoggingConfigurationRequest = Static<
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = Type.Object(
  {
    EmergencyCallingConfiguration: Type.Intersect([
      EmergencyCallingConfigurationSchema,
      Type.Any({ description: 'The emergency calling configuration details.' }),
    ]),
  },
  { ref: 'PutVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export type PutVoiceConnectorEmergencyCallingConfigurationRequest = Static<
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema
>

export const PutVoiceConnectorLoggingConfigurationRequestSchema = Type.Object(
  {
    LoggingConfiguration: Type.Intersect([
      LoggingConfigurationSchema,
      Type.Any({ description: 'The logging configuration details to add.' }),
    ]),
  },
  { ref: 'PutVoiceConnectorLoggingConfigurationRequest' },
)

export type PutVoiceConnectorLoggingConfigurationRequest = Static<
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema
>

export const PutVoiceConnectorOriginationRequestSchema = Type.Object(
  {
    Origination: Type.Intersect([
      OriginationSchema,
      Type.Any({ description: 'The origination setting details to add.' }),
    ]),
  },
  { ref: 'PutVoiceConnectorOriginationRequest' },
)

export type PutVoiceConnectorOriginationRequest = Static<
  typeof PutVoiceConnectorOriginationRequestSchema
>

export const PutVoiceConnectorProxyRequestSchema = Type.Object(
  {
    DefaultSessionExpiryMinutes: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The default number of minutes allowed for proxy sessions.' }),
    ]),
    PhoneNumberPoolCountries: Type.Intersect([
      CountryListSchema,
      Type.Any({ description: 'The countries for proxy phone numbers to be selected from.' }),
    ]),
    FallBackPhoneNumber: Type.Optional(
      Type.Intersect([
        E164PhoneNumberSchema,
        Type.Any({
          description: 'The phone number to route calls to after a proxy session expires.',
        }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
        }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorProxyRequest' },
)

export type PutVoiceConnectorProxyRequest = Static<typeof PutVoiceConnectorProxyRequestSchema>

export const PutVoiceConnectorStreamingConfigurationRequestSchema = Type.Object(
  {
    StreamingConfiguration: Type.Intersect([
      StreamingConfigurationSchema,
      Type.Any({ description: 'The streaming configuration details to add.' }),
    ]),
  },
  { ref: 'PutVoiceConnectorStreamingConfigurationRequest' },
)

export type PutVoiceConnectorStreamingConfigurationRequest = Static<
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema
>

export const PutVoiceConnectorTerminationCredentialsRequestSchema = Type.Object(
  {
    Credentials: Type.Optional(
      Type.Intersect([
        CredentialListSchema,
        Type.Any({ description: 'The termination SIP credentials.' }),
      ]),
    ),
  },
  { ref: 'PutVoiceConnectorTerminationCredentialsRequest' },
)

export type PutVoiceConnectorTerminationCredentialsRequest = Static<
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema
>

export const PutVoiceConnectorTerminationRequestSchema = Type.Object(
  {
    Termination: Type.Intersect([
      TerminationSchema,
      Type.Any({ description: 'The termination setting details to add.' }),
    ]),
  },
  { ref: 'PutVoiceConnectorTerminationRequest' },
)

export type PutVoiceConnectorTerminationRequest = Static<
  typeof PutVoiceConnectorTerminationRequestSchema
>

export const RedactChannelMessageRequestSchema = Type.Object(
  {},
  { ref: 'RedactChannelMessageRequest' },
)

export type RedactChannelMessageRequest = Static<typeof RedactChannelMessageRequestSchema>

export const RedactConversationMessageRequestSchema = Type.Object(
  {},
  { ref: 'RedactConversationMessageRequest' },
)

export type RedactConversationMessageRequest = Static<typeof RedactConversationMessageRequestSchema>

export const RedactRoomMessageRequestSchema = Type.Object({}, { ref: 'RedactRoomMessageRequest' })

export type RedactRoomMessageRequest = Static<typeof RedactRoomMessageRequestSchema>

export const RegenerateSecurityTokenRequestSchema = Type.Object(
  {},
  { ref: 'RegenerateSecurityTokenRequest' },
)

export type RegenerateSecurityTokenRequest = Static<typeof RegenerateSecurityTokenRequestSchema>

export const ResetPersonalPINRequestSchema = Type.Object({}, { ref: 'ResetPersonalPINRequest' })

export type ResetPersonalPINRequest = Static<typeof ResetPersonalPINRequestSchema>

export const RestorePhoneNumberRequestSchema = Type.Object({}, { ref: 'RestorePhoneNumberRequest' })

export type RestorePhoneNumberRequest = Static<typeof RestorePhoneNumberRequestSchema>

export const SMAUpdateCallArgumentsMapSchema = Type.Record(Type.String(), SensitiveStringSchema, {
  ref: 'SMAUpdateCallArgumentsMap',
  minProperties: 0,
  maxProperties: 20,
})

export type SMAUpdateCallArgumentsMap = Static<typeof SMAUpdateCallArgumentsMapSchema>

export const TollFreePrefixSchema = Type.String({
  ref: 'TollFreePrefix',
  pattern: '^8(00|33|44|55|66|77|88)$',
  minLength: 3,
  maxLength: 3,
})

export type TollFreePrefix = Static<typeof TollFreePrefixSchema>

export const SearchAvailablePhoneNumbersRequestSchema = Type.Object(
  {},
  { ref: 'SearchAvailablePhoneNumbersRequest' },
)

export type SearchAvailablePhoneNumbersRequest = Static<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SendChannelMessageRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      NonEmptyContentSchema,
      Type.Any({ description: 'The content of the message.' }),
    ]),
    Type: Type.Intersect([
      ChannelMessageTypeSchema,
      Type.Any({
        description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
      }),
    ]),
    Persistence: Type.Intersect([
      ChannelMessagePersistenceTypeSchema,
      Type.Any({
        description:
          'Boolean that controls whether the message is persisted on the back end. Required.',
      }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The optional metadata for each message.' }),
      ]),
    ),
    ClientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The <code>Idempotency</code> token for each client request.' }),
    ]),
  },
  { ref: 'SendChannelMessageRequest' },
)

export type SendChannelMessageRequest = Static<typeof SendChannelMessageRequestSchema>

export const TranscriptionConfigurationSchema = Type.Object(
  {
    EngineTranscribeSettings: Type.Optional(
      Type.Intersect([
        EngineTranscribeSettingsSchema,
        Type.Any({
          description: 'The transcription configuration settings passed to Amazon Transcribe.',
        }),
      ]),
    ),
    EngineTranscribeMedicalSettings: Type.Optional(
      Type.Intersect([
        EngineTranscribeMedicalSettingsSchema,
        Type.Any({
          description:
            'The transcription configuration settings passed to Amazon Transcribe Medical.',
        }),
      ]),
    ),
  },
  {
    ref: 'TranscriptionConfiguration',
    description:
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
  },
)

export type TranscriptionConfiguration = Static<typeof TranscriptionConfigurationSchema>

export const StartMeetingTranscriptionRequestSchema = Type.Object(
  {
    TranscriptionConfiguration: Type.Intersect([
      TranscriptionConfigurationSchema,
      Type.Any({
        description:
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      }),
    ]),
  },
  { ref: 'StartMeetingTranscriptionRequest' },
)

export type StartMeetingTranscriptionRequest = Static<typeof StartMeetingTranscriptionRequestSchema>

export const StopMeetingTranscriptionRequestSchema = Type.Object(
  {},
  { ref: 'StopMeetingTranscriptionRequest' },
)

export type StopMeetingTranscriptionRequest = Static<typeof StopMeetingTranscriptionRequestSchema>

export const TagAttendeeRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      AttendeeTagListSchema,
      Type.Any({ description: 'The tag key-value pairs.' }),
    ]),
  },
  { ref: 'TagAttendeeRequest' },
)

export type TagAttendeeRequest = Static<typeof TagAttendeeRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagMeetingRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MeetingTagListSchema,
      Type.Any({ description: 'The tag key-value pairs.' }),
    ]),
  },
  { ref: 'TagMeetingRequest' },
)

export type TagMeetingRequest = Static<typeof TagMeetingRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([ArnSchema, Type.Any({ description: 'The resource ARN.' })]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tag key-value pairs.' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagAttendeeRequestSchema = Type.Object(
  {
    TagKeys: Type.Intersect([AttendeeTagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'UntagAttendeeRequest' },
)

export type UntagAttendeeRequest = Static<typeof UntagAttendeeRequestSchema>

export const UntagMeetingRequestSchema = Type.Object(
  {
    TagKeys: Type.Intersect([MeetingTagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'UntagMeetingRequest' },
)

export type UntagMeetingRequest = Static<typeof UntagMeetingRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([ArnSchema, Type.Any({ description: 'The resource ARN.' })]),
    TagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AccountNameSchema,
        Type.Any({ description: 'The new name for the specified Amazon Chime account.' }),
      ]),
    ),
    DefaultLicense: Type.Optional(
      Type.Intersect([
        LicenseSchema,
        Type.Any({
          description: 'The default license applied when you add users to an Amazon Chime account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountRequest' },
)

export type UpdateAccountRequest = Static<typeof UpdateAccountRequestSchema>

export const UpdateAccountSettingsRequestSchema = Type.Object(
  {
    AccountSettings: Type.Intersect([
      AccountSettingsSchema,
      Type.Any({ description: 'The Amazon Chime account settings to update.' }),
    ]),
  },
  { ref: 'UpdateAccountSettingsRequest' },
)

export type UpdateAccountSettingsRequest = Static<typeof UpdateAccountSettingsRequestSchema>

export const UpdateAppInstanceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyResourceNameSchema,
      Type.Any({ description: 'The name that you want to change.' }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata that you want to change.' }),
      ]),
    ),
  },
  { ref: 'UpdateAppInstanceRequest' },
)

export type UpdateAppInstanceRequest = Static<typeof UpdateAppInstanceRequestSchema>

export const UpdateAppInstanceUserRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      UserNameSchema,
      Type.Any({ description: 'The name of the <code>AppInstanceUser</code>.' }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the <code>AppInstanceUser</code>.' }),
      ]),
    ),
  },
  { ref: 'UpdateAppInstanceUserRequest' },
)

export type UpdateAppInstanceUserRequest = Static<typeof UpdateAppInstanceUserRequestSchema>

export const UpdateBotRequestSchema = Type.Object(
  {
    Disabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'When true, stops the specified bot from running in your account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBotRequest' },
)

export type UpdateBotRequest = Static<typeof UpdateBotRequestSchema>

export const UpdateChannelMessageRequestSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        ContentSchema,
        Type.Any({ description: 'The content of the message being updated.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata of the message being updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateChannelMessageRequest' },
)

export type UpdateChannelMessageRequest = Static<typeof UpdateChannelMessageRequestSchema>

export const UpdateChannelReadMarkerRequestSchema = Type.Object(
  {},
  { ref: 'UpdateChannelReadMarkerRequest' },
)

export type UpdateChannelReadMarkerRequest = Static<typeof UpdateChannelReadMarkerRequestSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonEmptyResourceNameSchema,
      Type.Any({ description: 'The name of the channel.' }),
    ]),
    Mode: Type.Intersect([
      ChannelModeSchema,
      Type.Any({ description: 'The mode of the update request.' }),
    ]),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'The metadata for the update request.' }),
      ]),
    ),
  },
  { ref: 'UpdateChannelRequest' },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateGlobalSettingsRequestSchema = Type.Object(
  {
    BusinessCalling: Type.Optional(
      Type.Intersect([
        BusinessCallingSettingsSchema,
        Type.Any({ description: 'The Amazon Chime Business Calling settings.' }),
      ]),
    ),
    VoiceConnector: Type.Optional(
      Type.Intersect([
        VoiceConnectorSettingsSchema,
        Type.Any({ description: 'The Amazon Chime Voice Connector settings.' }),
      ]),
    ),
  },
  { ref: 'UpdateGlobalSettingsRequest' },
)

export type UpdateGlobalSettingsRequest = Static<typeof UpdateGlobalSettingsRequestSchema>

export const UpdatePhoneNumberRequestSchema = Type.Object(
  {
    ProductType: Type.Optional(
      Type.Intersect([
        PhoneNumberProductTypeSchema,
        Type.Any({ description: 'The product type.' }),
      ]),
    ),
    CallingName: Type.Optional(
      Type.Intersect([
        CallingNameSchema,
        Type.Any({ description: 'The outbound calling name associated with the phone number.' }),
      ]),
    ),
  },
  { ref: 'UpdatePhoneNumberRequest' },
)

export type UpdatePhoneNumberRequest = Static<typeof UpdatePhoneNumberRequestSchema>

export const UpdatePhoneNumberSettingsRequestSchema = Type.Object(
  {
    CallingName: Type.Intersect([
      CallingNameSchema,
      Type.Any({ description: 'The default outbound calling name for the account.' }),
    ]),
  },
  { ref: 'UpdatePhoneNumberSettingsRequest' },
)

export type UpdatePhoneNumberSettingsRequest = Static<typeof UpdatePhoneNumberSettingsRequestSchema>

export const UpdateProxySessionRequestSchema = Type.Object(
  {
    Capabilities: Type.Intersect([
      CapabilityListSchema,
      Type.Any({ description: 'The proxy session capabilities.' }),
    ]),
    ExpiryMinutes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The number of minutes allowed for the proxy session.' }),
      ]),
    ),
  },
  { ref: 'UpdateProxySessionRequest' },
)

export type UpdateProxySessionRequest = Static<typeof UpdateProxySessionRequestSchema>

export const UpdateRoomMembershipRequestSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([
        RoomMembershipRoleSchema,
        Type.Any({ description: 'The role of the member.' }),
      ]),
    ),
  },
  { ref: 'UpdateRoomMembershipRequest' },
)

export type UpdateRoomMembershipRequest = Static<typeof UpdateRoomMembershipRequestSchema>

export const UpdateRoomRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The room name.' })]),
    ),
  },
  { ref: 'UpdateRoomRequest' },
)

export type UpdateRoomRequest = Static<typeof UpdateRoomRequestSchema>

export const UpdateSipMediaApplicationCallRequestSchema = Type.Object(
  {
    Arguments: Type.Intersect([
      SMAUpdateCallArgumentsMapSchema,
      Type.Any({
        description:
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
      }),
    ]),
  },
  { ref: 'UpdateSipMediaApplicationCallRequest' },
)

export type UpdateSipMediaApplicationCallRequest = Static<
  typeof UpdateSipMediaApplicationCallRequestSchema
>

export const UpdateSipMediaApplicationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SipMediaApplicationNameSchema,
        Type.Any({ description: 'The new name for the specified SIP media application.' }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        SipMediaApplicationEndpointListSchema,
        Type.Any({
          description: 'The new set of endpoints for the specified SIP media application.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSipMediaApplicationRequest' },
)

export type UpdateSipMediaApplicationRequest = Static<typeof UpdateSipMediaApplicationRequestSchema>

export const UpdateSipRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      SipRuleNameSchema,
      Type.Any({ description: 'The new name for the specified SIP rule.' }),
    ]),
    Disabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'The new value specified to indicate whether the rule is disabled.',
        }),
      ]),
    ),
    TargetApplications: Type.Optional(
      Type.Intersect([
        SipRuleTargetApplicationListSchema,
        Type.Any({ description: 'The new value of the list of target applications.' }),
      ]),
    ),
  },
  { ref: 'UpdateSipRuleRequest' },
)

export type UpdateSipRuleRequest = Static<typeof UpdateSipRuleRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    LicenseType: Type.Optional(
      Type.Intersect([
        LicenseSchema,
        Type.Any({
          description:
            'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
        }),
      ]),
    ),
    UserType: Type.Optional(
      Type.Intersect([UserTypeSchema, Type.Any({ description: 'The user type.' })]),
    ),
    AlexaForBusinessMetadata: Type.Optional(
      Type.Intersect([
        AlexaForBusinessMetadataSchema,
        Type.Any({ description: 'The Alexa for Business metadata.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const UpdateUserSettingsRequestSchema = Type.Object(
  {
    UserSettings: Type.Intersect([
      UserSettingsSchema,
      Type.Any({ description: 'The user settings to update.' }),
    ]),
  },
  { ref: 'UpdateUserSettingsRequest' },
)

export type UpdateUserSettingsRequest = Static<typeof UpdateUserSettingsRequestSchema>

export const UpdateVoiceConnectorGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      VoiceConnectorGroupNameSchema,
      Type.Any({ description: 'The name of the Amazon Chime Voice Connector group.' }),
    ]),
    VoiceConnectorItems: Type.Intersect([
      VoiceConnectorItemListSchema,
      Type.Any({
        description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
      }),
    ]),
  },
  { ref: 'UpdateVoiceConnectorGroupRequest' },
)

export type UpdateVoiceConnectorGroupRequest = Static<typeof UpdateVoiceConnectorGroupRequestSchema>

export const UpdateVoiceConnectorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      VoiceConnectorNameSchema,
      Type.Any({ description: 'The name of the Amazon Chime Voice Connector.' }),
    ]),
    RequireEncryption: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
      }),
    ]),
  },
  { ref: 'UpdateVoiceConnectorRequest' },
)

export type UpdateVoiceConnectorRequest = Static<typeof UpdateVoiceConnectorRequestSchema>

export const ValidateE911AddressRequestSchema = Type.Object(
  {
    AwsAccountId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The AWS account ID.' }),
    ]),
    StreetNumber: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({
        description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
      }),
    ]),
    StreetInfo: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
    ]),
    City: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({ description: 'The address city, such as <code>Portland</code>.' }),
    ]),
    State: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({ description: 'The address state, such as <code>ME</code>.' }),
    ]),
    Country: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({ description: 'The address country, such as <code>US</code>. ' }),
    ]),
    PostalCode: Type.Intersect([
      SensitiveNonEmptyStringSchema,
      Type.Any({ description: 'The address postal code, such as <code>04352</code>.' }),
    ]),
  },
  { ref: 'ValidateE911AddressRequest' },
)

export type ValidateE911AddressRequest = Static<typeof ValidateE911AddressRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
