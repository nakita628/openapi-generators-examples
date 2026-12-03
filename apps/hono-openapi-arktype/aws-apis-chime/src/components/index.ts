import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociatePhoneNumberWithUserResponseSchema = type({}).configure({
  ref: 'AssociatePhoneNumberWithUserResponse',
})

export type AssociatePhoneNumberWithUserResponse =
  typeof AssociatePhoneNumberWithUserResponseSchema.infer

export const UnauthorizedClientExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedClientException',
})

export type UnauthorizedClientException = typeof UnauthorizedClientExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown').configure({ ref: 'ForbiddenException' })

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottledClientExceptionSchema = type('unknown').configure({
  ref: 'ThrottledClientException',
})

export type ThrottledClientException = typeof ThrottledClientExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ServiceFailureExceptionSchema = type('unknown').configure({
  ref: 'ServiceFailureException',
})

export type ServiceFailureException = typeof ServiceFailureExceptionSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/.*\S.*/)
  .configure({ ref: 'NonEmptyString' })

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ErrorCodeSchema = type(
  "'BadRequest' | 'Conflict' | 'Forbidden' | 'NotFound' | 'PreconditionFailed' | 'ResourceLimitExceeded' | 'ServiceFailure' | 'AccessDenied' | 'ServiceUnavailable' | 'Throttled' | 'Throttling' | 'Unauthorized' | 'Unprocessable' | 'VoiceConnectorGroupAssociationsExist' | 'PhoneNumberAssociationsExist'",
).configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const PhoneNumberErrorSchema = type({
  'PhoneNumberId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The phone number ID for which the action failed.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
})
  .describe(
    'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
  )
  .configure({ ref: 'PhoneNumberError' })

export type PhoneNumberError = typeof PhoneNumberErrorSchema.infer

export const PhoneNumberErrorListSchema = type(PhoneNumberErrorSchema)
  .array()
  .configure({ ref: 'PhoneNumberErrorList' })

export type PhoneNumberErrorList = typeof PhoneNumberErrorListSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'AssociatePhoneNumbersWithVoiceConnectorResponse' })

export type AssociatePhoneNumbersWithVoiceConnectorResponse =
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema.infer

export const E164PhoneNumberSchema = type('string')
  .and(/^\+?[1-9]\d{1,14}$/)
  .configure({ ref: 'E164PhoneNumber' })

export type E164PhoneNumber = typeof E164PhoneNumberSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupResponse' })

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponse =
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema.infer

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = type({}).configure({
  ref: 'AssociateSigninDelegateGroupsWithAccountResponse',
})

export type AssociateSigninDelegateGroupsWithAccountResponse =
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema.infer

export const SigninDelegateGroupSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(type('unknown').describe('The group name.')),
})
  .describe(
    'An Active Directory (AD) group whose members are granted permission to act as delegates.',
  )
  .configure({ ref: 'SigninDelegateGroup' })

export type SigninDelegateGroup = typeof SigninDelegateGroupSchema.infer

export const ExternalUserIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ExternalUserIdType' })

export type ExternalUserIdType = typeof ExternalUserIdTypeSchema.infer

export const GuidStringSchema = type('string')
  .and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/)
  .configure({ ref: 'GuidString' })

export type GuidString = typeof GuidStringSchema.infer

export const JoinTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9+\/]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'JoinTokenString' })

export type JoinTokenString = typeof JoinTokenStringSchema.infer

export const AttendeeSchema = type({
  'ExternalUserId?': type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'AttendeeId?': type(GuidStringSchema).and(
    type('unknown').describe('The Amazon Chime SDK attendee ID.'),
  ),
  'JoinToken?': type(JoinTokenStringSchema).and(
    type('unknown').describe('The join token used by the Amazon Chime SDK attendee.'),
  ),
})
  .describe(
    '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
  )
  .configure({ ref: 'Attendee' })

export type Attendee = typeof AttendeeSchema.infer

export const AttendeeListSchema = type(AttendeeSchema).array().configure({ ref: 'AttendeeList' })

export type AttendeeList = typeof AttendeeListSchema.infer

export const CreateAttendeeErrorSchema = type({
  'ExternalUserId?': type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
})
  .describe(
    'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
  )
  .configure({ ref: 'CreateAttendeeError' })

export type CreateAttendeeError = typeof CreateAttendeeErrorSchema.infer

export const BatchCreateAttendeeErrorListSchema = type(CreateAttendeeErrorSchema)
  .array()
  .configure({ ref: 'BatchCreateAttendeeErrorList' })

export type BatchCreateAttendeeErrorList = typeof BatchCreateAttendeeErrorListSchema.infer

export const BatchCreateAttendeeResponseSchema = type({
  'Attendees?': type(AttendeeListSchema).and(
    type('unknown').describe('The attendee information, including attendees IDs and join tokens.'),
  ),
  'Errors?': type(BatchCreateAttendeeErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchCreateAttendeeResponse' })

export type BatchCreateAttendeeResponse = typeof BatchCreateAttendeeResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
})
  .describe('Describes a tag applied to a resource.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const AttendeeTagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'AttendeeTagList' })

export type AttendeeTagList = typeof AttendeeTagListSchema.infer

export const CreateAttendeeRequestItemSchema = type({
  ExternalUserId: type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'Tags?': type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})
  .describe(
    'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
  )
  .configure({ ref: 'CreateAttendeeRequestItem' })

export type CreateAttendeeRequestItem = typeof CreateAttendeeRequestItemSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const ChimeArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ChimeArn' })

export type ChimeArn = typeof ChimeArnSchema.infer

export const ResourceNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ResourceName' })

export type ResourceName = typeof ResourceNameSchema.infer

export const IdentitySchema = type({
  'Arn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN in an Identity.')),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name in an Identity.')),
})
  .describe('The details of a user.')
  .configure({ ref: 'Identity' })

export type Identity = typeof IdentitySchema.infer

export const ChannelMembershipTypeSchema = type("'DEFAULT' | 'HIDDEN'").configure({
  ref: 'ChannelMembershipType',
})

export type ChannelMembershipType = typeof ChannelMembershipTypeSchema.infer

export const MembersSchema = type(IdentitySchema).array().configure({ ref: 'Members' })

export type Members = typeof MembersSchema.infer

export const BatchChannelMembershipsSchema = type({
  'InvitedBy?': type(IdentitySchema).and(
    type('unknown').describe('The identifier of the member who invited another member.'),
  ),
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe('The membership types set for the channel users.'),
  ),
  'Members?': type(MembersSchema).and(
    type('unknown').describe('The users successfully added to the request.'),
  ),
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe("The ARN of the channel to which you're adding users."),
  ),
})
  .describe(
    'The membership information, including member ARNs, the channel ARN, and membership types.',
  )
  .configure({ ref: 'BatchChannelMemberships' })

export type BatchChannelMemberships = typeof BatchChannelMembershipsSchema.infer

export const BatchCreateChannelMembershipErrorSchema = type({
  'MemberArn?': type(ChimeArnSchema).and(
    type('unknown').describe("The ARN of the member that the service couldn't add."),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
})
  .describe('A list of failed member ARNs, error codes, and error messages.')
  .configure({ ref: 'BatchCreateChannelMembershipError' })

export type BatchCreateChannelMembershipError = typeof BatchCreateChannelMembershipErrorSchema.infer

export const BatchCreateChannelMembershipErrorsSchema = type(
  BatchCreateChannelMembershipErrorSchema,
)
  .array()
  .configure({ ref: 'BatchCreateChannelMembershipErrors' })

export type BatchCreateChannelMembershipErrors =
  typeof BatchCreateChannelMembershipErrorsSchema.infer

export const BatchCreateChannelMembershipResponseSchema = type({
  'BatchChannelMemberships?': type(BatchChannelMembershipsSchema).and(
    type('unknown').describe('The list of channel memberships in the response.'),
  ),
  'Errors?': type(BatchCreateChannelMembershipErrorsSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the memberships in the request, a list of the memberships is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchCreateChannelMembershipResponse' })

export type BatchCreateChannelMembershipResponse =
  typeof BatchCreateChannelMembershipResponseSchema.infer

export const MemberErrorSchema = type({
  'MemberId?': type(NonEmptyStringSchema).and(type('unknown').describe('The member ID.')),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
})
  .describe('The list of errors returned when a member action results in an error.')
  .configure({ ref: 'MemberError' })

export type MemberError = typeof MemberErrorSchema.infer

export const MemberErrorListSchema = type(MemberErrorSchema)
  .array()
  .configure({ ref: 'MemberErrorList' })

export type MemberErrorList = typeof MemberErrorListSchema.infer

export const BatchCreateRoomMembershipResponseSchema = type({
  'Errors?': type(MemberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchCreateRoomMembershipResponse' })

export type BatchCreateRoomMembershipResponse = typeof BatchCreateRoomMembershipResponseSchema.infer

export const RoomMembershipRoleSchema = type("'Administrator' | 'Member'").configure({
  ref: 'RoomMembershipRole',
})

export type RoomMembershipRole = typeof RoomMembershipRoleSchema.infer

export const MembershipItemSchema = type({
  'MemberId?': type(NonEmptyStringSchema).and(type('unknown').describe('The member ID.')),
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The member role.')),
})
  .describe('Membership details, such as member ID and member role.')
  .configure({ ref: 'MembershipItem' })

export type MembershipItem = typeof MembershipItemSchema.infer

export const BatchDeletePhoneNumberResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchDeletePhoneNumberResponse' })

export type BatchDeletePhoneNumberResponse = typeof BatchDeletePhoneNumberResponseSchema.infer

export const UserErrorSchema = type({
  'UserId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The user ID for which the action failed.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
})
  .describe(
    'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
  )
  .configure({ ref: 'UserError' })

export type UserError = typeof UserErrorSchema.infer

export const UserErrorListSchema = type(UserErrorSchema).array().configure({ ref: 'UserErrorList' })

export type UserErrorList = typeof UserErrorListSchema.infer

export const BatchSuspendUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchSuspendUserResponse' })

export type BatchSuspendUserResponse = typeof BatchSuspendUserResponseSchema.infer

export const BatchUnsuspendUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchUnsuspendUserResponse' })

export type BatchUnsuspendUserResponse = typeof BatchUnsuspendUserResponseSchema.infer

export const BatchUpdatePhoneNumberResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchUpdatePhoneNumberResponse' })

export type BatchUpdatePhoneNumberResponse = typeof BatchUpdatePhoneNumberResponseSchema.infer

export const PhoneNumberProductTypeSchema = type(
  "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
).configure({ ref: 'PhoneNumberProductType' })

export type PhoneNumberProductType = typeof PhoneNumberProductTypeSchema.infer

export const CallingNameSchema = type('string')
  .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
  .configure({ ref: 'CallingName' })

export type CallingName = typeof CallingNameSchema.infer

export const UpdatePhoneNumberRequestItemSchema = type({
  PhoneNumberId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The phone number ID to update.'),
  ),
  'ProductType?': type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The product type to update.'),
  ),
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The outbound calling name to update.'),
  ),
})
  .describe(
    'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
  )
  .configure({ ref: 'UpdatePhoneNumberRequestItem' })

export type UpdatePhoneNumberRequestItem = typeof UpdatePhoneNumberRequestItemSchema.infer

export const BatchUpdateUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'BatchUpdateUserResponse' })

export type BatchUpdateUserResponse = typeof BatchUpdateUserResponseSchema.infer

export const LicenseSchema = type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'").configure({
  ref: 'License',
})

export type License = typeof LicenseSchema.infer

export const UserTypeSchema = type("'PrivateUser' | 'SharedDevice'").configure({ ref: 'UserType' })

export type UserType = typeof UserTypeSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const SensitiveStringSchema = type('string').configure({ ref: 'SensitiveString' })

export type SensitiveString = typeof SensitiveStringSchema.infer

export const AlexaForBusinessMetadataSchema = type({
  'IsAlexaForBusinessEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Starts or stops Alexa for Business.'),
  ),
  'AlexaForBusinessRoomArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('The ARN of the room resource.'),
  ),
})
  .describe(
    'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
  )
  .configure({ ref: 'AlexaForBusinessMetadata' })

export type AlexaForBusinessMetadata = typeof AlexaForBusinessMetadataSchema.infer

export const UpdateUserRequestItemSchema = type({
  UserId: type(NonEmptyStringSchema).and(type('unknown').describe('The user ID.')),
  'LicenseType?': type(LicenseSchema).and(type('unknown').describe('The user license type.')),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
  'AlexaForBusinessMetadata?': type(AlexaForBusinessMetadataSchema).and(
    type('unknown').describe('The Alexa for Business metadata.'),
  ),
})
  .describe('The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.')
  .configure({ ref: 'UpdateUserRequestItem' })

export type UpdateUserRequestItem = typeof UpdateUserRequestItemSchema.infer

export const AccountTypeSchema = type(
  "'Team' | 'EnterpriseDirectory' | 'EnterpriseLWA' | 'EnterpriseOIDC'",
).configure({ ref: 'AccountType' })

export type AccountType = typeof AccountTypeSchema.infer

export const Iso8601TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Iso8601Timestamp' })

export type Iso8601Timestamp = typeof Iso8601TimestampSchema.infer

export const LicenseListSchema = type(LicenseSchema).array().configure({ ref: 'LicenseList' })

export type LicenseList = typeof LicenseListSchema.infer

export const AccountStatusSchema = type("'Suspended' | 'Active'").configure({
  ref: 'AccountStatus',
})

export type AccountStatus = typeof AccountStatusSchema.infer

export const SigninDelegateGroupListSchema = type(SigninDelegateGroupSchema)
  .array()
  .configure({ ref: 'SigninDelegateGroupList' })

export type SigninDelegateGroupList = typeof SigninDelegateGroupListSchema.infer

export const AccountSchema = type({
  AwsAccountId: type(StringSchema).and(type('unknown').describe('The AWS account ID.')),
  AccountId: type(StringSchema).and(type('unknown').describe('The Amazon Chime account ID.')),
  Name: type(StringSchema).and(type('unknown').describe('The Amazon Chime account name.')),
  'AccountType?': type(AccountTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime account type. For more information about different account types, see <a href="https://docs.aws.amazon.com/chime/latest/ag/manage-chime-account.html">Managing Your Amazon Chime Accounts</a> in the <i>Amazon Chime Administration Guide</i>.',
    ),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The Amazon Chime account creation timestamp, in ISO 8601 format.'),
  ),
  'DefaultLicense?': type(LicenseSchema).and(
    type('unknown').describe('The default license for the Amazon Chime account.'),
  ),
  'SupportedLicenses?': type(LicenseListSchema).and(
    type('unknown').describe('Supported licenses for the Amazon Chime account.'),
  ),
  'AccountStatus?': type(AccountStatusSchema).and(
    type('unknown').describe('The status of the account.'),
  ),
  'SigninDelegateGroups?': type(SigninDelegateGroupListSchema).and(
    type('unknown').describe('The sign-in delegate groups associated with the account.'),
  ),
})
  .describe(
    'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
  )
  .configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const CreateAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The Amazon Chime account details.'),
  ),
}).configure({ ref: 'CreateAccountResponse' })

export type CreateAccountResponse = typeof CreateAccountResponseSchema.infer

export const CreateAppInstanceResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the <code>AppInstance</code>.'),
  ),
}).configure({ ref: 'CreateAppInstanceResponse' })

export type CreateAppInstanceResponse = typeof CreateAppInstanceResponseSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateAppInstanceAdminResponseSchema = type({
  'AppInstanceAdmin?': type(IdentitySchema).and(
    type('unknown').describe('The name and ARN of the admin for the <code>AppInstance</code>.'),
  ),
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the of the admin for the <code>AppInstance</code>.'),
  ),
}).configure({ ref: 'CreateAppInstanceAdminResponse' })

export type CreateAppInstanceAdminResponse = typeof CreateAppInstanceAdminResponseSchema.infer

export const CreateAppInstanceUserResponseSchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(type('unknown').describe("The user's ARN.")),
}).configure({ ref: 'CreateAppInstanceUserResponse' })

export type CreateAppInstanceUserResponse = typeof CreateAppInstanceUserResponseSchema.infer

export const CreateAttendeeResponseSchema = type({
  'Attendee?': type(AttendeeSchema).and(
    type('unknown').describe('The attendee information, including attendee ID and join token.'),
  ),
}).configure({ ref: 'CreateAttendeeResponse' })

export type CreateAttendeeResponse = typeof CreateAttendeeResponseSchema.infer

export const BotTypeSchema = type("'ChatBot'").configure({ ref: 'BotType' })

export type BotType = typeof BotTypeSchema.infer

export const NullableBooleanSchema = type('boolean').configure({ ref: 'NullableBoolean' })

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const BotSchema = type({
  'BotId?': type(StringSchema).and(type('unknown').describe('The bot ID.')),
  'UserId?': type(StringSchema).and(type('unknown').describe('The unique ID for the bot user.')),
  'DisplayName?': type(SensitiveStringSchema).and(
    type('unknown').describe('The bot display name.'),
  ),
  'BotType?': type(BotTypeSchema).and(type('unknown').describe('The bot type.')),
  'Disabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('When true, the bot is stopped from running in your account.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The bot creation timestamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated bot timestamp, in ISO 8601 format.'),
  ),
  'BotEmail?': type(SensitiveStringSchema).and(type('unknown').describe('The bot email address.')),
  'SecurityToken?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The security token used to authenticate Amazon Chime with the outgoing event endpoint.',
    ),
  ),
})
  .describe(
    'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
  )
  .configure({ ref: 'Bot' })

export type Bot = typeof BotSchema.infer

export const CreateBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The bot details.')),
}).configure({ ref: 'CreateBotResponse' })

export type CreateBotResponse = typeof CreateBotResponseSchema.infer

export const CreateChannelResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
}).configure({ ref: 'CreateChannelResponse' })

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const CreateChannelBanResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the response to the ban request.'),
  ),
  'Member?': type(IdentitySchema).and(
    type('unknown').describe(
      'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
    ),
  ),
}).configure({ ref: 'CreateChannelBanResponse' })

export type CreateChannelBanResponse = typeof CreateChannelBanResponseSchema.infer

export const CreateChannelMembershipResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'Member?': type(IdentitySchema).and(
    type('unknown').describe('The ARN and metadata of the member being added.'),
  ),
}).configure({ ref: 'CreateChannelMembershipResponse' })

export type CreateChannelMembershipResponse = typeof CreateChannelMembershipResponseSchema.infer

export const CreateChannelModeratorResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'ChannelModerator?': type(IdentitySchema).and(
    type('unknown').describe('The ARNs of the channel and the moderator.'),
  ),
}).configure({ ref: 'CreateChannelModeratorResponse' })

export type CreateChannelModeratorResponse = typeof CreateChannelModeratorResponseSchema.infer

export const MediaPipelineSourceTypeSchema = type("'ChimeSdkMeeting'").configure({
  ref: 'MediaPipelineSourceType',
})

export type MediaPipelineSourceType = typeof MediaPipelineSourceTypeSchema.infer

export const ArnSchema = type('string')
  .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const MediaPipelineStatusSchema = type(
  "'Initializing' | 'InProgress' | 'Failed' | 'Stopping' | 'Stopped'",
).configure({ ref: 'MediaPipelineStatus' })

export type MediaPipelineStatus = typeof MediaPipelineStatusSchema.infer

export const MediaPipelineSinkTypeSchema = type("'S3Bucket'").configure({
  ref: 'MediaPipelineSinkType',
})

export type MediaPipelineSinkType = typeof MediaPipelineSinkTypeSchema.infer

export const AttendeeIdListSchema = type(type(GuidStringSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AttendeeIdList' })

export type AttendeeIdList = typeof AttendeeIdListSchema.infer

export const ExternalUserIdListSchema = type(type(ExternalUserIdTypeSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ExternalUserIdList' })

export type ExternalUserIdList = typeof ExternalUserIdListSchema.infer

export const SelectedVideoStreamsSchema = type({
  'AttendeeIds?': type(AttendeeIdListSchema).and(
    type('unknown').describe(
      'The attendee IDs of the streams selected for a media capture pipeline. ',
    ),
  ),
  'ExternalUserIds?': type(ExternalUserIdListSchema).and(
    type('unknown').describe(
      'The external user IDs of the streams selected for a media capture pipeline.',
    ),
  ),
})
  .describe(
    "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
  )
  .configure({ ref: 'SelectedVideoStreams' })

export type SelectedVideoStreams = typeof SelectedVideoStreamsSchema.infer

export const SourceConfigurationSchema = type({
  'SelectedVideoStreams?': type(SelectedVideoStreamsSchema).and(
    type('unknown').describe(
      "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
    ),
  ),
})
  .describe('Source configuration for a specified media capture pipeline.')
  .configure({ ref: 'SourceConfiguration' })

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const AudioMuxTypeSchema = type("'AudioOnly' | 'AudioWithActiveSpeakerVideo'").configure({
  ref: 'AudioMuxType',
})

export type AudioMuxType = typeof AudioMuxTypeSchema.infer

export const AudioArtifactsConfigurationSchema = type({
  MuxType: type(AudioMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the audio artifact configuration object.'),
  ),
})
  .describe('The audio artifact configuration object.')
  .configure({ ref: 'AudioArtifactsConfiguration' })

export type AudioArtifactsConfiguration = typeof AudioArtifactsConfigurationSchema.infer

export const ArtifactsStateSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'ArtifactsState',
})

export type ArtifactsState = typeof ArtifactsStateSchema.infer

export const VideoMuxTypeSchema = type("'VideoOnly'").configure({ ref: 'VideoMuxType' })

export type VideoMuxType = typeof VideoMuxTypeSchema.infer

export const VideoArtifactsConfigurationSchema = type({
  State: type(ArtifactsStateSchema).and(
    type('unknown').describe('Indicates whether the video artifact is enabled or disabled.'),
  ),
  'MuxType?': type(VideoMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the video artifact configuration object.'),
  ),
})
  .describe('The video artifact configuration object.')
  .configure({ ref: 'VideoArtifactsConfiguration' })

export type VideoArtifactsConfiguration = typeof VideoArtifactsConfigurationSchema.infer

export const ContentMuxTypeSchema = type("'ContentOnly'").configure({ ref: 'ContentMuxType' })

export type ContentMuxType = typeof ContentMuxTypeSchema.infer

export const ContentArtifactsConfigurationSchema = type({
  State: type(ArtifactsStateSchema).and(
    type('unknown').describe('Indicates whether the content artifact is enabled or disabled.'),
  ),
  'MuxType?': type(ContentMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the artifact configuration.'),
  ),
})
  .describe('The content artifact object.')
  .configure({ ref: 'ContentArtifactsConfiguration' })

export type ContentArtifactsConfiguration = typeof ContentArtifactsConfigurationSchema.infer

export const ArtifactsConfigurationSchema = type({
  Audio: type(AudioArtifactsConfigurationSchema).and(
    type('unknown').describe('The configuration for the audio artifacts.'),
  ),
  Video: type(VideoArtifactsConfigurationSchema).and(
    type('unknown').describe('The configuration for the video artifacts.'),
  ),
  Content: type(ContentArtifactsConfigurationSchema).and(
    type('unknown').describe('The configuration for the content artifacts.'),
  ),
})
  .describe('The configuration for the artifacts.')
  .configure({ ref: 'ArtifactsConfiguration' })

export type ArtifactsConfiguration = typeof ArtifactsConfigurationSchema.infer

export const ChimeSdkMeetingConfigurationSchema = type({
  'SourceConfiguration?': type(SourceConfigurationSchema).and(
    type('unknown').describe('The source configuration for a specified media capture pipeline.'),
  ),
  'ArtifactsConfiguration?': type(ArtifactsConfigurationSchema).and(
    type('unknown').describe('The configuration for the artifacts in an Amazon Chime SDK meeting.'),
  ),
})
  .describe(
    'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
  )
  .configure({ ref: 'ChimeSdkMeetingConfiguration' })

export type ChimeSdkMeetingConfiguration = typeof ChimeSdkMeetingConfigurationSchema.infer

export const MediaCapturePipelineSchema = type({
  'MediaPipelineId?': type(GuidStringSchema).and(
    type('unknown').describe('The ID of a media capture pipeline.'),
  ),
  'SourceType?': type(MediaPipelineSourceTypeSchema).and(
    type('unknown').describe(
      'Source type from which media artifacts are saved. You must use <code>ChimeMeeting</code>.',
    ),
  ),
  'SourceArn?': type(ArnSchema).and(
    type('unknown').describe('ARN of the source from which the media artifacts will be saved.'),
  ),
  'Status?': type(MediaPipelineStatusSchema).and(
    type('unknown').describe('The status of the media capture pipeline.'),
  ),
  'SinkType?': type(MediaPipelineSinkTypeSchema).and(
    type('unknown').describe(
      'Destination type to which the media artifacts are saved. You must use an S3 Bucket.',
    ),
  ),
  'SinkArn?': type(ArnSchema).and(
    type('unknown').describe('ARN of the destination to which the media artifacts are saved.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The time at which the capture pipeline was created, in ISO 8601 format.',
    ),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The time at which the capture pipeline was updated, in ISO 8601 format.',
    ),
  ),
  'ChimeSdkMeetingConfiguration?': type(ChimeSdkMeetingConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
    ),
  ),
})
  .describe(
    'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
  )
  .configure({ ref: 'MediaCapturePipeline' })

export type MediaCapturePipeline = typeof MediaCapturePipelineSchema.infer

export const CreateMediaCapturePipelineResponseSchema = type({
  'MediaCapturePipeline?': type(MediaCapturePipelineSchema).and(
    type('unknown').describe(
      'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
    ),
  ),
}).configure({ ref: 'CreateMediaCapturePipelineResponse' })

export type CreateMediaCapturePipelineResponse =
  typeof CreateMediaCapturePipelineResponseSchema.infer

export const ExternalMeetingIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ExternalMeetingIdType' })

export type ExternalMeetingIdType = typeof ExternalMeetingIdTypeSchema.infer

export const UriTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'UriType' })

export type UriType = typeof UriTypeSchema.infer

export const MediaPlacementSchema = type({
  'AudioHostUrl?': type(UriTypeSchema).and(type('unknown').describe('The audio host URL.')),
  'AudioFallbackUrl?': type(UriTypeSchema).and(type('unknown').describe('The audio fallback URL.')),
  'ScreenDataUrl?': type(UriTypeSchema).and(type('unknown').describe('The screen data URL.')),
  'ScreenSharingUrl?': type(UriTypeSchema).and(type('unknown').describe('The screen sharing URL.')),
  'ScreenViewingUrl?': type(UriTypeSchema).and(type('unknown').describe('The screen viewing URL.')),
  'SignalingUrl?': type(UriTypeSchema).and(type('unknown').describe('The signaling URL.')),
  'TurnControlUrl?': type(UriTypeSchema).and(type('unknown').describe('The turn control URL.')),
  'EventIngestionUrl?': type(UriTypeSchema).and(
    type('unknown').describe('The event ingestion URL to which you send client meeting events.'),
  ),
})
  .describe(
    'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
  )
  .configure({ ref: 'MediaPlacement' })

export type MediaPlacement = typeof MediaPlacementSchema.infer

export const MeetingSchema = type({
  'MeetingId?': type(GuidStringSchema).and(
    type('unknown').describe('The Amazon Chime SDK meeting ID.'),
  ),
  'ExternalMeetingId?': type(ExternalMeetingIdTypeSchema).and(
    type('unknown').describe('The external meeting ID.'),
  ),
  'MediaPlacement?': type(MediaPlacementSchema).and(
    type('unknown').describe('The media placement for the meeting.'),
  ),
  'MediaRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The Region in which you create the meeting. Available values: <code>af-south-1</code>, <code>ap-northeast-1</code>, <code>ap-northeast-2</code>, <code>ap-south-1</code>, <code>ap-southeast-1</code>, <code>ap-southeast-2</code>, <code>ca-central-1</code>, <code>eu-central-1</code>, <code>eu-north-1</code>, <code>eu-south-1</code>, <code>eu-west-1</code>, <code>eu-west-2</code>, <code>eu-west-3</code>, <code>sa-east-1</code>, <code>us-east-1</code>, <code>us-east-2</code>, <code>us-west-1</code>, <code>us-west-2</code>.',
    ),
  ),
})
  .describe('A meeting created using the Amazon Chime SDK.')
  .configure({ ref: 'Meeting' })

export type Meeting = typeof MeetingSchema.infer

export const CreateMeetingResponseSchema = type({
  'Meeting?': type(MeetingSchema).and(
    type('unknown').describe(
      ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
    ),
  ),
}).configure({ ref: 'CreateMeetingResponse' })

export type CreateMeetingResponse = typeof CreateMeetingResponseSchema.infer

export const CreateMeetingDialOutResponseSchema = type({
  'TransactionId?': type(GuidStringSchema).and(
    type('unknown').describe('Unique ID that tracks API calls.'),
  ),
}).configure({ ref: 'CreateMeetingDialOutResponse' })

export type CreateMeetingDialOutResponse = typeof CreateMeetingDialOutResponseSchema.infer

export const CreateMeetingWithAttendeesResponseSchema = type({
  'Meeting?': type(MeetingSchema).and(
    type('unknown').describe('A meeting created using the Amazon Chime SDK.'),
  ),
  'Attendees?': type(AttendeeListSchema).and(
    type('unknown').describe('The attendee information, including attendees IDs and join tokens.'),
  ),
  'Errors?': type(BatchCreateAttendeeErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'CreateMeetingWithAttendeesResponse' })

export type CreateMeetingWithAttendeesResponse =
  typeof CreateMeetingWithAttendeesResponseSchema.infer

export const PhoneNumberOrderStatusSchema = type(
  "'Processing' | 'Successful' | 'Failed' | 'Partial'",
).configure({ ref: 'PhoneNumberOrderStatus' })

export type PhoneNumberOrderStatus = typeof PhoneNumberOrderStatusSchema.infer

export const OrderedPhoneNumberStatusSchema = type(
  "'Processing' | 'Acquired' | 'Failed'",
).configure({ ref: 'OrderedPhoneNumberStatus' })

export type OrderedPhoneNumberStatus = typeof OrderedPhoneNumberStatusSchema.infer

export const OrderedPhoneNumberSchema = type({
  'E164PhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number, in E.164 format.'),
  ),
  'Status?': type(OrderedPhoneNumberStatusSchema).and(
    type('unknown').describe('The phone number status.'),
  ),
})
  .describe('A phone number for which an order has been placed.')
  .configure({ ref: 'OrderedPhoneNumber' })

export type OrderedPhoneNumber = typeof OrderedPhoneNumberSchema.infer

export const OrderedPhoneNumberListSchema = type(OrderedPhoneNumberSchema)
  .array()
  .configure({ ref: 'OrderedPhoneNumberList' })

export type OrderedPhoneNumberList = typeof OrderedPhoneNumberListSchema.infer

export const PhoneNumberOrderSchema = type({
  'PhoneNumberOrderId?': type(GuidStringSchema).and(
    type('unknown').describe('The phone number order ID.'),
  ),
  'ProductType?': type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The phone number order product type.'),
  ),
  'Status?': type(PhoneNumberOrderStatusSchema).and(
    type('unknown').describe('The status of the phone number order.'),
  ),
  'OrderedPhoneNumbers?': type(OrderedPhoneNumberListSchema).and(
    type('unknown').describe(
      'The ordered phone number details, such as the phone number in E.164 format and the phone number status.',
    ),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The phone number order creation time stamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated phone number order time stamp, in ISO 8601 format.'),
  ),
})
  .describe('The details of a phone number order created for Amazon Chime.')
  .configure({ ref: 'PhoneNumberOrder' })

export type PhoneNumberOrder = typeof PhoneNumberOrderSchema.infer

export const CreatePhoneNumberOrderResponseSchema = type({
  'PhoneNumberOrder?': type(PhoneNumberOrderSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
}).configure({ ref: 'CreatePhoneNumberOrderResponse' })

export type CreatePhoneNumberOrderResponse = typeof CreatePhoneNumberOrderResponseSchema.infer

export const NonEmptyString128Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'NonEmptyString128' })

export type NonEmptyString128 = typeof NonEmptyString128Schema.infer

export const String128Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'String128' })

export type String128 = typeof String128Schema.infer

export const ProxySessionStatusSchema = type("'Open' | 'InProgress' | 'Closed'").configure({
  ref: 'ProxySessionStatus',
})

export type ProxySessionStatus = typeof ProxySessionStatusSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1').configure({
  ref: 'PositiveInteger',
})

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const CapabilitySchema = type("'Voice' | 'SMS'").configure({ ref: 'Capability' })

export type Capability = typeof CapabilitySchema.infer

export const CapabilityListSchema = type(CapabilitySchema)
  .array()
  .configure({ ref: 'CapabilityList' })

export type CapabilityList = typeof CapabilityListSchema.infer

export const ParticipantSchema = type({
  'PhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe("The participant's phone number."),
  ),
  'ProxyPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe("The participant's proxy phone number."),
  ),
})
  .describe(
    'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
  )
  .configure({ ref: 'Participant' })

export type Participant = typeof ParticipantSchema.infer

export const ParticipantsSchema = type(ParticipantSchema).array().configure({ ref: 'Participants' })

export type Participants = typeof ParticipantsSchema.infer

export const NumberSelectionBehaviorSchema = type("'PreferSticky' | 'AvoidSticky'").configure({
  ref: 'NumberSelectionBehavior',
})

export type NumberSelectionBehavior = typeof NumberSelectionBehaviorSchema.infer

export const GeoMatchLevelSchema = type("'Country' | 'AreaCode'").configure({
  ref: 'GeoMatchLevel',
})

export type GeoMatchLevel = typeof GeoMatchLevelSchema.infer

export const CountrySchema = type('string')
  .and(/^$|^[A-Z]{2,2}$/)
  .configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const AreaCodeSchema = type('string')
  .and(/^$|^[0-9]{3,3}$/)
  .configure({ ref: 'AreaCode' })

export type AreaCode = typeof AreaCodeSchema.infer

export const GeoMatchParamsSchema = type({
  Country: type(CountrySchema).and(type('unknown').describe('The country.')),
  AreaCode: type(AreaCodeSchema).and(type('unknown').describe('The area code.')),
})
  .describe('The country and area code for a proxy phone number in a proxy phone session.')
  .configure({ ref: 'GeoMatchParams' })

export type GeoMatchParams = typeof GeoMatchParamsSchema.infer

export const ProxySessionSchema = type({
  'VoiceConnectorId?': type(NonEmptyString128Schema).and(
    type('unknown').describe('The Amazon Chime voice connector ID.'),
  ),
  'ProxySessionId?': type(NonEmptyString128Schema).and(
    type('unknown').describe('The proxy session ID.'),
  ),
  'Name?': type(String128Schema).and(type('unknown').describe('The name of the proxy session.')),
  'Status?': type(ProxySessionStatusSchema).and(
    type('unknown').describe('The status of the proxy session.'),
  ),
  'ExpiryMinutes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The number of minutes allowed for the proxy session.'),
  ),
  'Capabilities?': type(CapabilityListSchema).and(
    type('unknown').describe('The proxy session capabilities.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The created time stamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated time stamp, in ISO 8601 format.'),
  ),
  'EndedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The ended time stamp, in ISO 8601 format.'),
  ),
  'Participants?': type(ParticipantsSchema).and(
    type('unknown').describe('The proxy session participants.'),
  ),
  'NumberSelectionBehavior?': type(NumberSelectionBehaviorSchema).and(
    type('unknown').describe(
      'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
    ),
  ),
  'GeoMatchLevel?': type(GeoMatchLevelSchema).and(
    type('unknown').describe(
      'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
    ),
  ),
  'GeoMatchParams?': type(GeoMatchParamsSchema).and(
    type('unknown').describe('The country and area code for the proxy phone number.'),
  ),
})
  .describe('The proxy session for an Amazon Chime Voice Connector.')
  .configure({ ref: 'ProxySession' })

export type ProxySession = typeof ProxySessionSchema.infer

export const CreateProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
}).configure({ ref: 'CreateProxySessionResponse' })

export type CreateProxySessionResponse = typeof CreateProxySessionResponseSchema.infer

export const RoomSchema = type({
  'RoomId?': type(NonEmptyStringSchema).and(type('unknown').describe('The room ID.')),
  'Name?': type(SensitiveStringSchema).and(type('unknown').describe('The room name.')),
  'AccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime account ID.'),
  ),
  'CreatedBy?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the room creator.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The room creation timestamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The room update timestamp, in ISO 8601 format.'),
  ),
})
  .describe('The Amazon Chime chat room details.')
  .configure({ ref: 'Room' })

export type Room = typeof RoomSchema.infer

export const CreateRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
}).configure({ ref: 'CreateRoomResponse' })

export type CreateRoomResponse = typeof CreateRoomResponseSchema.infer

export const MemberTypeSchema = type("'User' | 'Bot' | 'Webhook'").configure({ ref: 'MemberType' })

export type MemberType = typeof MemberTypeSchema.infer

export const MemberSchema = type({
  'MemberId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The member ID (user ID or bot ID).'),
  ),
  'MemberType?': type(MemberTypeSchema).and(type('unknown').describe('The member type.')),
  'Email?': type(SensitiveStringSchema).and(type('unknown').describe('The member email address.')),
  'FullName?': type(SensitiveStringSchema).and(type('unknown').describe('The member name.')),
  'AccountId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime account ID.'),
  ),
})
  .describe('The member details, such as email address, name, member ID, and member type.')
  .configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const RoomMembershipSchema = type({
  'RoomId?': type(NonEmptyStringSchema).and(type('unknown').describe('The room ID.')),
  'Member?': type(MemberSchema).and(
    type('unknown').describe(
      'The member details, such as email address, name, member ID, and member type.',
    ),
  ),
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The membership role.')),
  'InvitedBy?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The identifier of the user that invited the room member.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The room membership update timestamp, in ISO 8601 format.'),
  ),
})
  .describe('The room membership details.')
  .configure({ ref: 'RoomMembership' })

export type RoomMembership = typeof RoomMembershipSchema.infer

export const CreateRoomMembershipResponseSchema = type({
  'RoomMembership?': type(RoomMembershipSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
}).configure({ ref: 'CreateRoomMembershipResponse' })

export type CreateRoomMembershipResponse = typeof CreateRoomMembershipResponseSchema.infer

export const SipMediaApplicationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SipMediaApplicationName' })

export type SipMediaApplicationName = typeof SipMediaApplicationNameSchema.infer

export const FunctionArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'FunctionArn' })

export type FunctionArn = typeof FunctionArnSchema.infer

export const SipMediaApplicationEndpointSchema = type({
  'LambdaArn?': type(FunctionArnSchema).and(
    type('unknown').describe(
      'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
    ),
  ),
})
  .describe('The endpoint assigned to the SIP media application.')
  .configure({ ref: 'SipMediaApplicationEndpoint' })

export type SipMediaApplicationEndpoint = typeof SipMediaApplicationEndpointSchema.infer

export const SipMediaApplicationEndpointListSchema = type(
  type(SipMediaApplicationEndpointSchema).array(),
)
  .and(type('unknown[] == 1'))
  .configure({ ref: 'SipMediaApplicationEndpointList' })

export type SipMediaApplicationEndpointList = typeof SipMediaApplicationEndpointListSchema.infer

export const SipMediaApplicationSchema = type({
  'SipMediaApplicationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The SIP media application ID.'),
  ),
  'AwsRegion?': type(StringSchema).and(
    type('unknown').describe('The AWS Region in which the SIP media application is created.'),
  ),
  'Name?': type(SipMediaApplicationNameSchema).and(
    type('unknown').describe('The name of the SIP media application.'),
  ),
  'Endpoints?': type(SipMediaApplicationEndpointListSchema).and(
    type('unknown').describe(
      'List of endpoints for SIP media application. Currently, only one endpoint per SIP media application is permitted.',
    ),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The SIP media application creation timestamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The SIP media application updated timestamp, in ISO 8601 format.'),
  ),
})
  .describe(
    'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
  )
  .configure({ ref: 'SipMediaApplication' })

export type SipMediaApplication = typeof SipMediaApplicationSchema.infer

export const CreateSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The SIP media application details.'),
  ),
}).configure({ ref: 'CreateSipMediaApplicationResponse' })

export type CreateSipMediaApplicationResponse = typeof CreateSipMediaApplicationResponseSchema.infer

export const SipMediaApplicationCallSchema = type({
  'TransactionId?': type(GuidStringSchema).and(
    type('unknown').describe('The transaction ID of a call.'),
  ),
})
  .describe('A <code>Call</code> instance for a SIP media application.')
  .configure({ ref: 'SipMediaApplicationCall' })

export type SipMediaApplicationCall = typeof SipMediaApplicationCallSchema.infer

export const CreateSipMediaApplicationCallResponseSchema = type({
  'SipMediaApplicationCall?': type(SipMediaApplicationCallSchema).and(
    type('unknown').describe('The actual call.'),
  ),
}).configure({ ref: 'CreateSipMediaApplicationCallResponse' })

export type CreateSipMediaApplicationCallResponse =
  typeof CreateSipMediaApplicationCallResponseSchema.infer

export const SipRuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SipRuleName' })

export type SipRuleName = typeof SipRuleNameSchema.infer

export const SipRuleTriggerTypeSchema = type("'ToPhoneNumber' | 'RequestUriHostname'").configure({
  ref: 'SipRuleTriggerType',
})

export type SipRuleTriggerType = typeof SipRuleTriggerTypeSchema.infer

export const SipApplicationPrioritySchema = type('number.integer >= 1').configure({
  ref: 'SipApplicationPriority',
})

export type SipApplicationPriority = typeof SipApplicationPrioritySchema.infer

export const SipRuleTargetApplicationSchema = type({
  'SipMediaApplicationId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The SIP media application ID.'),
  ),
  'Priority?': type(SipApplicationPrioritySchema).and(
    type('unknown').describe('Priority of the SIP media application in the target list.'),
  ),
  'AwsRegion?': type(StringSchema).and(
    type('unknown').describe('The AWS Region of the target application.'),
  ),
})
  .describe(
    'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
  )
  .configure({ ref: 'SipRuleTargetApplication' })

export type SipRuleTargetApplication = typeof SipRuleTargetApplicationSchema.infer

export const SipRuleTargetApplicationListSchema = type(type(SipRuleTargetApplicationSchema).array())
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'SipRuleTargetApplicationList' })

export type SipRuleTargetApplicationList = typeof SipRuleTargetApplicationListSchema.infer

export const SipRuleSchema = type({
  'SipRuleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The SIP rule ID.')),
  'Name?': type(SipRuleNameSchema).and(type('unknown').describe('The name of the SIP rule.')),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the SIP rule is enabled or disabled. You must disable a rule before you can delete it.',
    ),
  ),
  'TriggerType?': type(SipRuleTriggerTypeSchema).and(
    type('unknown').describe(
      'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
    ),
  ),
  'TriggerValue?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If <code>TriggerType</code> is <code>RequestUriHostname</code>, then the value can be the outbound host name of the Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, then the value can be a customer-owned phone number in E164 format. <code>SipRule</code> is triggered when a SIP rule requests host name or <code>ToPhoneNumber</code> matches in the incoming SIP request.',
    ),
  ),
  'TargetApplications?': type(SipRuleTargetApplicationListSchema).and(
    type('unknown').describe(
      'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
    ),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The time at which the SIP rule was created, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The time at which the SIP rule was last updated, in ISO 8601 format.',
    ),
  ),
})
  .describe(
    'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
  )
  .configure({ ref: 'SipRule' })

export type SipRule = typeof SipRuleSchema.infer

export const CreateSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(
    type('unknown').describe(
      'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
    ),
  ),
}).configure({ ref: 'CreateSipRuleResponse' })

export type CreateSipRuleResponse = typeof CreateSipRuleResponseSchema.infer

export const EmailAddressSchema = type('string')
  .and(/.+@.+\..+/)
  .configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const RegistrationStatusSchema = type(
  "'Unregistered' | 'Registered' | 'Suspended'",
).configure({ ref: 'RegistrationStatus' })

export type RegistrationStatus = typeof RegistrationStatusSchema.infer

export const InviteStatusSchema = type("'Pending' | 'Accepted' | 'Failed'").configure({
  ref: 'InviteStatus',
})

export type InviteStatus = typeof InviteStatusSchema.infer

export const UserSchema = type({
  UserId: type(StringSchema).and(type('unknown').describe('The user ID.')),
  'AccountId?': type(StringSchema).and(type('unknown').describe('The Amazon Chime account ID.')),
  'PrimaryEmail?': type(EmailAddressSchema).and(
    type('unknown').describe('The primary email address of the user.'),
  ),
  'PrimaryProvisionedNumber?': type(SensitiveStringSchema).and(
    type('unknown').describe('The primary phone number associated with the user.'),
  ),
  'DisplayName?': type(SensitiveStringSchema).and(
    type('unknown').describe('The display name of the user.'),
  ),
  'LicenseType?': type(LicenseSchema).and(
    type('unknown').describe('The license type for the user.'),
  ),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
  'UserRegistrationStatus?': type(RegistrationStatusSchema).and(
    type('unknown').describe('The user registration status.'),
  ),
  'UserInvitationStatus?': type(InviteStatusSchema).and(
    type('unknown').describe('The user invite status.'),
  ),
  'RegisteredOn?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('Date and time when the user is registered, in ISO 8601 format.'),
  ),
  'InvitedOn?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'Date and time when the user is invited to the Amazon Chime account, in ISO 8601 format.',
    ),
  ),
  'AlexaForBusinessMetadata?': type(AlexaForBusinessMetadataSchema).and(
    type('unknown').describe('The Alexa for Business metadata.'),
  ),
  'PersonalPIN?': type(StringSchema).and(
    type('unknown').describe("The user's personal meeting PIN."),
  ),
})
  .describe('The user on the Amazon Chime account.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const CreateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user on the Amazon Chime account.')),
}).configure({ ref: 'CreateUserResponse' })

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const VoiceConnectorAwsRegionSchema = type("'us-east-1' | 'us-west-2'").configure({
  ref: 'VoiceConnectorAwsRegion',
})

export type VoiceConnectorAwsRegion = typeof VoiceConnectorAwsRegionSchema.infer

export const VoiceConnectorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'VoiceConnectorName' })

export type VoiceConnectorName = typeof VoiceConnectorNameSchema.infer

export const VoiceConnectorSchema = type({
  'VoiceConnectorId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector ID.'),
  ),
  'AwsRegion?': type(VoiceConnectorAwsRegionSchema).and(
    type('unknown').describe(
      ' The AWS Region in which the Amazon Chime Voice Connector is created. Default: <code>us-east-1</code>. ',
    ),
  ),
  'Name?': type(VoiceConnectorNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector.'),
  ),
  'OutboundHostName?': type(StringSchema).and(
    type('unknown').describe('The outbound host name for the Amazon Chime Voice Connector.'),
  ),
  'RequireEncryption?': type(BooleanSchema).and(
    type('unknown').describe(
      'Designates whether encryption is required for the Amazon Chime Voice Connector.',
    ),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The Amazon Chime Voice Connector creation timestamp, in ISO 8601 format.',
    ),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The updated Amazon Chime Voice Connector timestamp, in ISO 8601 format.',
    ),
  ),
  'VoiceConnectorArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the specified Amazon Chime Voice Connector.'),
  ),
})
  .describe(
    'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
  )
  .configure({ ref: 'VoiceConnector' })

export type VoiceConnector = typeof VoiceConnectorSchema.infer

export const CreateVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector details.'),
  ),
}).configure({ ref: 'CreateVoiceConnectorResponse' })

export type CreateVoiceConnectorResponse = typeof CreateVoiceConnectorResponseSchema.infer

export const VoiceConnectorGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'VoiceConnectorGroupName' })

export type VoiceConnectorGroupName = typeof VoiceConnectorGroupNameSchema.infer

export const VoiceConnectorItemPrioritySchema = type(
  'number.integer >= 1 & number.integer <= 99',
).configure({ ref: 'VoiceConnectorItemPriority' })

export type VoiceConnectorItemPriority = typeof VoiceConnectorItemPrioritySchema.infer

export const VoiceConnectorItemSchema = type({
  VoiceConnectorId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector ID.'),
  ),
  Priority: type(VoiceConnectorItemPrioritySchema).and(
    type('unknown').describe(
      'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
    ),
  ),
})
  .describe(
    'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
  )
  .configure({ ref: 'VoiceConnectorItem' })

export type VoiceConnectorItem = typeof VoiceConnectorItemSchema.infer

export const VoiceConnectorItemListSchema = type(VoiceConnectorItemSchema)
  .array()
  .configure({ ref: 'VoiceConnectorItemList' })

export type VoiceConnectorItemList = typeof VoiceConnectorItemListSchema.infer

export const VoiceConnectorGroupSchema = type({
  'VoiceConnectorGroupId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector group ID.'),
  ),
  'Name?': type(VoiceConnectorGroupNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector group.'),
  ),
  'VoiceConnectorItems?': type(VoiceConnectorItemListSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connectors to which to route inbound calls.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The Amazon Chime Voice Connector group creation time stamp, in ISO 8601 format.',
    ),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The updated Amazon Chime Voice Connector group time stamp, in ISO 8601 format.',
    ),
  ),
  'VoiceConnectorGroupArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ARN of the specified Amazon Chime Voice Connector group.'),
  ),
})
  .describe(
    'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
  )
  .configure({ ref: 'VoiceConnectorGroup' })

export type VoiceConnectorGroup = typeof VoiceConnectorGroupSchema.infer

export const CreateVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector group details.'),
  ),
}).configure({ ref: 'CreateVoiceConnectorGroupResponse' })

export type CreateVoiceConnectorGroupResponse = typeof CreateVoiceConnectorGroupResponseSchema.infer

export const DeleteAccountResponseSchema = type({}).configure({ ref: 'DeleteAccountResponse' })

export type DeleteAccountResponse = typeof DeleteAccountResponseSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown').configure({
  ref: 'UnprocessableEntityException',
})

export type UnprocessableEntityException = typeof UnprocessableEntityExceptionSchema.infer

export const NonEmptyResourceNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'NonEmptyResourceName' })

export type NonEmptyResourceName = typeof NonEmptyResourceNameSchema.infer

export const MetadataSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AppInstanceSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the messaging instance.'),
  ),
  'Name?': type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name of an <code>AppInstance</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of an <code>AppInstance</code>.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which an <code>AppInstance</code> was created. In epoch milliseconds.',
    ),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time an <code>AppInstance</code> was last updated. In epoch milliseconds.',
    ),
  ),
})
  .describe(
    'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
  )
  .configure({ ref: 'AppInstance' })

export type AppInstance = typeof AppInstanceSchema.infer

export const DescribeAppInstanceResponseSchema = type({
  'AppInstance?': type(AppInstanceSchema).and(
    type('unknown').describe(
      'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
    ),
  ),
}).configure({ ref: 'DescribeAppInstanceResponse' })

export type DescribeAppInstanceResponse = typeof DescribeAppInstanceResponseSchema.infer

export const AppInstanceAdminSchema = type({
  'Admin?': type(IdentitySchema).and(
    type('unknown').describe('The <code>AppInstanceAdmin</code> data.'),
  ),
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe(
      'The ARN of the <code>AppInstance</code> for which the user is an administrator.',
    ),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which an administrator was created.'),
  ),
})
  .describe('The details of an <code>AppInstanceAdmin</code>.')
  .configure({ ref: 'AppInstanceAdmin' })

export type AppInstanceAdmin = typeof AppInstanceAdminSchema.infer

export const DescribeAppInstanceAdminResponseSchema = type({
  'AppInstanceAdmin?': type(AppInstanceAdminSchema).and(
    type('unknown').describe(
      'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
    ),
  ),
}).configure({ ref: 'DescribeAppInstanceAdminResponse' })

export type DescribeAppInstanceAdminResponse = typeof DescribeAppInstanceAdminResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'UserName' })

export type UserName = typeof UserNameSchema.infer

export const AppInstanceUserSchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstanceUser</code>.'),
  ),
  'Name?': type(UserNameSchema).and(
    type('unknown').describe('The name of the <code>AppInstanceUser</code>.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the <code>AppInstanceUser</code> was created.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the <code>AppInstanceUser</code>.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the <code>AppInstanceUser</code> was last updated.',
    ),
  ),
})
  .describe('The details of an <code>AppInstanceUser</code>.')
  .configure({ ref: 'AppInstanceUser' })

export type AppInstanceUser = typeof AppInstanceUserSchema.infer

export const DescribeAppInstanceUserResponseSchema = type({
  'AppInstanceUser?': type(AppInstanceUserSchema).and(
    type('unknown').describe('The name of the <code>AppInstanceUser</code>.'),
  ),
}).configure({ ref: 'DescribeAppInstanceUserResponse' })

export type DescribeAppInstanceUserResponse = typeof DescribeAppInstanceUserResponseSchema.infer

export const ChannelModeSchema = type("'UNRESTRICTED' | 'RESTRICTED'").configure({
  ref: 'ChannelMode',
})

export type ChannelMode = typeof ChannelModeSchema.infer

export const ChannelPrivacySchema = type("'PUBLIC' | 'PRIVATE'").configure({
  ref: 'ChannelPrivacy',
})

export type ChannelPrivacy = typeof ChannelPrivacySchema.infer

export const ChannelSchema = type({
  'Name?': type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name of the channel.'),
  ),
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'Mode?': type(ChannelModeSchema).and(type('unknown').describe('The mode of the channel.')),
  'Privacy?': type(ChannelPrivacySchema).and(
    type('unknown').describe("The channel's privacy setting."),
  ),
  'Metadata?': type(MetadataSchema).and(type('unknown').describe("The channel's metadata.")),
  'CreatedBy?': type(IdentitySchema).and(
    type('unknown').describe('The <code>AppInstanceUser</code> who created the channel.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the <code>AppInstanceUser</code> created the channel.',
    ),
  ),
  'LastMessageTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a member sent the last message in the channel.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a channel was last updated.'),
  ),
})
  .describe('The details of a channel.')
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const DescribeChannelResponseSchema = type({
  'Channel?': type(ChannelSchema).and(type('unknown').describe('The channel details.')),
}).configure({ ref: 'DescribeChannelResponse' })

export type DescribeChannelResponse = typeof DescribeChannelResponseSchema.infer

export const ChannelBanSchema = type({
  'Member?': type(IdentitySchema).and(
    type('unknown').describe('The member being banned from the channel.'),
  ),
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the channel from which a member is being banned.'),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the ban was created.'),
  ),
  'CreatedBy?': type(IdentitySchema).and(
    type('unknown').describe('The <code>AppInstanceUser</code> who created the ban.'),
  ),
})
  .describe('The details of a channel ban.')
  .configure({ ref: 'ChannelBan' })

export type ChannelBan = typeof ChannelBanSchema.infer

export const DescribeChannelBanResponseSchema = type({
  'ChannelBan?': type(ChannelBanSchema).and(type('unknown').describe('The details of the ban.')),
}).configure({ ref: 'DescribeChannelBanResponse' })

export type DescribeChannelBanResponse = typeof DescribeChannelBanResponseSchema.infer

export const ChannelMembershipSchema = type({
  'InvitedBy?': type(IdentitySchema).and(
    type('unknown').describe('The identifier of the member who invited another member.'),
  ),
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe('The membership type set for the channel member.'),
  ),
  'Member?': type(IdentitySchema).and(type('unknown').describe('The data of the channel member.')),
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe("The ARN of the member's channel."),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the channel membership was created.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a channel membership was last updated.'),
  ),
})
  .describe('The details of a channel member.')
  .configure({ ref: 'ChannelMembership' })

export type ChannelMembership = typeof ChannelMembershipSchema.infer

export const DescribeChannelMembershipResponseSchema = type({
  'ChannelMembership?': type(ChannelMembershipSchema).and(
    type('unknown').describe('The details of the membership.'),
  ),
}).configure({ ref: 'DescribeChannelMembershipResponse' })

export type DescribeChannelMembershipResponse = typeof DescribeChannelMembershipResponseSchema.infer

export const ChannelSummarySchema = type({
  'Name?': type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name of the channel.'),
  ),
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'Mode?': type(ChannelModeSchema).and(type('unknown').describe('The mode of the channel.')),
  'Privacy?': type(ChannelPrivacySchema).and(
    type('unknown').describe('The privacy setting of the channel.'),
  ),
  'Metadata?': type(MetadataSchema).and(type('unknown').describe('The metadata of the channel.')),
  'LastMessageTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the last message in a channel was sent.'),
  ),
})
  .describe('Summary of the details of a <code>Channel</code>.')
  .configure({ ref: 'ChannelSummary' })

export type ChannelSummary = typeof ChannelSummarySchema.infer

export const AppInstanceUserMembershipSummarySchema = type({
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe('The type of <code>ChannelMembership</code>.'),
  ),
  'ReadMarkerTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was last read.'),
  ),
})
  .describe('Summary of the membership details of an <code>AppInstanceUser</code>.')
  .configure({ ref: 'AppInstanceUserMembershipSummary' })

export type AppInstanceUserMembershipSummary = typeof AppInstanceUserMembershipSummarySchema.infer

export const ChannelMembershipForAppInstanceUserSummarySchema = type({
  'ChannelSummary?': type(ChannelSummarySchema).and(
    type('unknown').describe('Summary of the details of a <code>Channel</code>.'),
  ),
  'AppInstanceUserMembershipSummary?': type(AppInstanceUserMembershipSummarySchema).and(
    type('unknown').describe(
      'Summary of the membership details of an <code>AppInstanceUser</code>.',
    ),
  ),
})
  .describe('Summary of the channel membership details of an <code>AppInstanceUser</code>.')
  .configure({ ref: 'ChannelMembershipForAppInstanceUserSummary' })

export type ChannelMembershipForAppInstanceUserSummary =
  typeof ChannelMembershipForAppInstanceUserSummarySchema.infer

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = type({
  'ChannelMembership?': type(ChannelMembershipForAppInstanceUserSummarySchema).and(
    type('unknown').describe('The channel to which a user belongs.'),
  ),
}).configure({ ref: 'DescribeChannelMembershipForAppInstanceUserResponse' })

export type DescribeChannelMembershipForAppInstanceUserResponse =
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema.infer

export const ChannelModeratedByAppInstanceUserSummarySchema = type({
  'ChannelSummary?': type(ChannelSummarySchema).and(
    type('unknown').describe('Summary of the details of a <code>Channel</code>.'),
  ),
})
  .describe('Summary of the details of a moderated channel.')
  .configure({ ref: 'ChannelModeratedByAppInstanceUserSummary' })

export type ChannelModeratedByAppInstanceUserSummary =
  typeof ChannelModeratedByAppInstanceUserSummarySchema.infer

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = type({
  'Channel?': type(ChannelModeratedByAppInstanceUserSummarySchema).and(
    type('unknown').describe('The moderated channel.'),
  ),
}).configure({ ref: 'DescribeChannelModeratedByAppInstanceUserResponse' })

export type DescribeChannelModeratedByAppInstanceUserResponse =
  typeof DescribeChannelModeratedByAppInstanceUserResponseSchema.infer

export const ChannelModeratorSchema = type({
  'Moderator?': type(IdentitySchema).and(type('unknown').describe("The moderator's data.")),
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe("The ARN of the moderator's channel."),
  ),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the moderator was created.'),
  ),
  'CreatedBy?': type(IdentitySchema).and(
    type('unknown').describe('The <code>AppInstanceUser</code> who created the moderator.'),
  ),
})
  .describe('The details of a channel moderator.')
  .configure({ ref: 'ChannelModerator' })

export type ChannelModerator = typeof ChannelModeratorSchema.infer

export const DescribeChannelModeratorResponseSchema = type({
  'ChannelModerator?': type(ChannelModeratorSchema).and(
    type('unknown').describe('The details of the channel moderator.'),
  ),
}).configure({ ref: 'DescribeChannelModeratorResponse' })

export type DescribeChannelModeratorResponse = typeof DescribeChannelModeratorResponseSchema.infer

export const DisassociatePhoneNumberFromUserResponseSchema = type({}).configure({
  ref: 'DisassociatePhoneNumberFromUserResponse',
})

export type DisassociatePhoneNumberFromUserResponse =
  typeof DisassociatePhoneNumberFromUserResponseSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorResponse' })

export type DisassociatePhoneNumbersFromVoiceConnectorResponse =
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
}).configure({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupResponse' })

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponse =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema.infer

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = type({}).configure({
  ref: 'DisassociateSigninDelegateGroupsFromAccountResponse',
})

export type DisassociateSigninDelegateGroupsFromAccountResponse =
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema.infer

export const GetAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The Amazon Chime account details.'),
  ),
}).configure({ ref: 'GetAccountResponse' })

export type GetAccountResponse = typeof GetAccountResponseSchema.infer

export const AccountSettingsSchema = type({
  'DisableRemoteControl?': type(BooleanSchema).and(
    type('unknown').describe(
      'Setting that stops or starts remote control of shared screens during meetings.',
    ),
  ),
  'EnableDialOut?': type(BooleanSchema).and(
    type('unknown').describe(
      'Setting that allows meeting participants to choose the <b>Call me at a phone number</b> option. For more information, see <a href="https://docs.aws.amazon.com/chime/latest/ug/chime-join-meeting.html">Join a Meeting without the Amazon Chime App</a>.',
    ),
  ),
})
  .describe(
    'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
  )
  .configure({ ref: 'AccountSettings' })

export type AccountSettings = typeof AccountSettingsSchema.infer

export const GetAccountSettingsResponseSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe('The Amazon Chime account settings.'),
  ),
}).configure({ ref: 'GetAccountSettingsResponse' })

export type GetAccountSettingsResponse = typeof GetAccountSettingsResponseSchema.infer

export const RetentionDaysSchema = type('number.integer >= 1 & number.integer <= 5475').configure({
  ref: 'RetentionDays',
})

export type RetentionDays = typeof RetentionDaysSchema.infer

export const ChannelRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The time in days to retain the messages in a channel.'),
  ),
})
  .describe('The details of the retention settings for a channel.')
  .configure({ ref: 'ChannelRetentionSettings' })

export type ChannelRetentionSettings = typeof ChannelRetentionSettingsSchema.infer

export const AppInstanceRetentionSettingsSchema = type({
  'ChannelRetentionSettings?': type(ChannelRetentionSettingsSchema).and(
    type('unknown').describe('The length of time in days to retain the messages in a channel.'),
  ),
})
  .describe('The details of the data-retention settings for an <code>AppInstance</code>.')
  .configure({ ref: 'AppInstanceRetentionSettings' })

export type AppInstanceRetentionSettings = typeof AppInstanceRetentionSettingsSchema.infer

export const GetAppInstanceRetentionSettingsResponseSchema = type({
  'AppInstanceRetentionSettings?': type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The retention settings for the <code>AppInstance</code>.'),
  ),
  'InitiateDeletionTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
    ),
  ),
}).configure({ ref: 'GetAppInstanceRetentionSettingsResponse' })

export type GetAppInstanceRetentionSettingsResponse =
  typeof GetAppInstanceRetentionSettingsResponseSchema.infer

export const AppInstanceDataTypeSchema = type("'Channel' | 'ChannelMessage'").configure({
  ref: 'AppInstanceDataType',
})

export type AppInstanceDataType = typeof AppInstanceDataTypeSchema.infer

export const AppInstanceStreamingConfigurationSchema = type({
  AppInstanceDataType: type(AppInstanceDataTypeSchema).and(
    type('unknown').describe('The type of data to be streamed.'),
  ),
  ResourceArn: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
})
  .describe('The details of the streaming configuration of an <code>AppInstance</code>.')
  .configure({ ref: 'AppInstanceStreamingConfiguration' })

export type AppInstanceStreamingConfiguration = typeof AppInstanceStreamingConfigurationSchema.infer

export const AppInstanceStreamingConfigurationListSchema = type(
  type(AppInstanceStreamingConfigurationSchema).array(),
)
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'AppInstanceStreamingConfigurationList' })

export type AppInstanceStreamingConfigurationList =
  typeof AppInstanceStreamingConfigurationListSchema.infer

export const GetAppInstanceStreamingConfigurationsResponseSchema = type({
  'AppInstanceStreamingConfigurations?': type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming settings.'),
  ),
}).configure({ ref: 'GetAppInstanceStreamingConfigurationsResponse' })

export type GetAppInstanceStreamingConfigurationsResponse =
  typeof GetAppInstanceStreamingConfigurationsResponseSchema.infer

export const GetAttendeeResponseSchema = type({
  'Attendee?': type(AttendeeSchema).and(
    type('unknown').describe('The Amazon Chime SDK attendee information.'),
  ),
}).configure({ ref: 'GetAttendeeResponse' })

export type GetAttendeeResponse = typeof GetAttendeeResponseSchema.infer

export const GetBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The chat bot details.')),
}).configure({ ref: 'GetBotResponse' })

export type GetBotResponse = typeof GetBotResponseSchema.infer

export const MessageIdSchema = type('string')
  .and(/[-_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MessageId' })

export type MessageId = typeof MessageIdSchema.infer

export const ContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Content' })

export type Content = typeof ContentSchema.infer

export const ChannelMessageTypeSchema = type("'STANDARD' | 'CONTROL'").configure({
  ref: 'ChannelMessageType',
})

export type ChannelMessageType = typeof ChannelMessageTypeSchema.infer

export const NonNullableBooleanSchema = type('boolean').configure({ ref: 'NonNullableBoolean' })

export type NonNullableBoolean = typeof NonNullableBooleanSchema.infer

export const ChannelMessagePersistenceTypeSchema = type(
  "'PERSISTENT' | 'NON_PERSISTENT'",
).configure({ ref: 'ChannelMessagePersistenceType' })

export type ChannelMessagePersistenceType = typeof ChannelMessagePersistenceTypeSchema.infer

export const ChannelMessageSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'MessageId?': type(MessageIdSchema).and(type('unknown').describe('The ID of a message.')),
  'Content?': type(ContentSchema).and(type('unknown').describe('The message content.')),
  'Metadata?': type(MetadataSchema).and(type('unknown').describe('The message metadata.')),
  'Type?': type(ChannelMessageTypeSchema).and(type('unknown').describe('The message type.')),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the message was created.'),
  ),
  'LastEditedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was edited.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was updated.'),
  ),
  'Sender?': type(IdentitySchema).and(type('unknown').describe('The message sender.')),
  'Redacted?': type(NonNullableBooleanSchema).and(
    type('unknown').describe('Hides the content of a message.'),
  ),
  'Persistence?': type(ChannelMessagePersistenceTypeSchema).and(
    type('unknown').describe('The persistence setting for a channel message.'),
  ),
})
  .describe('The details of a message in a channel.')
  .configure({ ref: 'ChannelMessage' })

export type ChannelMessage = typeof ChannelMessageSchema.infer

export const GetChannelMessageResponseSchema = type({
  'ChannelMessage?': type(ChannelMessageSchema).and(
    type('unknown').describe('The details of and content in the message.'),
  ),
}).configure({ ref: 'GetChannelMessageResponse' })

export type GetChannelMessageResponse = typeof GetChannelMessageResponseSchema.infer

export const EventsConfigurationSchema = type({
  'BotId?': type(StringSchema).and(type('unknown').describe('The bot ID.')),
  'OutboundEventsHTTPSEndpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe('HTTPS endpoint that allows a bot to receive outgoing events.'),
  ),
  'LambdaFunctionArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('Lambda function ARN that allows a bot to receive outgoing events.'),
  ),
})
  .describe(
    'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
  )
  .configure({ ref: 'EventsConfiguration' })

export type EventsConfiguration = typeof EventsConfigurationSchema.infer

export const GetEventsConfigurationResponseSchema = type({
  'EventsConfiguration?': type(EventsConfigurationSchema).and(
    type('unknown').describe('The events configuration details.'),
  ),
}).configure({ ref: 'GetEventsConfigurationResponse' })

export type GetEventsConfigurationResponse = typeof GetEventsConfigurationResponseSchema.infer

export const BusinessCallingSettingsSchema = type({
  'CdrBucket?': type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket designated for call detail record storage.'),
  ),
})
  .describe(
    "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
  )
  .configure({ ref: 'BusinessCallingSettings' })

export type BusinessCallingSettings = typeof BusinessCallingSettingsSchema.infer

export const VoiceConnectorSettingsSchema = type({
  'CdrBucket?': type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket designated for call detail record storage.'),
  ),
})
  .describe(
    'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
  )
  .configure({ ref: 'VoiceConnectorSettings' })

export type VoiceConnectorSettings = typeof VoiceConnectorSettingsSchema.infer

export const GetGlobalSettingsResponseSchema = type({
  'BusinessCalling?': type(BusinessCallingSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Business Calling settings.'),
  ),
  'VoiceConnector?': type(VoiceConnectorSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector settings.'),
  ),
}).configure({ ref: 'GetGlobalSettingsResponse' })

export type GetGlobalSettingsResponse = typeof GetGlobalSettingsResponseSchema.infer

export const GetMediaCapturePipelineResponseSchema = type({
  'MediaCapturePipeline?': type(MediaCapturePipelineSchema).and(
    type('unknown').describe('The media capture pipeline object.'),
  ),
}).configure({ ref: 'GetMediaCapturePipelineResponse' })

export type GetMediaCapturePipelineResponse = typeof GetMediaCapturePipelineResponseSchema.infer

export const GetMeetingResponseSchema = type({
  'Meeting?': type(MeetingSchema).and(
    type('unknown').describe('The Amazon Chime SDK meeting information.'),
  ),
}).configure({ ref: 'GetMeetingResponse' })

export type GetMeetingResponse = typeof GetMeetingResponseSchema.infer

export const UrlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'UrlType' })

export type UrlType = typeof UrlTypeSchema.infer

export const MessagingSessionEndpointSchema = type({
  'Url?': type(UrlTypeSchema).and(
    type('unknown').describe('The endpoint to which you establish a websocket connection.'),
  ),
})
  .describe('The websocket endpoint used to connect to Amazon Chime SDK messaging.')
  .configure({ ref: 'MessagingSessionEndpoint' })

export type MessagingSessionEndpoint = typeof MessagingSessionEndpointSchema.infer

export const GetMessagingSessionEndpointResponseSchema = type({
  'Endpoint?': type(MessagingSessionEndpointSchema).and(
    type('unknown').describe('The endpoint returned in the response.'),
  ),
}).configure({ ref: 'GetMessagingSessionEndpointResponse' })

export type GetMessagingSessionEndpointResponse =
  typeof GetMessagingSessionEndpointResponseSchema.infer

export const Alpha2CountryCodeSchema = type('string')
  .and(/[A-Z]{2}/)
  .configure({ ref: 'Alpha2CountryCode' })

export type Alpha2CountryCode = typeof Alpha2CountryCodeSchema.infer

export const PhoneNumberTypeSchema = type("'Local' | 'TollFree'").configure({
  ref: 'PhoneNumberType',
})

export type PhoneNumberType = typeof PhoneNumberTypeSchema.infer

export const PhoneNumberStatusSchema = type(
  "'AcquireInProgress' | 'AcquireFailed' | 'Unassigned' | 'Assigned' | 'ReleaseInProgress' | 'DeleteInProgress' | 'ReleaseFailed' | 'DeleteFailed'",
).configure({ ref: 'PhoneNumberStatus' })

export type PhoneNumberStatus = typeof PhoneNumberStatusSchema.infer

export const PhoneNumberCapabilitiesSchema = type({
  'InboundCall?': type(NullableBooleanSchema).and(
    type('unknown').describe('Allows or denies inbound calling for the specified phone number.'),
  ),
  'OutboundCall?': type(NullableBooleanSchema).and(
    type('unknown').describe('Allows or denies outbound calling for the specified phone number.'),
  ),
  'InboundSMS?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Allows or denies inbound SMS messaging for the specified phone number.',
    ),
  ),
  'OutboundSMS?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Allows or denies outbound SMS messaging for the specified phone number.',
    ),
  ),
  'InboundMMS?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Allows or denies inbound MMS messaging for the specified phone number.',
    ),
  ),
  'OutboundMMS?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Allows or denies outbound MMS messaging for the specified phone number.',
    ),
  ),
})
  .describe(
    'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
  )
  .configure({ ref: 'PhoneNumberCapabilities' })

export type PhoneNumberCapabilities = typeof PhoneNumberCapabilitiesSchema.infer

export const PhoneNumberAssociationNameSchema = type(
  "'AccountId' | 'UserId' | 'VoiceConnectorId' | 'VoiceConnectorGroupId' | 'SipRuleId'",
).configure({ ref: 'PhoneNumberAssociationName' })

export type PhoneNumberAssociationName = typeof PhoneNumberAssociationNameSchema.infer

export const PhoneNumberAssociationSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe('Contains the ID for the entity specified in Name.'),
  ),
  'Name?': type(PhoneNumberAssociationNameSchema).and(
    type('unknown').describe(
      'Defines the association with an Amazon Chime account ID, user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
    ),
  ),
  'AssociatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The timestamp of the phone number association, in ISO 8601 format.'),
  ),
})
  .describe(
    'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
  )
  .configure({ ref: 'PhoneNumberAssociation' })

export type PhoneNumberAssociation = typeof PhoneNumberAssociationSchema.infer

export const PhoneNumberAssociationListSchema = type(PhoneNumberAssociationSchema)
  .array()
  .configure({ ref: 'PhoneNumberAssociationList' })

export type PhoneNumberAssociationList = typeof PhoneNumberAssociationListSchema.infer

export const CallingNameStatusSchema = type(
  "'Unassigned' | 'UpdateInProgress' | 'UpdateSucceeded' | 'UpdateFailed'",
).configure({ ref: 'CallingNameStatus' })

export type CallingNameStatus = typeof CallingNameStatusSchema.infer

export const PhoneNumberSchema = type({
  'PhoneNumberId?': type(StringSchema).and(type('unknown').describe('The phone number ID.')),
  'E164PhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number, in E.164 format.'),
  ),
  'Country?': type(Alpha2CountryCodeSchema).and(
    type('unknown').describe('The phone number country. Format: ISO 3166-1 alpha-2.'),
  ),
  'Type?': type(PhoneNumberTypeSchema).and(type('unknown').describe('The phone number type.')),
  'ProductType?': type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The phone number product type.'),
  ),
  'Status?': type(PhoneNumberStatusSchema).and(
    type('unknown').describe('The phone number status.'),
  ),
  'Capabilities?': type(PhoneNumberCapabilitiesSchema).and(
    type('unknown').describe('The phone number capabilities.'),
  ),
  'Associations?': type(PhoneNumberAssociationListSchema).and(
    type('unknown').describe('The phone number associations.'),
  ),
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The outbound calling name associated with the phone number.'),
  ),
  'CallingNameStatus?': type(CallingNameStatusSchema).and(
    type('unknown').describe('The outbound calling name status.'),
  ),
  'CreatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The phone number creation timestamp, in ISO 8601 format.'),
  ),
  'UpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated phone number timestamp, in ISO 8601 format.'),
  ),
  'DeletionTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The deleted phone number timestamp, in ISO 8601 format.'),
  ),
})
  .describe(
    'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
  )
  .configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const GetPhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
}).configure({ ref: 'GetPhoneNumberResponse' })

export type GetPhoneNumberResponse = typeof GetPhoneNumberResponseSchema.infer

export const GetPhoneNumberOrderResponseSchema = type({
  'PhoneNumberOrder?': type(PhoneNumberOrderSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
}).configure({ ref: 'GetPhoneNumberOrderResponse' })

export type GetPhoneNumberOrderResponse = typeof GetPhoneNumberOrderResponseSchema.infer

export const GetPhoneNumberSettingsResponseSchema = type({
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The default outbound calling name for the account.'),
  ),
  'CallingNameUpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated outbound calling name timestamp, in ISO 8601 format.'),
  ),
}).configure({ ref: 'GetPhoneNumberSettingsResponse' })

export type GetPhoneNumberSettingsResponse = typeof GetPhoneNumberSettingsResponseSchema.infer

export const GetProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
}).configure({ ref: 'GetProxySessionResponse' })

export type GetProxySessionResponse = typeof GetProxySessionResponseSchema.infer

export const RoomRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days for which to retain chat-room messages.'),
  ),
})
  .describe(
    'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
  )
  .configure({ ref: 'RoomRetentionSettings' })

export type RoomRetentionSettings = typeof RoomRetentionSettingsSchema.infer

export const ConversationRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days for which to retain conversation messages.'),
  ),
})
  .describe(
    'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
  )
  .configure({ ref: 'ConversationRetentionSettings' })

export type ConversationRetentionSettings = typeof ConversationRetentionSettingsSchema.infer

export const RetentionSettingsSchema = type({
  'RoomRetentionSettings?': type(RoomRetentionSettingsSchema).and(
    type('unknown').describe('The chat room retention settings.'),
  ),
  'ConversationRetentionSettings?': type(ConversationRetentionSettingsSchema).and(
    type('unknown').describe('The chat conversation retention settings.'),
  ),
})
  .describe(
    'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
  )
  .configure({ ref: 'RetentionSettings' })

export type RetentionSettings = typeof RetentionSettingsSchema.infer

export const GetRetentionSettingsResponseSchema = type({
  'RetentionSettings?': type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
  'InitiateDeletionTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
    ),
  ),
}).configure({ ref: 'GetRetentionSettingsResponse' })

export type GetRetentionSettingsResponse = typeof GetRetentionSettingsResponseSchema.infer

export const GetRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
}).configure({ ref: 'GetRoomResponse' })

export type GetRoomResponse = typeof GetRoomResponseSchema.infer

export const GetSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The SIP media application details.'),
  ),
}).configure({ ref: 'GetSipMediaApplicationResponse' })

export type GetSipMediaApplicationResponse = typeof GetSipMediaApplicationResponseSchema.infer

export const SipMediaApplicationLoggingConfigurationSchema = type({
  'EnableSipMediaApplicationMessageLogs?': type(BooleanSchema).and(
    type('unknown').describe('Enables application message logs for the SIP media application.'),
  ),
})
  .describe('Logging configuration of the SIP media application.')
  .configure({ ref: 'SipMediaApplicationLoggingConfiguration' })

export type SipMediaApplicationLoggingConfiguration =
  typeof SipMediaApplicationLoggingConfigurationSchema.infer

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The actual logging configuration.')),
}).configure({ ref: 'GetSipMediaApplicationLoggingConfigurationResponse' })

export type GetSipMediaApplicationLoggingConfigurationResponse =
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema.infer

export const GetSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(type('unknown').describe('The SIP rule details.')),
}).configure({ ref: 'GetSipRuleResponse' })

export type GetSipRuleResponse = typeof GetSipRuleResponseSchema.infer

export const GetUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user details.')),
}).configure({ ref: 'GetUserResponse' })

export type GetUserResponse = typeof GetUserResponseSchema.infer

export const TelephonySettingsSchema = type({
  InboundCalling: type(BooleanSchema).and(
    type('unknown').describe('Allows or denies inbound calling.'),
  ),
  OutboundCalling: type(BooleanSchema).and(
    type('unknown').describe('Allows or denies outbound calling.'),
  ),
  SMS: type(BooleanSchema).and(type('unknown').describe('Allows or denies SMS messaging.')),
})
  .describe(
    'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
  )
  .configure({ ref: 'TelephonySettings' })

export type TelephonySettings = typeof TelephonySettingsSchema.infer

export const UserSettingsSchema = type({
  Telephony: type(TelephonySettingsSchema).and(
    type('unknown').describe('The telephony settings associated with the user.'),
  ),
})
  .describe(
    'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
  )
  .configure({ ref: 'UserSettings' })

export type UserSettings = typeof UserSettingsSchema.infer

export const GetUserSettingsResponseSchema = type({
  'UserSettings?': type(UserSettingsSchema).and(type('unknown').describe('The user settings.')),
}).configure({ ref: 'GetUserSettingsResponse' })

export type GetUserSettingsResponse = typeof GetUserSettingsResponseSchema.infer

export const GetVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorResponse' })

export type GetVoiceConnectorResponse = typeof GetVoiceConnectorResponseSchema.infer

export const DNISEmergencyCallingConfigurationSchema = type({
  EmergencyPhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe('The DNIS phone number to route emergency calls to, in E.164 format.'),
  ),
  'TestPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe(
      'The DNIS phone number to route test emergency calls to, in E.164 format.',
    ),
  ),
  CallingCountry: type(Alpha2CountryCodeSchema).and(
    type('unknown').describe(
      'The country from which emergency calls are allowed, in ISO 3166-1 alpha-2 format.',
    ),
  ),
})
  .describe(
    "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
  )
  .configure({ ref: 'DNISEmergencyCallingConfiguration' })

export type DNISEmergencyCallingConfiguration = typeof DNISEmergencyCallingConfigurationSchema.infer

export const DNISEmergencyCallingConfigurationListSchema = type(
  DNISEmergencyCallingConfigurationSchema,
)
  .array()
  .configure({ ref: 'DNISEmergencyCallingConfigurationList' })

export type DNISEmergencyCallingConfigurationList =
  typeof DNISEmergencyCallingConfigurationListSchema.infer

export const EmergencyCallingConfigurationSchema = type({
  'DNIS?': type(DNISEmergencyCallingConfigurationListSchema).and(
    type('unknown').describe(
      'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
    ),
  ),
})
  .describe(
    'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
  )
  .configure({ ref: 'EmergencyCallingConfiguration' })

export type EmergencyCallingConfiguration = typeof EmergencyCallingConfigurationSchema.infer

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = type({
  'EmergencyCallingConfiguration?': type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorEmergencyCallingConfigurationResponse' })

export type GetVoiceConnectorEmergencyCallingConfigurationResponse =
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema.infer

export const GetVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector group details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorGroupResponse' })

export type GetVoiceConnectorGroupResponse = typeof GetVoiceConnectorGroupResponseSchema.infer

export const LoggingConfigurationSchema = type({
  'EnableSIPLogs?': type(BooleanSchema).and(
    type('unknown').describe('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
  ),
  'EnableMediaMetricLogs?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
    ),
  ),
})
  .describe(
    'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
  )
  .configure({ ref: 'LoggingConfiguration' })

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const GetVoiceConnectorLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The logging configuration details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorLoggingConfigurationResponse' })

export type GetVoiceConnectorLoggingConfigurationResponse =
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema.infer

export const PortSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'Port',
})

export type Port = typeof PortSchema.infer

export const OriginationRouteProtocolSchema = type("'TCP' | 'UDP'").configure({
  ref: 'OriginationRouteProtocol',
})

export type OriginationRouteProtocol = typeof OriginationRouteProtocolSchema.infer

export const OriginationRoutePrioritySchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'OriginationRoutePriority' })

export type OriginationRoutePriority = typeof OriginationRoutePrioritySchema.infer

export const OriginationRouteWeightSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'OriginationRouteWeight' })

export type OriginationRouteWeight = typeof OriginationRouteWeightSchema.infer

export const OriginationRouteSchema = type({
  'Host?': type(StringSchema).and(
    type('unknown').describe('The FQDN or IP address to contact for origination traffic.'),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe('The designated origination route port. Defaults to 5060.'),
  ),
  'Protocol?': type(OriginationRouteProtocolSchema).and(
    type('unknown').describe(
      'The protocol to use for the origination route. Encryption-enabled Amazon Chime Voice Connectors use TCP protocol by default.',
    ),
  ),
  'Priority?': type(OriginationRoutePrioritySchema).and(
    type('unknown').describe(
      'The priority associated with the host, with 1 being the highest priority. Higher priority hosts are attempted first.',
    ),
  ),
  'Weight?': type(OriginationRouteWeightSchema).and(
    type('unknown').describe(
      'The weight associated with the host. If hosts are equal in priority, calls are redistributed among them based on their relative weight.',
    ),
  ),
})
  .describe(
    '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  )
  .configure({ ref: 'OriginationRoute' })

export type OriginationRoute = typeof OriginationRouteSchema.infer

export const OriginationRouteListSchema = type(OriginationRouteSchema)
  .array()
  .configure({ ref: 'OriginationRouteList' })

export type OriginationRouteList = typeof OriginationRouteListSchema.infer

export const OriginationSchema = type({
  'Routes?': type(OriginationRouteListSchema).and(
    type('unknown').describe(
      'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
    ),
  ),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
    ),
  ),
})
  .describe(
    '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  )
  .configure({ ref: 'Origination' })

export type Origination = typeof OriginationSchema.infer

export const GetVoiceConnectorOriginationResponseSchema = type({
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe('The origination setting details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorOriginationResponse' })

export type GetVoiceConnectorOriginationResponse =
  typeof GetVoiceConnectorOriginationResponseSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const ProxySchema = type({
  'DefaultSessionExpiryMinutes?': type(IntegerSchema).and(
    type('unknown').describe('The default number of minutes allowed for proxy sessions.'),
  ),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
    ),
  ),
  'FallBackPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number to route calls to after a proxy session expires.'),
  ),
  'PhoneNumberCountries?': type(StringListSchema).and(
    type('unknown').describe('The countries for proxy phone numbers to be selected from.'),
  ),
})
  .describe('The proxy configuration for an Amazon Chime Voice Connector.')
  .configure({ ref: 'Proxy' })

export type Proxy = typeof ProxySchema.infer

export const GetVoiceConnectorProxyResponseSchema = type({
  'Proxy?': type(ProxySchema).and(type('unknown').describe('The proxy configuration details.')),
}).configure({ ref: 'GetVoiceConnectorProxyResponse' })

export type GetVoiceConnectorProxyResponse = typeof GetVoiceConnectorProxyResponseSchema.infer

export const DataRetentionInHoursSchema = type('number.integer >= 0').configure({
  ref: 'DataRetentionInHours',
})

export type DataRetentionInHours = typeof DataRetentionInHoursSchema.infer

export const NotificationTargetSchema = type("'EventBridge' | 'SNS' | 'SQS'").configure({
  ref: 'NotificationTarget',
})

export type NotificationTarget = typeof NotificationTargetSchema.infer

export const StreamingNotificationTargetSchema = type({
  NotificationTarget: type(NotificationTargetSchema).and(
    type('unknown').describe('The streaming notification target.'),
  ),
})
  .describe('The targeted recipient for a streaming configuration notification.')
  .configure({ ref: 'StreamingNotificationTarget' })

export type StreamingNotificationTarget = typeof StreamingNotificationTargetSchema.infer

export const StreamingNotificationTargetListSchema = type(
  type(StreamingNotificationTargetSchema).array(),
)
  .and(type('1 <= unknown[] <= 3'))
  .configure({ ref: 'StreamingNotificationTargetList' })

export type StreamingNotificationTargetList = typeof StreamingNotificationTargetListSchema.infer

export const StreamingConfigurationSchema = type({
  DataRetentionInHours: type(DataRetentionInHoursSchema).and(
    type('unknown').describe('The retention period, in hours, for the Amazon Kinesis data.'),
  ),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe('When true, media streaming to Amazon Kinesis is turned off.'),
  ),
  'StreamingNotificationTargets?': type(StreamingNotificationTargetListSchema).and(
    type('unknown').describe('The streaming notification targets.'),
  ),
})
  .describe(
    'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
  )
  .configure({ ref: 'StreamingConfiguration' })

export type StreamingConfiguration = typeof StreamingConfigurationSchema.infer

export const GetVoiceConnectorStreamingConfigurationResponseSchema = type({
  'StreamingConfiguration?': type(StreamingConfigurationSchema).and(
    type('unknown').describe('The streaming configuration details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorStreamingConfigurationResponse' })

export type GetVoiceConnectorStreamingConfigurationResponse =
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema.infer

export const CpsLimitSchema = type('number.integer >= 1').configure({ ref: 'CpsLimit' })

export type CpsLimit = typeof CpsLimitSchema.infer

export const CallingRegionSchema = type('string').configure({ ref: 'CallingRegion' })

export type CallingRegion = typeof CallingRegionSchema.infer

export const CallingRegionListSchema = type(CallingRegionSchema)
  .array()
  .configure({ ref: 'CallingRegionList' })

export type CallingRegionList = typeof CallingRegionListSchema.infer

export const TerminationSchema = type({
  'CpsLimit?': type(CpsLimitSchema).and(
    type('unknown').describe(
      'The limit on calls per second. Max value based on account service quota. Default value of 1.',
    ),
  ),
  'DefaultPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The default caller ID phone number.'),
  ),
  'CallingRegions?': type(CallingRegionListSchema).and(
    type('unknown').describe(
      'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
    ),
  ),
  'CidrAllowedList?': type(StringListSchema).and(
    type('unknown').describe('The IP addresses allowed to make calls, in CIDR format. Required.'),
  ),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'When termination settings are disabled, outbound calls can not be made.',
    ),
  ),
})
  .describe(
    'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
  )
  .configure({ ref: 'Termination' })

export type Termination = typeof TerminationSchema.infer

export const GetVoiceConnectorTerminationResponseSchema = type({
  'Termination?': type(TerminationSchema).and(
    type('unknown').describe('The termination setting details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorTerminationResponse' })

export type GetVoiceConnectorTerminationResponse =
  typeof GetVoiceConnectorTerminationResponseSchema.infer

export const TerminationHealthSchema = type({
  'Timestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The timestamp, in ISO 8601 format.'),
  ),
  'Source?': type(StringSchema).and(type('unknown').describe('The source IP address.')),
})
  .describe(
    'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
  )
  .configure({ ref: 'TerminationHealth' })

export type TerminationHealth = typeof TerminationHealthSchema.infer

export const GetVoiceConnectorTerminationHealthResponseSchema = type({
  'TerminationHealth?': type(TerminationHealthSchema).and(
    type('unknown').describe('The termination health details.'),
  ),
}).configure({ ref: 'GetVoiceConnectorTerminationHealthResponse' })

export type GetVoiceConnectorTerminationHealthResponse =
  typeof GetVoiceConnectorTerminationHealthResponseSchema.infer

export const EmailStatusSchema = type("'NotSent' | 'Sent' | 'Failed'").configure({
  ref: 'EmailStatus',
})

export type EmailStatus = typeof EmailStatusSchema.infer

export const InviteSchema = type({
  'InviteId?': type(StringSchema).and(type('unknown').describe('The invite ID.')),
  'Status?': type(InviteStatusSchema).and(type('unknown').describe('The status of the invite.')),
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address to which the invite is sent.'),
  ),
  'EmailStatus?': type(EmailStatusSchema).and(
    type('unknown').describe('The status of the invite email.'),
  ),
})
  .describe(
    'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
  )
  .configure({ ref: 'Invite' })

export type Invite = typeof InviteSchema.infer

export const InviteListSchema = type(InviteSchema).array().configure({ ref: 'InviteList' })

export type InviteList = typeof InviteListSchema.infer

export const InviteUsersResponseSchema = type({
  'Invites?': type(InviteListSchema).and(type('unknown').describe('The email invitation details.')),
}).configure({ ref: 'InviteUsersResponse' })

export type InviteUsersResponse = typeof InviteUsersResponseSchema.infer

export const AccountListSchema = type(AccountSchema).array().configure({ ref: 'AccountList' })

export type AccountList = typeof AccountListSchema.infer

export const ListAccountsResponseSchema = type({
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe('List of Amazon Chime accounts and account details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListAccountsResponse' })

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const AppInstanceAdminSummarySchema = type({
  'Admin?': type(IdentitySchema).and(
    type('unknown').describe('The details of the <code>AppInstanceAdmin</code>.'),
  ),
})
  .describe('Summary of the details of an <code>AppInstanceAdmin</code>.')
  .configure({ ref: 'AppInstanceAdminSummary' })

export type AppInstanceAdminSummary = typeof AppInstanceAdminSummarySchema.infer

export const AppInstanceAdminListSchema = type(AppInstanceAdminSummarySchema)
  .array()
  .configure({ ref: 'AppInstanceAdminList' })

export type AppInstanceAdminList = typeof AppInstanceAdminListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListAppInstanceAdminsResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstance</code>.'),
  ),
  'AppInstanceAdmins?': type(AppInstanceAdminListSchema).and(
    type('unknown').describe('The information for each administrator.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned from previous API requests until the number of administrators is reached.',
    ),
  ),
}).configure({ ref: 'ListAppInstanceAdminsResponse' })

export type ListAppInstanceAdminsResponse = typeof ListAppInstanceAdminsResponseSchema.infer

export const AppInstanceUserSummarySchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstanceUser</code>.'),
  ),
  'Name?': type(UserNameSchema).and(
    type('unknown').describe('The name of an <code>AppInstanceUser</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the <code>AppInstanceUser</code>.'),
  ),
})
  .describe('Summary of the details of an <code>AppInstanceUser</code>.')
  .configure({ ref: 'AppInstanceUserSummary' })

export type AppInstanceUserSummary = typeof AppInstanceUserSummarySchema.infer

export const AppInstanceUserListSchema = type(AppInstanceUserSummarySchema)
  .array()
  .configure({ ref: 'AppInstanceUserList' })

export type AppInstanceUserList = typeof AppInstanceUserListSchema.infer

export const ListAppInstanceUsersResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstance</code>.'),
  ),
  'AppInstanceUsers?': type(AppInstanceUserListSchema).and(
    type('unknown').describe('The information for each requested <code>AppInstanceUser</code>.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested users are returned.',
    ),
  ),
}).configure({ ref: 'ListAppInstanceUsersResponse' })

export type ListAppInstanceUsersResponse = typeof ListAppInstanceUsersResponseSchema.infer

export const AppInstanceSummarySchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The <code>AppInstance</code> ARN.'),
  ),
  'Name?': type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name of the <code>AppInstance</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the <code>AppInstance</code>.'),
  ),
})
  .describe('Summary of the data for an <code>AppInstance</code>.')
  .configure({ ref: 'AppInstanceSummary' })

export type AppInstanceSummary = typeof AppInstanceSummarySchema.infer

export const AppInstanceListSchema = type(AppInstanceSummarySchema)
  .array()
  .configure({ ref: 'AppInstanceList' })

export type AppInstanceList = typeof AppInstanceListSchema.infer

export const ListAppInstancesResponseSchema = type({
  'AppInstances?': type(AppInstanceListSchema).and(
    type('unknown').describe('The information for each <code>AppInstance</code>.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
    ),
  ),
}).configure({ ref: 'ListAppInstancesResponse' })

export type ListAppInstancesResponse = typeof ListAppInstancesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListAttendeeTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
}).configure({ ref: 'ListAttendeeTagsResponse' })

export type ListAttendeeTagsResponse = typeof ListAttendeeTagsResponseSchema.infer

export const ListAttendeesResponseSchema = type({
  'Attendees?': type(AttendeeListSchema).and(
    type('unknown').describe('The Amazon Chime SDK attendee information.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListAttendeesResponse' })

export type ListAttendeesResponse = typeof ListAttendeesResponseSchema.infer

export const BotListSchema = type(BotSchema).array().configure({ ref: 'BotList' })

export type BotList = typeof BotListSchema.infer

export const ListBotsResponseSchema = type({
  'Bots?': type(BotListSchema).and(type('unknown').describe('List of bots and bot details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListBotsResponse' })

export type ListBotsResponse = typeof ListBotsResponseSchema.infer

export const ChannelBanSummarySchema = type({
  'Member?': type(IdentitySchema).and(
    type('unknown').describe('The member being banned from a channel.'),
  ),
})
  .describe('Summary of the details of a <code>ChannelBan</code>.')
  .configure({ ref: 'ChannelBanSummary' })

export type ChannelBanSummary = typeof ChannelBanSummarySchema.infer

export const ChannelBanSummaryListSchema = type(ChannelBanSummarySchema)
  .array()
  .configure({ ref: 'ChannelBanSummaryList' })

export type ChannelBanSummaryList = typeof ChannelBanSummaryListSchema.infer

export const ListChannelBansResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested bans are returned.',
    ),
  ),
  'ChannelBans?': type(ChannelBanSummaryListSchema).and(
    type('unknown').describe('The information for each requested ban.'),
  ),
}).configure({ ref: 'ListChannelBansResponse' })

export type ListChannelBansResponse = typeof ListChannelBansResponseSchema.infer

export const ChannelMembershipSummarySchema = type({
  'Member?': type(IdentitySchema).and(type('unknown').describe("A member's summary data.")),
})
  .describe('Summary of the details of a <code>ChannelMembership</code>.')
  .configure({ ref: 'ChannelMembershipSummary' })

export type ChannelMembershipSummary = typeof ChannelMembershipSummarySchema.infer

export const ChannelMembershipSummaryListSchema = type(ChannelMembershipSummarySchema)
  .array()
  .configure({ ref: 'ChannelMembershipSummaryList' })

export type ChannelMembershipSummaryList = typeof ChannelMembershipSummaryListSchema.infer

export const ListChannelMembershipsResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'ChannelMemberships?': type(ChannelMembershipSummaryListSchema).and(
    type('unknown').describe('The information for the requested channel memberships.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested channel memberships are returned.',
    ),
  ),
}).configure({ ref: 'ListChannelMembershipsResponse' })

export type ListChannelMembershipsResponse = typeof ListChannelMembershipsResponseSchema.infer

export const ChannelMembershipForAppInstanceUserSummaryListSchema = type(
  ChannelMembershipForAppInstanceUserSummarySchema,
)
  .array()
  .configure({ ref: 'ChannelMembershipForAppInstanceUserSummaryList' })

export type ChannelMembershipForAppInstanceUserSummaryList =
  typeof ChannelMembershipForAppInstanceUserSummaryListSchema.infer

export const ListChannelMembershipsForAppInstanceUserResponseSchema = type({
  'ChannelMemberships?': type(ChannelMembershipForAppInstanceUserSummaryListSchema).and(
    type('unknown').describe('The information for the requested channel memberships.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested users are returned.',
    ),
  ),
}).configure({ ref: 'ListChannelMembershipsForAppInstanceUserResponse' })

export type ListChannelMembershipsForAppInstanceUserResponse =
  typeof ListChannelMembershipsForAppInstanceUserResponseSchema.infer

export const ChannelMessageSummarySchema = type({
  'MessageId?': type(MessageIdSchema).and(type('unknown').describe('The ID of the message.')),
  'Content?': type(ContentSchema).and(type('unknown').describe('The content of the message.')),
  'Metadata?': type(MetadataSchema).and(type('unknown').describe('The metadata of the message.')),
  'Type?': type(ChannelMessageTypeSchema).and(type('unknown').describe('The type of message.')),
  'CreatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the message summary was created.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was last updated.'),
  ),
  'LastEditedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was last edited.'),
  ),
  'Sender?': type(IdentitySchema).and(type('unknown').describe('The message sender.')),
  'Redacted?': type(NonNullableBooleanSchema).and(
    type('unknown').describe('Indicates whether a message was redacted.'),
  ),
})
  .describe('Summary of the messages in a <code>Channel</code>.')
  .configure({ ref: 'ChannelMessageSummary' })

export type ChannelMessageSummary = typeof ChannelMessageSummarySchema.infer

export const ChannelMessageSummaryListSchema = type(ChannelMessageSummarySchema)
  .array()
  .configure({ ref: 'ChannelMessageSummaryList' })

export type ChannelMessageSummaryList = typeof ChannelMessageSummaryListSchema.infer

export const ListChannelMessagesResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the channel containing the requested messages.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested messages are returned.',
    ),
  ),
  'ChannelMessages?': type(ChannelMessageSummaryListSchema).and(
    type('unknown').describe('The information about, and content of, each requested message.'),
  ),
}).configure({ ref: 'ListChannelMessagesResponse' })

export type ListChannelMessagesResponse = typeof ListChannelMessagesResponseSchema.infer

export const ChannelModeratorSummarySchema = type({
  'Moderator?': type(IdentitySchema).and(type('unknown').describe('The data for a moderator.')),
})
  .describe('Summary of the details of a <code>ChannelModerator</code>.')
  .configure({ ref: 'ChannelModeratorSummary' })

export type ChannelModeratorSummary = typeof ChannelModeratorSummarySchema.infer

export const ChannelModeratorSummaryListSchema = type(ChannelModeratorSummarySchema)
  .array()
  .configure({ ref: 'ChannelModeratorSummaryList' })

export type ChannelModeratorSummaryList = typeof ChannelModeratorSummaryListSchema.infer

export const ListChannelModeratorsResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API calls until all requested moderators are returned.',
    ),
  ),
  'ChannelModerators?': type(ChannelModeratorSummaryListSchema).and(
    type('unknown').describe('The information about and names of each moderator.'),
  ),
}).configure({ ref: 'ListChannelModeratorsResponse' })

export type ListChannelModeratorsResponse = typeof ListChannelModeratorsResponseSchema.infer

export const ChannelSummaryListSchema = type(ChannelSummarySchema)
  .array()
  .configure({ ref: 'ChannelSummaryList' })

export type ChannelSummaryList = typeof ChannelSummaryListSchema.infer

export const ListChannelsResponseSchema = type({
  'Channels?': type(ChannelSummaryListSchema).and(
    type('unknown').describe('The information about each channel.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned from previous API requests until the number of channels is reached.',
    ),
  ),
}).configure({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const ChannelModeratedByAppInstanceUserSummaryListSchema = type(
  ChannelModeratedByAppInstanceUserSummarySchema,
)
  .array()
  .configure({ ref: 'ChannelModeratedByAppInstanceUserSummaryList' })

export type ChannelModeratedByAppInstanceUserSummaryList =
  typeof ChannelModeratedByAppInstanceUserSummaryListSchema.infer

export const ListChannelsModeratedByAppInstanceUserResponseSchema = type({
  'Channels?': type(ChannelModeratedByAppInstanceUserSummaryListSchema).and(
    type('unknown').describe('The moderated channels in the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned from previous API requests until the number of channels moderated by the user is reached.',
    ),
  ),
}).configure({ ref: 'ListChannelsModeratedByAppInstanceUserResponse' })

export type ListChannelsModeratedByAppInstanceUserResponse =
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema.infer

export const MediaCapturePipelineListSchema = type(MediaCapturePipelineSchema)
  .array()
  .configure({ ref: 'MediaCapturePipelineList' })

export type MediaCapturePipelineList = typeof MediaCapturePipelineListSchema.infer

export const ListMediaCapturePipelinesResponseSchema = type({
  'MediaCapturePipelines?': type(MediaCapturePipelineListSchema).and(
    type('unknown').describe('The media capture pipeline objects in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token used to retrieve the next page of results. '),
  ),
}).configure({ ref: 'ListMediaCapturePipelinesResponse' })

export type ListMediaCapturePipelinesResponse = typeof ListMediaCapturePipelinesResponseSchema.infer

export const ListMeetingTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
}).configure({ ref: 'ListMeetingTagsResponse' })

export type ListMeetingTagsResponse = typeof ListMeetingTagsResponseSchema.infer

export const MeetingListSchema = type(MeetingSchema).array().configure({ ref: 'MeetingList' })

export type MeetingList = typeof MeetingListSchema.infer

export const ListMeetingsResponseSchema = type({
  'Meetings?': type(MeetingListSchema).and(
    type('unknown').describe('The Amazon Chime SDK meeting information.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListMeetingsResponse' })

export type ListMeetingsResponse = typeof ListMeetingsResponseSchema.infer

export const PhoneNumberOrderListSchema = type(PhoneNumberOrderSchema)
  .array()
  .configure({ ref: 'PhoneNumberOrderList' })

export type PhoneNumberOrderList = typeof PhoneNumberOrderListSchema.infer

export const ListPhoneNumberOrdersResponseSchema = type({
  'PhoneNumberOrders?': type(PhoneNumberOrderListSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListPhoneNumberOrdersResponse' })

export type ListPhoneNumberOrdersResponse = typeof ListPhoneNumberOrdersResponseSchema.infer

export const PhoneNumberListSchema = type(PhoneNumberSchema)
  .array()
  .configure({ ref: 'PhoneNumberList' })

export type PhoneNumberList = typeof PhoneNumberListSchema.infer

export const ListPhoneNumbersResponseSchema = type({
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListPhoneNumbersResponse' })

export type ListPhoneNumbersResponse = typeof ListPhoneNumbersResponseSchema.infer

export const ProxySessionsSchema = type(ProxySessionSchema)
  .array()
  .configure({ ref: 'ProxySessions' })

export type ProxySessions = typeof ProxySessionsSchema.infer

export const NextTokenStringSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'NextTokenString' })

export type NextTokenString = typeof NextTokenStringSchema.infer

export const ListProxySessionsResponseSchema = type({
  'ProxySessions?': type(ProxySessionsSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListProxySessionsResponse' })

export type ListProxySessionsResponse = typeof ListProxySessionsResponseSchema.infer

export const RoomMembershipListSchema = type(RoomMembershipSchema)
  .array()
  .configure({ ref: 'RoomMembershipList' })

export type RoomMembershipList = typeof RoomMembershipListSchema.infer

export const ListRoomMembershipsResponseSchema = type({
  'RoomMemberships?': type(RoomMembershipListSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListRoomMembershipsResponse' })

export type ListRoomMembershipsResponse = typeof ListRoomMembershipsResponseSchema.infer

export const RoomListSchema = type(RoomSchema).array().configure({ ref: 'RoomList' })

export type RoomList = typeof RoomListSchema.infer

export const ListRoomsResponseSchema = type({
  'Rooms?': type(RoomListSchema).and(type('unknown').describe('The room details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListRoomsResponse' })

export type ListRoomsResponse = typeof ListRoomsResponseSchema.infer

export const SipMediaApplicationListSchema = type(SipMediaApplicationSchema)
  .array()
  .configure({ ref: 'SipMediaApplicationList' })

export type SipMediaApplicationList = typeof SipMediaApplicationListSchema.infer

export const ListSipMediaApplicationsResponseSchema = type({
  'SipMediaApplications?': type(SipMediaApplicationListSchema).and(
    type('unknown').describe('List of SIP media applications and application details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListSipMediaApplicationsResponse' })

export type ListSipMediaApplicationsResponse = typeof ListSipMediaApplicationsResponseSchema.infer

export const SipRuleListSchema = type(SipRuleSchema).array().configure({ ref: 'SipRuleList' })

export type SipRuleList = typeof SipRuleListSchema.infer

export const ListSipRulesResponseSchema = type({
  'SipRules?': type(SipRuleListSchema).and(
    type('unknown').describe('List of SIP rules and rule details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListSipRulesResponse' })

export type ListSipRulesResponse = typeof ListSipRulesResponseSchema.infer

export const PhoneNumberTypeListSchema = type(PhoneNumberTypeSchema)
  .array()
  .configure({ ref: 'PhoneNumberTypeList' })

export type PhoneNumberTypeList = typeof PhoneNumberTypeListSchema.infer

export const PhoneNumberCountrySchema = type({
  'CountryCode?': type(Alpha2CountryCodeSchema).and(
    type('unknown').describe('The phone number country code. Format: ISO 3166-1 alpha-2.'),
  ),
  'SupportedPhoneNumberTypes?': type(PhoneNumberTypeListSchema).and(
    type('unknown').describe('The supported phone number types. '),
  ),
})
  .describe('The phone number country.')
  .configure({ ref: 'PhoneNumberCountry' })

export type PhoneNumberCountry = typeof PhoneNumberCountrySchema.infer

export const PhoneNumberCountriesListSchema = type(PhoneNumberCountrySchema)
  .array()
  .configure({ ref: 'PhoneNumberCountriesList' })

export type PhoneNumberCountriesList = typeof PhoneNumberCountriesListSchema.infer

export const ListSupportedPhoneNumberCountriesResponseSchema = type({
  'PhoneNumberCountries?': type(PhoneNumberCountriesListSchema).and(
    type('unknown').describe('The supported phone number countries.'),
  ),
}).configure({ ref: 'ListSupportedPhoneNumberCountriesResponse' })

export type ListSupportedPhoneNumberCountriesResponse =
  typeof ListSupportedPhoneNumberCountriesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag-key value pairs.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const UserListSchema = type(UserSchema).array().configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UserListSchema).and(type('unknown').describe('List of users and user details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListUsersResponse' })

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const VoiceConnectorGroupListSchema = type(VoiceConnectorGroupSchema)
  .array()
  .configure({ ref: 'VoiceConnectorGroupList' })

export type VoiceConnectorGroupList = typeof VoiceConnectorGroupListSchema.infer

export const ListVoiceConnectorGroupsResponseSchema = type({
  'VoiceConnectorGroups?': type(VoiceConnectorGroupListSchema).and(
    type('unknown').describe('The details of the Amazon Chime Voice Connector groups.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListVoiceConnectorGroupsResponse' })

export type ListVoiceConnectorGroupsResponse = typeof ListVoiceConnectorGroupsResponseSchema.infer

export const SensitiveStringListSchema = type(SensitiveStringSchema)
  .array()
  .configure({ ref: 'SensitiveStringList' })

export type SensitiveStringList = typeof SensitiveStringListSchema.infer

export const ListVoiceConnectorTerminationCredentialsResponseSchema = type({
  'Usernames?': type(SensitiveStringListSchema).and(
    type('unknown').describe('A list of user names.'),
  ),
}).configure({ ref: 'ListVoiceConnectorTerminationCredentialsResponse' })

export type ListVoiceConnectorTerminationCredentialsResponse =
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema.infer

export const VoiceConnectorListSchema = type(VoiceConnectorSchema)
  .array()
  .configure({ ref: 'VoiceConnectorList' })

export type VoiceConnectorList = typeof VoiceConnectorListSchema.infer

export const ListVoiceConnectorsResponseSchema = type({
  'VoiceConnectors?': type(VoiceConnectorListSchema).and(
    type('unknown').describe('The details of the Amazon Chime Voice Connectors.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
}).configure({ ref: 'ListVoiceConnectorsResponse' })

export type ListVoiceConnectorsResponse = typeof ListVoiceConnectorsResponseSchema.infer

export const LogoutUserResponseSchema = type({}).configure({ ref: 'LogoutUserResponse' })

export type LogoutUserResponse = typeof LogoutUserResponseSchema.infer

export const PutAppInstanceRetentionSettingsResponseSchema = type({
  'AppInstanceRetentionSettings?': type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The time in days to retain data. Data type: number.'),
  ),
  'InitiateDeletionTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the API deletes data.'),
  ),
}).configure({ ref: 'PutAppInstanceRetentionSettingsResponse' })

export type PutAppInstanceRetentionSettingsResponse =
  typeof PutAppInstanceRetentionSettingsResponseSchema.infer

export const PutAppInstanceStreamingConfigurationsResponseSchema = type({
  'AppInstanceStreamingConfigurations?': type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming configurations of an <code>AppInstance</code>.'),
  ),
}).configure({ ref: 'PutAppInstanceStreamingConfigurationsResponse' })

export type PutAppInstanceStreamingConfigurationsResponse =
  typeof PutAppInstanceStreamingConfigurationsResponseSchema.infer

export const PutEventsConfigurationResponseSchema = type({
  'EventsConfiguration?': type(EventsConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
    ),
  ),
}).configure({ ref: 'PutEventsConfigurationResponse' })

export type PutEventsConfigurationResponse = typeof PutEventsConfigurationResponseSchema.infer

export const PutRetentionSettingsResponseSchema = type({
  'RetentionSettings?': type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
  'InitiateDeletionTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
    ),
  ),
}).configure({ ref: 'PutRetentionSettingsResponse' })

export type PutRetentionSettingsResponse = typeof PutRetentionSettingsResponseSchema.infer

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The logging configuration of the SIP media application.')),
}).configure({ ref: 'PutSipMediaApplicationLoggingConfigurationResponse' })

export type PutSipMediaApplicationLoggingConfigurationResponse =
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema.infer

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = type({
  'EmergencyCallingConfiguration?': type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorEmergencyCallingConfigurationResponse' })

export type PutVoiceConnectorEmergencyCallingConfigurationResponse =
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema.infer

export const PutVoiceConnectorLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The updated logging configuration details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorLoggingConfigurationResponse' })

export type PutVoiceConnectorLoggingConfigurationResponse =
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema.infer

export const PutVoiceConnectorOriginationResponseSchema = type({
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe('The updated origination setting details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorOriginationResponse' })

export type PutVoiceConnectorOriginationResponse =
  typeof PutVoiceConnectorOriginationResponseSchema.infer

export const PutVoiceConnectorProxyResponseSchema = type({
  'Proxy?': type(ProxySchema).and(type('unknown').describe('The proxy configuration details.')),
}).configure({ ref: 'PutVoiceConnectorProxyResponse' })

export type PutVoiceConnectorProxyResponse = typeof PutVoiceConnectorProxyResponseSchema.infer

export const PutVoiceConnectorStreamingConfigurationResponseSchema = type({
  'StreamingConfiguration?': type(StreamingConfigurationSchema).and(
    type('unknown').describe('The updated streaming configuration details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorStreamingConfigurationResponse' })

export type PutVoiceConnectorStreamingConfigurationResponse =
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema.infer

export const PutVoiceConnectorTerminationResponseSchema = type({
  'Termination?': type(TerminationSchema).and(
    type('unknown').describe('The updated termination setting details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorTerminationResponse' })

export type PutVoiceConnectorTerminationResponse =
  typeof PutVoiceConnectorTerminationResponseSchema.infer

export const CredentialSchema = type({
  'Username?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The RFC2617 compliant user name associated with the SIP credentials, in US-ASCII format.',
    ),
  ),
  'Password?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The RFC2617 compliant password associated with the SIP credentials, in US-ASCII format.',
    ),
  ),
})
  .describe(
    'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
  )
  .configure({ ref: 'Credential' })

export type Credential = typeof CredentialSchema.infer

export const RedactChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe(
      'The ARN of the channel containing the messages that you want to redact.',
    ),
  ),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID of the message being redacted.'),
  ),
}).configure({ ref: 'RedactChannelMessageResponse' })

export type RedactChannelMessageResponse = typeof RedactChannelMessageResponseSchema.infer

export const RedactConversationMessageResponseSchema = type({}).configure({
  ref: 'RedactConversationMessageResponse',
})

export type RedactConversationMessageResponse = typeof RedactConversationMessageResponseSchema.infer

export const RedactRoomMessageResponseSchema = type({}).configure({
  ref: 'RedactRoomMessageResponse',
})

export type RedactRoomMessageResponse = typeof RedactRoomMessageResponseSchema.infer

export const RegenerateSecurityTokenResponseSchema = type({
  'Bot?': type(BotSchema).and(
    type('unknown').describe(
      'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
    ),
  ),
}).configure({ ref: 'RegenerateSecurityTokenResponse' })

export type RegenerateSecurityTokenResponse = typeof RegenerateSecurityTokenResponseSchema.infer

export const ResetPersonalPINResponseSchema = type({
  'User?': type(UserSchema).and(
    type('unknown').describe('The user details and new personal meeting PIN.'),
  ),
}).configure({ ref: 'ResetPersonalPINResponse' })

export type ResetPersonalPINResponse = typeof ResetPersonalPINResponseSchema.infer

export const RestorePhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
}).configure({ ref: 'RestorePhoneNumberResponse' })

export type RestorePhoneNumberResponse = typeof RestorePhoneNumberResponseSchema.infer

export const E164PhoneNumberListSchema = type(E164PhoneNumberSchema)
  .array()
  .configure({ ref: 'E164PhoneNumberList' })

export type E164PhoneNumberList = typeof E164PhoneNumberListSchema.infer

export const SearchAvailablePhoneNumbersResponseSchema = type({
  'E164PhoneNumbers?': type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token used to retrieve the next page of search results.'),
  ),
}).configure({ ref: 'SearchAvailablePhoneNumbersResponse' })

export type SearchAvailablePhoneNumbersResponse =
  typeof SearchAvailablePhoneNumbersResponseSchema.infer

export const SendChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID string assigned to each message.'),
  ),
}).configure({ ref: 'SendChannelMessageResponse' })

export type SendChannelMessageResponse = typeof SendChannelMessageResponseSchema.infer

export const StartMeetingTranscriptionResponseSchema = type({}).configure({
  ref: 'StartMeetingTranscriptionResponse',
})

export type StartMeetingTranscriptionResponse = typeof StartMeetingTranscriptionResponseSchema.infer

export const TranscribeLanguageCodeSchema = type(
  "'en-US' | 'en-GB' | 'es-US' | 'fr-CA' | 'fr-FR' | 'en-AU' | 'it-IT' | 'de-DE' | 'pt-BR' | 'ja-JP' | 'ko-KR' | 'zh-CN' | 'th-TH' | 'hi-IN'",
).configure({ ref: 'TranscribeLanguageCode' })

export type TranscribeLanguageCode = typeof TranscribeLanguageCodeSchema.infer

export const TranscribeVocabularyFilterMethodSchema = type("'remove' | 'mask' | 'tag'").configure({
  ref: 'TranscribeVocabularyFilterMethod',
})

export type TranscribeVocabularyFilterMethod = typeof TranscribeVocabularyFilterMethodSchema.infer

export const TranscribeRegionSchema = type(
  "'us-east-2' | 'us-east-1' | 'us-west-2' | 'ap-northeast-2' | 'ap-southeast-2' | 'ap-northeast-1' | 'ca-central-1' | 'eu-central-1' | 'eu-west-1' | 'eu-west-2' | 'sa-east-1' | 'auto'",
).configure({ ref: 'TranscribeRegion' })

export type TranscribeRegion = typeof TranscribeRegionSchema.infer

export const TranscribePartialResultsStabilitySchema = type("'low' | 'medium' | 'high'").configure({
  ref: 'TranscribePartialResultsStability',
})

export type TranscribePartialResultsStability = typeof TranscribePartialResultsStabilitySchema.infer

export const TranscribeContentIdentificationTypeSchema = type("'PII'").configure({
  ref: 'TranscribeContentIdentificationType',
})

export type TranscribeContentIdentificationType =
  typeof TranscribeContentIdentificationTypeSchema.infer

export const TranscribeContentRedactionTypeSchema = type("'PII'").configure({
  ref: 'TranscribeContentRedactionType',
})

export type TranscribeContentRedactionType = typeof TranscribeContentRedactionTypeSchema.infer

export const TranscribePiiEntityTypesSchema = type('string')
  .and(/^[A-Z_, ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'TranscribePiiEntityTypes' })

export type TranscribePiiEntityTypes = typeof TranscribePiiEntityTypesSchema.infer

export const TranscribeLanguageModelNameSchema = type('string')
  .and(/^[0-9a-zA-Z._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'TranscribeLanguageModelName' })

export type TranscribeLanguageModelName = typeof TranscribeLanguageModelNameSchema.infer

export const TranscribeLanguageOptionsSchema = type('string')
  .and(/^[a-zA-Z-,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'TranscribeLanguageOptions' })

export type TranscribeLanguageOptions = typeof TranscribeLanguageOptionsSchema.infer

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = type('string')
  .and(/^[a-zA-Z0-9,-._]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
  .configure({ ref: 'TranscribeVocabularyNamesOrFilterNamesString' })

export type TranscribeVocabularyNamesOrFilterNamesString =
  typeof TranscribeVocabularyNamesOrFilterNamesStringSchema.infer

export const EngineTranscribeSettingsSchema = type({
  'LanguageCode?': type(TranscribeLanguageCodeSchema).and(
    type('unknown').describe(
      "<p>Specify the language code that represents the language spoken.</p> <p>If you're unsure of the language spoken in your audio, consider using <code>IdentifyLanguage</code> to enable automatic language identification.</p>",
    ),
  ),
  'VocabularyFilterMethod?': type(TranscribeVocabularyFilterMethodSchema).and(
    type('unknown').describe(
      '<p>Specify how you want your vocabulary filter applied to your transcript.</p> <p> To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
    ),
  ),
  'VocabularyFilterName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specify the name of the custom vocabulary filter that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive. </p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more vocabulary filters with your transcription, use the <code>VocabularyFilterNames</code> parameter instead.</p>',
    ),
  ),
  'VocabularyName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specify the name of the custom vocabulary that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you include <code>IdentifyLanguage</code> and want to use one or more custom vocabularies with your transcription, use the <code>VocabularyNames</code> parameter instead.</p>',
    ),
  ),
  'Region?': type(TranscribeRegionSchema).and(
    type('unknown').describe(
      '<p>The AWS Region in which to use Amazon Transcribe.</p> <p>If you don\'t specify a Region, then the <code>MediaRegion</code> parameter of the <a href="https://docs.aws.amazon.com/chime-sdk/latest/APIReference/API_meeting-chime_CreateMeeting.html">CreateMeeting.html</a> API will be used. However, if Amazon Transcribe is not available in the <code>MediaRegion</code>, then a TranscriptFailed event is sent.</p> <p>Use <code>auto</code> to use Amazon Transcribe in a Region near the meeting’s <code>MediaRegion</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/transcription-options.html#choose-region">Choosing a transcription Region</a> in the <i>Amazon Chime SDK Developer Guide</i>.</p>',
    ),
  ),
  'EnablePartialResultsStabilization?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables partial result stabilization for your transcription. Partial result stabilization can reduce latency in your output, but may impact accuracy.',
    ),
  ),
  'PartialResultsStability?': type(TranscribePartialResultsStabilitySchema).and(
    type('unknown').describe(
      '<p>Specify the level of stability to use when you enable partial results stabilization (<code>EnablePartialResultsStabilization</code>).</p> <p>Low stability provides the highest accuracy. High stability transcribes faster, but with slightly lower accuracy.</p>',
    ),
  ),
  'ContentIdentificationType?': type(TranscribeContentIdentificationTypeSchema).and(
    type('unknown').describe(
      "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
    ),
  ),
  'ContentRedactionType?': type(TranscribeContentRedactionTypeSchema).and(
    type('unknown').describe(
      "<p>Content redaction is performed at the segment level. If you don't include <code>PiiEntityTypes</code>, all PII is redacted.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
    ),
  ),
  'PiiEntityTypes?': type(TranscribePiiEntityTypesSchema).and(
    type('unknown').describe(
      "<p>Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.</p> <p>Values must be comma-separated and can include: <code>ADDRESS</code>, <code>BANK_ACCOUNT_NUMBER</code>, <code>BANK_ROUTING</code>, <code>CREDIT_DEBIT_CVV</code>, <code>CREDIT_DEBIT_EXPIRY</code> <code>CREDIT_DEBIT_NUMBER</code>, <code>EMAIL</code>,<code>NAME</code>, <code>PHONE</code>, <code>PIN</code>, <code>SSN</code>, or <code>ALL</code>.</p> <p>Note that if you include <code>PiiEntityTypes</code>, you must also include <code>ContentIdentificationType</code> or <code>ContentRedactionType</code>.</p> <p>If you include <code>ContentRedactionType</code> or <code>ContentIdentificationType</code>, but do not include <code>PiiEntityTypes</code>, all PII is redacted or identified.</p>",
    ),
  ),
  'LanguageModelName?': type(TranscribeLanguageModelNameSchema).and(
    type('unknown').describe(
      "<p>Specify the name of the custom language model that you want to use when processing your transcription. Note that language model names are case sensitive.</p> <p>The language of the specified language model must match the language code. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>If you use Amazon Transcribe in multiple Regions, the custom language model must be available in Amazon Transcribe in each Region.</p>",
    ),
  ),
  'IdentifyLanguage?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Enables automatic language identification for your transcription.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally use <code>LanguageOptions</code> to include a list of language codes that you think may be present in your audio stream. Including language options can improve transcription accuracy.</p> <p>You can also use <code>PreferredLanguage</code> to include a preferred language. Doing so can help Amazon Transcribe identify the language faster.</p> <p>You must include either <code>LanguageCode</code> or <code>IdentifyLanguage</code>.</p> <p>Language identification can't be combined with custom language models or redaction.</p>",
    ),
  ),
  'LanguageOptions?': type(TranscribeLanguageOptionsSchema).and(
    type('unknown').describe(
      "<p>Specify two or more language codes that represent the languages you think may be present in your media; including more than five is not recommended. If you're unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>If you include <code>LanguageOptions</code>, you must also include <code>IdentifyLanguage</code>.</p> <important> <p>You can only include one language dialect per language. For example, you cannot include <code>en-US</code> and <code>en-AU</code>.</p> </important>",
    ),
  ),
  'PreferredLanguage?': type(TranscribeLanguageCodeSchema).and(
    type('unknown').describe(
      '<p>Specify a preferred language from the subset of languages codes you specified in <code>LanguageOptions</code>.</p> <p>You can only use this parameter if you include <code>IdentifyLanguage</code> and <code>LanguageOptions</code>.</p>',
    ),
  ),
  'VocabularyNames?': type(TranscribeVocabularyNamesOrFilterNamesStringSchema).and(
    type('unknown').describe(
      "<p>Specify the names of the custom vocabularies that you want to use when processing your transcription. Note that vocabulary names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary must be available in Amazon Transcribe in each Region.</p> <p>If you don't include <code>IdentifyLanguage</code> and want to use a custom vocabulary with your transcription, use the <code>VocabularyName</code> parameter instead.</p>",
    ),
  ),
  'VocabularyFilterNames?': type(TranscribeVocabularyNamesOrFilterNamesStringSchema).and(
    type('unknown').describe(
      "<p>Specify the names of the custom vocabulary filters that you want to use when processing your transcription. Note that vocabulary filter names are case sensitive.</p> <p>If you use Amazon Transcribe in multiple Regions, the vocabulary filter must be available in Amazon Transcribe in each Region.</p> <p> If you're <i>not</i> including <code>IdentifyLanguage</code> and want to use a custom vocabulary filter with your transcription, use the <code>VocabularyFilterName</code> parameter instead.</p>",
    ),
  ),
})
  .describe(
    '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
  )
  .configure({ ref: 'EngineTranscribeSettings' })

export type EngineTranscribeSettings = typeof EngineTranscribeSettingsSchema.infer

export const TranscribeMedicalLanguageCodeSchema = type("'en-US'").configure({
  ref: 'TranscribeMedicalLanguageCode',
})

export type TranscribeMedicalLanguageCode = typeof TranscribeMedicalLanguageCodeSchema.infer

export const TranscribeMedicalSpecialtySchema = type(
  "'PRIMARYCARE' | 'CARDIOLOGY' | 'NEUROLOGY' | 'ONCOLOGY' | 'RADIOLOGY' | 'UROLOGY'",
).configure({ ref: 'TranscribeMedicalSpecialty' })

export type TranscribeMedicalSpecialty = typeof TranscribeMedicalSpecialtySchema.infer

export const TranscribeMedicalTypeSchema = type("'CONVERSATION' | 'DICTATION'").configure({
  ref: 'TranscribeMedicalType',
})

export type TranscribeMedicalType = typeof TranscribeMedicalTypeSchema.infer

export const TranscribeMedicalRegionSchema = type(
  "'us-east-1' | 'us-east-2' | 'us-west-2' | 'ap-southeast-2' | 'ca-central-1' | 'eu-west-1' | 'auto'",
).configure({ ref: 'TranscribeMedicalRegion' })

export type TranscribeMedicalRegion = typeof TranscribeMedicalRegionSchema.infer

export const TranscribeMedicalContentIdentificationTypeSchema = type("'PHI'").configure({
  ref: 'TranscribeMedicalContentIdentificationType',
})

export type TranscribeMedicalContentIdentificationType =
  typeof TranscribeMedicalContentIdentificationTypeSchema.infer

export const EngineTranscribeMedicalSettingsSchema = type({
  LanguageCode: type(TranscribeMedicalLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code specified for the Amazon Transcribe Medical engine.',
    ),
  ),
  Specialty: type(TranscribeMedicalSpecialtySchema).and(
    type('unknown').describe('The specialty specified for the Amazon Transcribe Medical engine.'),
  ),
  Type: type(TranscribeMedicalTypeSchema).and(
    type('unknown').describe('The type of transcription.'),
  ),
  'VocabularyName?': type(StringSchema).and(
    type('unknown').describe('The name of the vocabulary passed to Amazon Transcribe Medical.'),
  ),
  'Region?': type(TranscribeMedicalRegionSchema).and(
    type('unknown').describe(
      "The AWS Region passed to Amazon Transcribe Medical. If you don't specify a Region, Amazon Chime uses the meeting's Region.",
    ),
  ),
  'ContentIdentificationType?': type(TranscribeMedicalContentIdentificationTypeSchema).and(
    type('unknown').describe(
      "<p>Labels all personally identifiable information (PII) identified in your transcript. If you don't include <code>PiiEntityTypes</code>, all PII is identified.</p> <p>You can’t set <code>ContentIdentificationType</code> and <code>ContentRedactionType</code>.</p>",
    ),
  ),
})
  .describe('Settings specific to the Amazon Transcribe Medical engine.')
  .configure({ ref: 'EngineTranscribeMedicalSettings' })

export type EngineTranscribeMedicalSettings = typeof EngineTranscribeMedicalSettingsSchema.infer

export const StopMeetingTranscriptionResponseSchema = type({}).configure({
  ref: 'StopMeetingTranscriptionResponse',
})

export type StopMeetingTranscriptionResponse = typeof StopMeetingTranscriptionResponseSchema.infer

export const UpdateAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The updated Amazon Chime account details.'),
  ),
}).configure({ ref: 'UpdateAccountResponse' })

export type UpdateAccountResponse = typeof UpdateAccountResponseSchema.infer

export const UpdateAccountSettingsResponseSchema = type({}).configure({
  ref: 'UpdateAccountSettingsResponse',
})

export type UpdateAccountSettingsResponse = typeof UpdateAccountSettingsResponseSchema.infer

export const UpdateAppInstanceResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstance</code>. '),
  ),
}).configure({ ref: 'UpdateAppInstanceResponse' })

export type UpdateAppInstanceResponse = typeof UpdateAppInstanceResponseSchema.infer

export const UpdateAppInstanceUserResponseSchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstanceUser</code>.'),
  ),
}).configure({ ref: 'UpdateAppInstanceUserResponse' })

export type UpdateAppInstanceUserResponse = typeof UpdateAppInstanceUserResponseSchema.infer

export const UpdateBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The updated bot details.')),
}).configure({ ref: 'UpdateBotResponse' })

export type UpdateBotResponse = typeof UpdateBotResponseSchema.infer

export const UpdateChannelResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
}).configure({ ref: 'UpdateChannelResponse' })

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const UpdateChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID string of the message being updated.'),
  ),
}).configure({ ref: 'UpdateChannelMessageResponse' })

export type UpdateChannelMessageResponse = typeof UpdateChannelMessageResponseSchema.infer

export const UpdateChannelReadMarkerResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
}).configure({ ref: 'UpdateChannelReadMarkerResponse' })

export type UpdateChannelReadMarkerResponse = typeof UpdateChannelReadMarkerResponseSchema.infer

export const UpdatePhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The updated phone number details.'),
  ),
}).configure({ ref: 'UpdatePhoneNumberResponse' })

export type UpdatePhoneNumberResponse = typeof UpdatePhoneNumberResponseSchema.infer

export const UpdateProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
}).configure({ ref: 'UpdateProxySessionResponse' })

export type UpdateProxySessionResponse = typeof UpdateProxySessionResponseSchema.infer

export const UpdateRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
}).configure({ ref: 'UpdateRoomResponse' })

export type UpdateRoomResponse = typeof UpdateRoomResponseSchema.infer

export const UpdateRoomMembershipResponseSchema = type({
  'RoomMembership?': type(RoomMembershipSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
}).configure({ ref: 'UpdateRoomMembershipResponse' })

export type UpdateRoomMembershipResponse = typeof UpdateRoomMembershipResponseSchema.infer

export const UpdateSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The updated SIP media application details.'),
  ),
}).configure({ ref: 'UpdateSipMediaApplicationResponse' })

export type UpdateSipMediaApplicationResponse = typeof UpdateSipMediaApplicationResponseSchema.infer

export const UpdateSipMediaApplicationCallResponseSchema = type({
  'SipMediaApplicationCall?': type(SipMediaApplicationCallSchema).and(
    type('unknown').describe('A <code>Call</code> instance for a SIP media application.'),
  ),
}).configure({ ref: 'UpdateSipMediaApplicationCallResponse' })

export type UpdateSipMediaApplicationCallResponse =
  typeof UpdateSipMediaApplicationCallResponseSchema.infer

export const UpdateSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(type('unknown').describe('Updated SIP rule details.')),
}).configure({ ref: 'UpdateSipRuleResponse' })

export type UpdateSipRuleResponse = typeof UpdateSipRuleResponseSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The updated user details.')),
}).configure({ ref: 'UpdateUserResponse' })

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const UpdateVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The updated Amazon Chime Voice Connector details.'),
  ),
}).configure({ ref: 'UpdateVoiceConnectorResponse' })

export type UpdateVoiceConnectorResponse = typeof UpdateVoiceConnectorResponseSchema.infer

export const UpdateVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The updated Amazon Chime Voice Connector group details.'),
  ),
}).configure({ ref: 'UpdateVoiceConnectorGroupResponse' })

export type UpdateVoiceConnectorGroupResponse = typeof UpdateVoiceConnectorGroupResponseSchema.infer

export const ValidationResultSchema = type('number.integer >= 0 & number.integer <= 2').configure({
  ref: 'ValidationResult',
})

export type ValidationResult = typeof ValidationResultSchema.infer

export const SensitiveNonEmptyStringSchema = type('string')
  .and(/.*\S.*/)
  .configure({ ref: 'SensitiveNonEmptyString' })

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyStringSchema.infer

export const AddressSchema = type({
  'streetName?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address street, such as <code>8th Avenue</code>.'),
  ),
  'streetSuffix?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe(
      'The address suffix, such as the <code>N</code> in <code>8th Avenue N</code>.',
    ),
  ),
  'postDirectional?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe(
      'An address suffix location, such as the <code>S. Unit A</code> in <code>Central Park S. Unit A</code>.',
    ),
  ),
  'preDirectional?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe(
      'An address prefix location, such as the <code>N</code> in <code>N. Third St.</code>.',
    ),
  ),
  'streetNumber?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The numeric portion of an address.'),
  ),
  'city?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The city of an address.'),
  ),
  'state?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The state of an address.'),
  ),
  'postalCode?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The postal code of an address.'),
  ),
  'postalCodePlus4?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The Zip + 4 or postal code + 4 of an address.'),
  ),
  'country?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The country of an address. '),
  ),
})
  .describe('A validated address.')
  .configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const CandidateAddressSchema = type({
  'streetInfo?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The street information of a candidate address'),
  ),
  'streetNumber?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The numeric portion of a candidate address.'),
  ),
  'city?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The city of a candidate address.'),
  ),
  'state?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The state of a candidate address.'),
  ),
  'postalCode?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The postal code of a candidate address.'),
  ),
  'postalCodePlus4?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The Zip + 4 or postal code + 4 of a candidate address.'),
  ),
  'country?': type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The country of a candidate address.'),
  ),
})
  .describe('A suggested address.')
  .configure({ ref: 'CandidateAddress' })

export type CandidateAddress = typeof CandidateAddressSchema.infer

export const CandidateAddressListSchema = type(CandidateAddressSchema)
  .array()
  .configure({ ref: 'CandidateAddressList' })

export type CandidateAddressList = typeof CandidateAddressListSchema.infer

export const ValidateE911AddressResponseSchema = type({
  'ValidationResult?': type(ValidationResultSchema).and(
    type('unknown').describe(
      'Number indicating the result of address validation. <code>0</code> means the address was perfect as is and successfully validated. <code>1</code> means the address was corrected. <code>2</code> means the address sent was not close enough and was not validated.',
    ),
  ),
  'AddressExternalId?': type(StringSchema).and(
    type('unknown').describe('The ID that represents the address.'),
  ),
  'Address?': type(AddressSchema).and(type('unknown').describe('The validated address.')),
  'CandidateAddressList?': type(CandidateAddressListSchema).and(
    type('unknown').describe('The list of address suggestions.'),
  ),
}).configure({ ref: 'ValidateE911AddressResponse' })

export type ValidateE911AddressResponse = typeof ValidateE911AddressResponseSchema.infer

export const AccountNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'AccountName' })

export type AccountName = typeof AccountNameSchema.infer

export const AssociatePhoneNumberWithUserRequestSchema = type({
  E164PhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number, in E.164 format.'),
  ),
}).configure({ ref: 'AssociatePhoneNumberWithUserRequest' })

export type AssociatePhoneNumberWithUserRequest =
  typeof AssociatePhoneNumberWithUserRequestSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
  'ForceAssociate?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
    ),
  ),
}).configure({ ref: 'AssociatePhoneNumbersWithVoiceConnectorGroupRequest' })

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequest =
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
  'ForceAssociate?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
    ),
  ),
}).configure({ ref: 'AssociatePhoneNumbersWithVoiceConnectorRequest' })

export type AssociatePhoneNumbersWithVoiceConnectorRequest =
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema.infer

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = type({
  SigninDelegateGroups: type(SigninDelegateGroupListSchema).and(
    type('unknown').describe('The sign-in delegate groups.'),
  ),
}).configure({ ref: 'AssociateSigninDelegateGroupsWithAccountRequest' })

export type AssociateSigninDelegateGroupsWithAccountRequest =
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema.infer

export const AttendeeTagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'AttendeeTagKeyList' })

export type AttendeeTagKeyList = typeof AttendeeTagKeyListSchema.infer

export const CreateAttendeeRequestItemListSchema = type(CreateAttendeeRequestItemSchema)
  .array()
  .configure({ ref: 'CreateAttendeeRequestItemList' })

export type CreateAttendeeRequestItemList = typeof CreateAttendeeRequestItemListSchema.infer

export const BatchCreateAttendeeRequestSchema = type({
  Attendees: type(CreateAttendeeRequestItemListSchema).and(
    type('unknown').describe('The request containing the attendees to create.'),
  ),
}).configure({ ref: 'BatchCreateAttendeeRequest' })

export type BatchCreateAttendeeRequest = typeof BatchCreateAttendeeRequestSchema.infer

export const MemberArnsSchema = type(type(ChimeArnSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'MemberArns' })

export type MemberArns = typeof MemberArnsSchema.infer

export const BatchCreateChannelMembershipRequestSchema = type({
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe(
      'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
    ),
  ),
  MemberArns: type(MemberArnsSchema).and(
    type('unknown').describe('The ARNs of the members you want to add to the channel.'),
  ),
}).configure({ ref: 'BatchCreateChannelMembershipRequest' })

export type BatchCreateChannelMembershipRequest =
  typeof BatchCreateChannelMembershipRequestSchema.infer

export const MembershipItemListSchema = type(type(MembershipItemSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'MembershipItemList' })

export type MembershipItemList = typeof MembershipItemListSchema.infer

export const BatchCreateRoomMembershipRequestSchema = type({
  MembershipItemList: type(MembershipItemListSchema).and(
    type('unknown').describe('The list of membership items.'),
  ),
}).configure({ ref: 'BatchCreateRoomMembershipRequest' })

export type BatchCreateRoomMembershipRequest = typeof BatchCreateRoomMembershipRequestSchema.infer

export const NonEmptyStringListSchema = type(type(StringSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'NonEmptyStringList' })

export type NonEmptyStringList = typeof NonEmptyStringListSchema.infer

export const BatchDeletePhoneNumberRequestSchema = type({
  PhoneNumberIds: type(NonEmptyStringListSchema).and(
    type('unknown').describe('List of phone number IDs.'),
  ),
}).configure({ ref: 'BatchDeletePhoneNumberRequest' })

export type BatchDeletePhoneNumberRequest = typeof BatchDeletePhoneNumberRequestSchema.infer

export const UserIdListSchema = type(type(NonEmptyStringSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'UserIdList' })

export type UserIdList = typeof UserIdListSchema.infer

export const BatchSuspendUserRequestSchema = type({
  UserIdList: type(UserIdListSchema).and(
    type('unknown').describe('The request containing the user IDs to suspend.'),
  ),
}).configure({ ref: 'BatchSuspendUserRequest' })

export type BatchSuspendUserRequest = typeof BatchSuspendUserRequestSchema.infer

export const BatchUnsuspendUserRequestSchema = type({
  UserIdList: type(UserIdListSchema).and(
    type('unknown').describe('The request containing the user IDs to unsuspend.'),
  ),
}).configure({ ref: 'BatchUnsuspendUserRequest' })

export type BatchUnsuspendUserRequest = typeof BatchUnsuspendUserRequestSchema.infer

export const UpdatePhoneNumberRequestItemListSchema = type(UpdatePhoneNumberRequestItemSchema)
  .array()
  .configure({ ref: 'UpdatePhoneNumberRequestItemList' })

export type UpdatePhoneNumberRequestItemList = typeof UpdatePhoneNumberRequestItemListSchema.infer

export const BatchUpdatePhoneNumberRequestSchema = type({
  UpdatePhoneNumberRequestItems: type(UpdatePhoneNumberRequestItemListSchema).and(
    type('unknown').describe(
      'The request containing the phone number IDs and product types or calling names to update.',
    ),
  ),
}).configure({ ref: 'BatchUpdatePhoneNumberRequest' })

export type BatchUpdatePhoneNumberRequest = typeof BatchUpdatePhoneNumberRequestSchema.infer

export const UpdateUserRequestItemListSchema = type(type(UpdateUserRequestItemSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'UpdateUserRequestItemList' })

export type UpdateUserRequestItemList = typeof UpdateUserRequestItemListSchema.infer

export const BatchUpdateUserRequestSchema = type({
  UpdateUserRequestItems: type(UpdateUserRequestItemListSchema).and(
    type('unknown').describe('The request containing the user IDs and details to update.'),
  ),
}).configure({ ref: 'BatchUpdateUserRequest' })

export type BatchUpdateUserRequest = typeof BatchUpdateUserRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[-_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CountryListSchema = type(type(CountrySchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'CountryList' })

export type CountryList = typeof CountryListSchema.infer

export const CreateAccountRequestSchema = type({
  Name: type(AccountNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime account.'),
  ),
}).configure({ ref: 'CreateAccountRequest' })

export type CreateAccountRequest = typeof CreateAccountRequestSchema.infer

export const CreateAppInstanceAdminRequestSchema = type({
  AppInstanceAdminArn: type(ChimeArnSchema).and(
    type('unknown').describe(
      'The ARN of the administrator of the current <code>AppInstance</code>.',
    ),
  ),
}).configure({ ref: 'CreateAppInstanceAdminRequest' })

export type CreateAppInstanceAdminRequest = typeof CreateAppInstanceAdminRequestSchema.infer

export const CreateAppInstanceRequestSchema = type({
  Name: type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name of the <code>AppInstance</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
    ),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags assigned to the <code>AppInstance</code>.'),
  ),
}).configure({ ref: 'CreateAppInstanceRequest' })

export type CreateAppInstanceRequest = typeof CreateAppInstanceRequestSchema.infer

export const UserIdSchema = type('string')
  .and(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const CreateAppInstanceUserRequestSchema = type({
  AppInstanceArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstance</code> request.'),
  ),
  AppInstanceUserId: type(UserIdSchema).and(
    type('unknown').describe('The user ID of the <code>AppInstance</code>.'),
  ),
  Name: type(UserNameSchema).and(type('unknown').describe("The user's name.")),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe("The request's metadata. Limited to a 1KB string in UTF-8."),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The token assigned to the user requesting an <code>AppInstance</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags assigned to the <code>AppInstanceUser</code>.'),
  ),
}).configure({ ref: 'CreateAppInstanceUserRequest' })

export type CreateAppInstanceUserRequest = typeof CreateAppInstanceUserRequestSchema.infer

export const CreateAttendeeRequestSchema = type({
  ExternalUserId: type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'Tags?': type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
}).configure({ ref: 'CreateAttendeeRequest' })

export type CreateAttendeeRequest = typeof CreateAttendeeRequestSchema.infer

export const CreateBotRequestSchema = type({
  DisplayName: type(SensitiveStringSchema).and(type('unknown').describe('The bot display name.')),
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The domain of the Amazon Chime Enterprise account.'),
  ),
}).configure({ ref: 'CreateBotRequest' })

export type CreateBotRequest = typeof CreateBotRequestSchema.infer

export const CreateChannelBanRequestSchema = type({
  MemberArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the member being banned.'),
  ),
}).configure({ ref: 'CreateChannelBanRequest' })

export type CreateChannelBanRequest = typeof CreateChannelBanRequestSchema.infer

export const CreateChannelMembershipRequestSchema = type({
  MemberArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the member you want to add to the channel.'),
  ),
  Type: type(ChannelMembershipTypeSchema).and(
    type('unknown').describe(
      'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
    ),
  ),
}).configure({ ref: 'CreateChannelMembershipRequest' })

export type CreateChannelMembershipRequest = typeof CreateChannelMembershipRequestSchema.infer

export const CreateChannelModeratorRequestSchema = type({
  ChannelModeratorArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the moderator.'),
  ),
}).configure({ ref: 'CreateChannelModeratorRequest' })

export type CreateChannelModeratorRequest = typeof CreateChannelModeratorRequestSchema.infer

export const CreateChannelRequestSchema = type({
  AppInstanceArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the channel request.'),
  ),
  Name: type(NonEmptyResourceNameSchema).and(type('unknown').describe('The name of the channel.')),
  'Mode?': type(ChannelModeSchema).and(
    type('unknown').describe(
      'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
    ),
  ),
  'Privacy?': type(ChannelPrivacySchema).and(
    type('unknown').describe(
      "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
    ),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the creation request. Limited to 1KB and UTF-8.'),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The client token for the request. An <code>Idempotency</code> token.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the creation request.')),
}).configure({ ref: 'CreateChannelRequest' })

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const CreateMediaCapturePipelineRequestSchema = type({
  SourceType: type(MediaPipelineSourceTypeSchema).and(
    type('unknown').describe(
      'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
    ),
  ),
  SourceArn: type(ArnSchema).and(
    type('unknown').describe('ARN of the source from which the media artifacts are captured.'),
  ),
  SinkType: type(MediaPipelineSinkTypeSchema).and(
    type('unknown').describe(
      'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
    ),
  ),
  SinkArn: type(ArnSchema).and(type('unknown').describe('The ARN of the sink type.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
    ),
  ),
  'ChimeSdkMeetingConfiguration?': type(ChimeSdkMeetingConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
    ),
  ),
}).configure({ ref: 'CreateMediaCapturePipelineRequest' })

export type CreateMediaCapturePipelineRequest = typeof CreateMediaCapturePipelineRequestSchema.infer

export const CreateMeetingDialOutRequestSchema = type({
  FromPhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe(
      'Phone number used as the caller ID when the remote party receives a call.',
    ),
  ),
  ToPhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe('Phone number called when inviting someone to a meeting.'),
  ),
  JoinToken: type(JoinTokenStringSchema).and(
    type('unknown').describe(
      'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
    ),
  ),
}).configure({ ref: 'CreateMeetingDialOutRequest' })

export type CreateMeetingDialOutRequest = typeof CreateMeetingDialOutRequestSchema.infer

export const MeetingTagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'MeetingTagList' })

export type MeetingTagList = typeof MeetingTagListSchema.infer

export const MeetingNotificationConfigurationSchema = type({
  'SnsTopicArn?': type(ArnSchema).and(type('unknown').describe('The SNS topic ARN.')),
  'SqsQueueArn?': type(ArnSchema).and(type('unknown').describe('The SQS queue ARN.')),
})
  .describe(
    ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
  )
  .configure({ ref: 'MeetingNotificationConfiguration' })

export type MeetingNotificationConfiguration = typeof MeetingNotificationConfigurationSchema.infer

export const CreateMeetingRequestSchema = type({
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The unique identifier for the client request. Use a different token for different meetings.',
    ),
  ),
  'ExternalMeetingId?': type(ExternalMeetingIdTypeSchema).and(
    type('unknown').describe('The external meeting ID.'),
  ),
  'MeetingHostId?': type(ExternalUserIdTypeSchema).and(type('unknown').describe('Reserved.')),
  'MediaRegion?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
    ),
  ),
  'Tags?': type(MeetingTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
  'NotificationsConfiguration?': type(MeetingNotificationConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for resource targets to receive notifications when meeting and attendee events occur.',
    ),
  ),
}).configure({ ref: 'CreateMeetingRequest' })

export type CreateMeetingRequest = typeof CreateMeetingRequestSchema.infer

export const CreateMeetingWithAttendeesRequestItemListSchema = type(
  type(CreateAttendeeRequestItemSchema).array(),
)
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'CreateMeetingWithAttendeesRequestItemList' })

export type CreateMeetingWithAttendeesRequestItemList =
  typeof CreateMeetingWithAttendeesRequestItemListSchema.infer

export const CreateMeetingWithAttendeesRequestSchema = type({
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The unique identifier for the client request. Use a different token for different meetings.',
    ),
  ),
  'ExternalMeetingId?': type(ExternalMeetingIdTypeSchema).and(
    type('unknown').describe('The external meeting ID.'),
  ),
  'MeetingHostId?': type(ExternalUserIdTypeSchema).and(type('unknown').describe('Reserved.')),
  'MediaRegion?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
    ),
  ),
  'Tags?': type(MeetingTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
  'NotificationsConfiguration?': type(MeetingNotificationConfigurationSchema).and(
    type('unknown').describe(
      'The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (us-east-1).',
    ),
  ),
  'Attendees?': type(CreateMeetingWithAttendeesRequestItemListSchema).and(
    type('unknown').describe('The request containing the attendees to create.'),
  ),
}).configure({ ref: 'CreateMeetingWithAttendeesRequest' })

export type CreateMeetingWithAttendeesRequest = typeof CreateMeetingWithAttendeesRequestSchema.infer

export const CreatePhoneNumberOrderRequestSchema = type({
  ProductType: type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The phone number product type.'),
  ),
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
}).configure({ ref: 'CreatePhoneNumberOrderRequest' })

export type CreatePhoneNumberOrderRequest = typeof CreatePhoneNumberOrderRequestSchema.infer

export const ParticipantPhoneNumberListSchema = type(type(E164PhoneNumberSchema).array())
  .and(type('unknown[] == 2'))
  .configure({ ref: 'ParticipantPhoneNumberList' })

export type ParticipantPhoneNumberList = typeof ParticipantPhoneNumberListSchema.infer

export const ProxySessionNameStringSchema = type('string')
  .and(/^$|^[a-zA-Z0-9 ]{0,30}$/)
  .configure({ ref: 'ProxySessionNameString' })

export type ProxySessionNameString = typeof ProxySessionNameStringSchema.infer

export const CreateProxySessionRequestSchema = type({
  ParticipantPhoneNumbers: type(ParticipantPhoneNumberListSchema).and(
    type('unknown').describe('The participant phone numbers.'),
  ),
  'Name?': type(ProxySessionNameStringSchema).and(
    type('unknown').describe('The name of the proxy session.'),
  ),
  'ExpiryMinutes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The number of minutes allowed for the proxy session.'),
  ),
  Capabilities: type(CapabilityListSchema).and(
    type('unknown').describe('The proxy session capabilities.'),
  ),
  'NumberSelectionBehavior?': type(NumberSelectionBehaviorSchema).and(
    type('unknown').describe(
      'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
    ),
  ),
  'GeoMatchLevel?': type(GeoMatchLevelSchema).and(
    type('unknown').describe(
      'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
    ),
  ),
  'GeoMatchParams?': type(GeoMatchParamsSchema).and(
    type('unknown').describe('The country and area code for the proxy phone number.'),
  ),
}).configure({ ref: 'CreateProxySessionRequest' })

export type CreateProxySessionRequest = typeof CreateProxySessionRequestSchema.infer

export const CreateRoomMembershipRequestSchema = type({
  MemberId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime member ID (user ID or bot ID).'),
  ),
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The role of the member.')),
}).configure({ ref: 'CreateRoomMembershipRequest' })

export type CreateRoomMembershipRequest = typeof CreateRoomMembershipRequestSchema.infer

export const CreateRoomRequestSchema = type({
  Name: type(SensitiveStringSchema).and(type('unknown').describe('The room name.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The idempotency token for the request.'),
  ),
}).configure({ ref: 'CreateRoomRequest' })

export type CreateRoomRequest = typeof CreateRoomRequestSchema.infer

export const SipHeadersMapSchema = type({ '[string]': SensitiveStringSchema }).configure({
  ref: 'SipHeadersMap',
})

export type SipHeadersMap = typeof SipHeadersMapSchema.infer

export const CreateSipMediaApplicationCallRequestSchema = type({
  FromPhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
    ),
  ),
  ToPhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number that the service should call.'),
  ),
  'SipHeaders?': type(SipHeadersMapSchema).and(
    type('unknown').describe('The SIP headers added to an outbound call leg.'),
  ),
}).configure({ ref: 'CreateSipMediaApplicationCallRequest' })

export type CreateSipMediaApplicationCallRequest =
  typeof CreateSipMediaApplicationCallRequestSchema.infer

export const CreateSipMediaApplicationRequestSchema = type({
  AwsRegion: type(StringSchema).and(
    type('unknown').describe('The AWS Region assigned to the SIP media application.'),
  ),
  Name: type(SipMediaApplicationNameSchema).and(
    type('unknown').describe('The SIP media application name.'),
  ),
  Endpoints: type(SipMediaApplicationEndpointListSchema).and(
    type('unknown').describe(
      'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
    ),
  ),
}).configure({ ref: 'CreateSipMediaApplicationRequest' })

export type CreateSipMediaApplicationRequest = typeof CreateSipMediaApplicationRequestSchema.infer

export const CreateSipRuleRequestSchema = type({
  Name: type(SipRuleNameSchema).and(type('unknown').describe('The name of the SIP rule.')),
  TriggerType: type(SipRuleTriggerTypeSchema).and(
    type('unknown').describe(
      'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
    ),
  ),
  TriggerValue: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
    ),
  ),
  'Disabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Enables or disables a rule. You must disable rules before you can delete them.',
    ),
  ),
  TargetApplications: type(SipRuleTargetApplicationListSchema).and(
    type('unknown').describe(
      'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
    ),
  ),
}).configure({ ref: 'CreateSipRuleRequest' })

export type CreateSipRuleRequest = typeof CreateSipRuleRequestSchema.infer

export const CreateUserRequestSchema = type({
  'Username?': type(StringSchema).and(type('unknown').describe('The user name.')),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe("The user's email address.")),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
}).configure({ ref: 'CreateUserRequest' })

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CreateVoiceConnectorGroupRequestSchema = type({
  Name: type(VoiceConnectorGroupNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector group.'),
  ),
  'VoiceConnectorItems?': type(VoiceConnectorItemListSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connectors to route inbound calls to.'),
  ),
}).configure({ ref: 'CreateVoiceConnectorGroupRequest' })

export type CreateVoiceConnectorGroupRequest = typeof CreateVoiceConnectorGroupRequestSchema.infer

export const CreateVoiceConnectorRequestSchema = type({
  Name: type(VoiceConnectorNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector.'),
  ),
  'AwsRegion?': type(VoiceConnectorAwsRegionSchema).and(
    type('unknown').describe(
      ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
    ),
  ),
  RequireEncryption: type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, requires encryption for the Amazon Chime Voice Connector.',
    ),
  ),
}).configure({ ref: 'CreateVoiceConnectorRequest' })

export type CreateVoiceConnectorRequest = typeof CreateVoiceConnectorRequestSchema.infer

export const CredentialListSchema = type(CredentialSchema)
  .array()
  .configure({ ref: 'CredentialList' })

export type CredentialList = typeof CredentialListSchema.infer

export const DeleteAccountRequestSchema = type({}).configure({ ref: 'DeleteAccountRequest' })

export type DeleteAccountRequest = typeof DeleteAccountRequestSchema.infer

export const DeleteAppInstanceAdminRequestSchema = type({}).configure({
  ref: 'DeleteAppInstanceAdminRequest',
})

export type DeleteAppInstanceAdminRequest = typeof DeleteAppInstanceAdminRequestSchema.infer

export const DeleteAppInstanceRequestSchema = type({}).configure({
  ref: 'DeleteAppInstanceRequest',
})

export type DeleteAppInstanceRequest = typeof DeleteAppInstanceRequestSchema.infer

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = type({}).configure({
  ref: 'DeleteAppInstanceStreamingConfigurationsRequest',
})

export type DeleteAppInstanceStreamingConfigurationsRequest =
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema.infer

export const DeleteAppInstanceUserRequestSchema = type({}).configure({
  ref: 'DeleteAppInstanceUserRequest',
})

export type DeleteAppInstanceUserRequest = typeof DeleteAppInstanceUserRequestSchema.infer

export const DeleteAttendeeRequestSchema = type({}).configure({ ref: 'DeleteAttendeeRequest' })

export type DeleteAttendeeRequest = typeof DeleteAttendeeRequestSchema.infer

export const DeleteChannelBanRequestSchema = type({}).configure({ ref: 'DeleteChannelBanRequest' })

export type DeleteChannelBanRequest = typeof DeleteChannelBanRequestSchema.infer

export const DeleteChannelMembershipRequestSchema = type({}).configure({
  ref: 'DeleteChannelMembershipRequest',
})

export type DeleteChannelMembershipRequest = typeof DeleteChannelMembershipRequestSchema.infer

export const DeleteChannelMessageRequestSchema = type({}).configure({
  ref: 'DeleteChannelMessageRequest',
})

export type DeleteChannelMessageRequest = typeof DeleteChannelMessageRequestSchema.infer

export const DeleteChannelModeratorRequestSchema = type({}).configure({
  ref: 'DeleteChannelModeratorRequest',
})

export type DeleteChannelModeratorRequest = typeof DeleteChannelModeratorRequestSchema.infer

export const DeleteChannelRequestSchema = type({}).configure({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeleteEventsConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteEventsConfigurationRequest',
})

export type DeleteEventsConfigurationRequest = typeof DeleteEventsConfigurationRequestSchema.infer

export const DeleteMediaCapturePipelineRequestSchema = type({}).configure({
  ref: 'DeleteMediaCapturePipelineRequest',
})

export type DeleteMediaCapturePipelineRequest = typeof DeleteMediaCapturePipelineRequestSchema.infer

export const DeleteMeetingRequestSchema = type({}).configure({ ref: 'DeleteMeetingRequest' })

export type DeleteMeetingRequest = typeof DeleteMeetingRequestSchema.infer

export const DeletePhoneNumberRequestSchema = type({}).configure({
  ref: 'DeletePhoneNumberRequest',
})

export type DeletePhoneNumberRequest = typeof DeletePhoneNumberRequestSchema.infer

export const DeleteProxySessionRequestSchema = type({}).configure({
  ref: 'DeleteProxySessionRequest',
})

export type DeleteProxySessionRequest = typeof DeleteProxySessionRequestSchema.infer

export const DeleteRoomMembershipRequestSchema = type({}).configure({
  ref: 'DeleteRoomMembershipRequest',
})

export type DeleteRoomMembershipRequest = typeof DeleteRoomMembershipRequestSchema.infer

export const DeleteRoomRequestSchema = type({}).configure({ ref: 'DeleteRoomRequest' })

export type DeleteRoomRequest = typeof DeleteRoomRequestSchema.infer

export const DeleteSipMediaApplicationRequestSchema = type({}).configure({
  ref: 'DeleteSipMediaApplicationRequest',
})

export type DeleteSipMediaApplicationRequest = typeof DeleteSipMediaApplicationRequestSchema.infer

export const DeleteSipRuleRequestSchema = type({}).configure({ ref: 'DeleteSipRuleRequest' })

export type DeleteSipRuleRequest = typeof DeleteSipRuleRequestSchema.infer

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorEmergencyCallingConfigurationRequest',
})

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const DeleteVoiceConnectorGroupRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorGroupRequest',
})

export type DeleteVoiceConnectorGroupRequest = typeof DeleteVoiceConnectorGroupRequestSchema.infer

export const DeleteVoiceConnectorOriginationRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorOriginationRequest',
})

export type DeleteVoiceConnectorOriginationRequest =
  typeof DeleteVoiceConnectorOriginationRequestSchema.infer

export const DeleteVoiceConnectorProxyRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorProxyRequest',
})

export type DeleteVoiceConnectorProxyRequest = typeof DeleteVoiceConnectorProxyRequestSchema.infer

export const DeleteVoiceConnectorRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorRequest',
})

export type DeleteVoiceConnectorRequest = typeof DeleteVoiceConnectorRequestSchema.infer

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorStreamingConfigurationRequest',
})

export type DeleteVoiceConnectorStreamingConfigurationRequest =
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema.infer

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = type({
  Usernames: type(SensitiveStringListSchema).and(
    type('unknown').describe(
      'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
    ),
  ),
}).configure({ ref: 'DeleteVoiceConnectorTerminationCredentialsRequest' })

export type DeleteVoiceConnectorTerminationCredentialsRequest =
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema.infer

export const DeleteVoiceConnectorTerminationRequestSchema = type({}).configure({
  ref: 'DeleteVoiceConnectorTerminationRequest',
})

export type DeleteVoiceConnectorTerminationRequest =
  typeof DeleteVoiceConnectorTerminationRequestSchema.infer

export const DescribeAppInstanceAdminRequestSchema = type({}).configure({
  ref: 'DescribeAppInstanceAdminRequest',
})

export type DescribeAppInstanceAdminRequest = typeof DescribeAppInstanceAdminRequestSchema.infer

export const DescribeAppInstanceRequestSchema = type({}).configure({
  ref: 'DescribeAppInstanceRequest',
})

export type DescribeAppInstanceRequest = typeof DescribeAppInstanceRequestSchema.infer

export const DescribeAppInstanceUserRequestSchema = type({}).configure({
  ref: 'DescribeAppInstanceUserRequest',
})

export type DescribeAppInstanceUserRequest = typeof DescribeAppInstanceUserRequestSchema.infer

export const DescribeChannelBanRequestSchema = type({}).configure({
  ref: 'DescribeChannelBanRequest',
})

export type DescribeChannelBanRequest = typeof DescribeChannelBanRequestSchema.infer

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = type({}).configure({
  ref: 'DescribeChannelMembershipForAppInstanceUserRequest',
})

export type DescribeChannelMembershipForAppInstanceUserRequest =
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema.infer

export const DescribeChannelMembershipRequestSchema = type({}).configure({
  ref: 'DescribeChannelMembershipRequest',
})

export type DescribeChannelMembershipRequest = typeof DescribeChannelMembershipRequestSchema.infer

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = type({}).configure({
  ref: 'DescribeChannelModeratedByAppInstanceUserRequest',
})

export type DescribeChannelModeratedByAppInstanceUserRequest =
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema.infer

export const DescribeChannelModeratorRequestSchema = type({}).configure({
  ref: 'DescribeChannelModeratorRequest',
})

export type DescribeChannelModeratorRequest = typeof DescribeChannelModeratorRequestSchema.infer

export const DescribeChannelRequestSchema = type({}).configure({ ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = typeof DescribeChannelRequestSchema.infer

export const DisassociatePhoneNumberFromUserRequestSchema = type({}).configure({
  ref: 'DisassociatePhoneNumberFromUserRequest',
})

export type DisassociatePhoneNumberFromUserRequest =
  typeof DisassociatePhoneNumberFromUserRequestSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
}).configure({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorGroupRequest' })

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequest =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
}).configure({ ref: 'DisassociatePhoneNumbersFromVoiceConnectorRequest' })

export type DisassociatePhoneNumbersFromVoiceConnectorRequest =
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema.infer

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = type({
  GroupNames: type(NonEmptyStringListSchema).and(
    type('unknown').describe('The sign-in delegate group names.'),
  ),
}).configure({ ref: 'DisassociateSigninDelegateGroupsFromAccountRequest' })

export type DisassociateSigninDelegateGroupsFromAccountRequest =
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema.infer

export const GetAccountRequestSchema = type({}).configure({ ref: 'GetAccountRequest' })

export type GetAccountRequest = typeof GetAccountRequestSchema.infer

export const GetAccountSettingsRequestSchema = type({}).configure({
  ref: 'GetAccountSettingsRequest',
})

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequestSchema.infer

export const GetAppInstanceRetentionSettingsRequestSchema = type({}).configure({
  ref: 'GetAppInstanceRetentionSettingsRequest',
})

export type GetAppInstanceRetentionSettingsRequest =
  typeof GetAppInstanceRetentionSettingsRequestSchema.infer

export const GetAppInstanceStreamingConfigurationsRequestSchema = type({}).configure({
  ref: 'GetAppInstanceStreamingConfigurationsRequest',
})

export type GetAppInstanceStreamingConfigurationsRequest =
  typeof GetAppInstanceStreamingConfigurationsRequestSchema.infer

export const GetAttendeeRequestSchema = type({}).configure({ ref: 'GetAttendeeRequest' })

export type GetAttendeeRequest = typeof GetAttendeeRequestSchema.infer

export const GetBotRequestSchema = type({}).configure({ ref: 'GetBotRequest' })

export type GetBotRequest = typeof GetBotRequestSchema.infer

export const GetChannelMessageRequestSchema = type({}).configure({
  ref: 'GetChannelMessageRequest',
})

export type GetChannelMessageRequest = typeof GetChannelMessageRequestSchema.infer

export const GetEventsConfigurationRequestSchema = type({}).configure({
  ref: 'GetEventsConfigurationRequest',
})

export type GetEventsConfigurationRequest = typeof GetEventsConfigurationRequestSchema.infer

export const GetMediaCapturePipelineRequestSchema = type({}).configure({
  ref: 'GetMediaCapturePipelineRequest',
})

export type GetMediaCapturePipelineRequest = typeof GetMediaCapturePipelineRequestSchema.infer

export const GetMeetingRequestSchema = type({}).configure({ ref: 'GetMeetingRequest' })

export type GetMeetingRequest = typeof GetMeetingRequestSchema.infer

export const GetMessagingSessionEndpointRequestSchema = type({}).configure({
  ref: 'GetMessagingSessionEndpointRequest',
})

export type GetMessagingSessionEndpointRequest =
  typeof GetMessagingSessionEndpointRequestSchema.infer

export const GetPhoneNumberOrderRequestSchema = type({}).configure({
  ref: 'GetPhoneNumberOrderRequest',
})

export type GetPhoneNumberOrderRequest = typeof GetPhoneNumberOrderRequestSchema.infer

export const GetPhoneNumberRequestSchema = type({}).configure({ ref: 'GetPhoneNumberRequest' })

export type GetPhoneNumberRequest = typeof GetPhoneNumberRequestSchema.infer

export const GetProxySessionRequestSchema = type({}).configure({ ref: 'GetProxySessionRequest' })

export type GetProxySessionRequest = typeof GetProxySessionRequestSchema.infer

export const GetRetentionSettingsRequestSchema = type({}).configure({
  ref: 'GetRetentionSettingsRequest',
})

export type GetRetentionSettingsRequest = typeof GetRetentionSettingsRequestSchema.infer

export const GetRoomRequestSchema = type({}).configure({ ref: 'GetRoomRequest' })

export type GetRoomRequest = typeof GetRoomRequestSchema.infer

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = type({}).configure({
  ref: 'GetSipMediaApplicationLoggingConfigurationRequest',
})

export type GetSipMediaApplicationLoggingConfigurationRequest =
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema.infer

export const GetSipMediaApplicationRequestSchema = type({}).configure({
  ref: 'GetSipMediaApplicationRequest',
})

export type GetSipMediaApplicationRequest = typeof GetSipMediaApplicationRequestSchema.infer

export const GetSipRuleRequestSchema = type({}).configure({ ref: 'GetSipRuleRequest' })

export type GetSipRuleRequest = typeof GetSipRuleRequestSchema.infer

export const GetUserRequestSchema = type({}).configure({ ref: 'GetUserRequest' })

export type GetUserRequest = typeof GetUserRequestSchema.infer

export const GetUserSettingsRequestSchema = type({}).configure({ ref: 'GetUserSettingsRequest' })

export type GetUserSettingsRequest = typeof GetUserSettingsRequestSchema.infer

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorEmergencyCallingConfigurationRequest',
})

export type GetVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const GetVoiceConnectorGroupRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorGroupRequest',
})

export type GetVoiceConnectorGroupRequest = typeof GetVoiceConnectorGroupRequestSchema.infer

export const GetVoiceConnectorLoggingConfigurationRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorLoggingConfigurationRequest',
})

export type GetVoiceConnectorLoggingConfigurationRequest =
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema.infer

export const GetVoiceConnectorOriginationRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorOriginationRequest',
})

export type GetVoiceConnectorOriginationRequest =
  typeof GetVoiceConnectorOriginationRequestSchema.infer

export const GetVoiceConnectorProxyRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorProxyRequest',
})

export type GetVoiceConnectorProxyRequest = typeof GetVoiceConnectorProxyRequestSchema.infer

export const GetVoiceConnectorRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorRequest',
})

export type GetVoiceConnectorRequest = typeof GetVoiceConnectorRequestSchema.infer

export const GetVoiceConnectorStreamingConfigurationRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorStreamingConfigurationRequest',
})

export type GetVoiceConnectorStreamingConfigurationRequest =
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema.infer

export const GetVoiceConnectorTerminationHealthRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorTerminationHealthRequest',
})

export type GetVoiceConnectorTerminationHealthRequest =
  typeof GetVoiceConnectorTerminationHealthRequestSchema.infer

export const GetVoiceConnectorTerminationRequestSchema = type({}).configure({
  ref: 'GetVoiceConnectorTerminationRequest',
})

export type GetVoiceConnectorTerminationRequest =
  typeof GetVoiceConnectorTerminationRequestSchema.infer

export const UserEmailListSchema = type(type(EmailAddressSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'UserEmailList' })

export type UserEmailList = typeof UserEmailListSchema.infer

export const InviteUsersRequestSchema = type({
  UserEmailList: type(UserEmailListSchema).and(
    type('unknown').describe('The user email addresses to which to send the email invitation.'),
  ),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
}).configure({ ref: 'InviteUsersRequest' })

export type InviteUsersRequest = typeof InviteUsersRequestSchema.infer

export const ProfileServiceMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 200',
).configure({ ref: 'ProfileServiceMaxResults' })

export type ProfileServiceMaxResults = typeof ProfileServiceMaxResultsSchema.infer

export const ListAccountsRequestSchema = type({}).configure({ ref: 'ListAccountsRequest' })

export type ListAccountsRequest = typeof ListAccountsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAppInstanceAdminsRequestSchema = type({}).configure({
  ref: 'ListAppInstanceAdminsRequest',
})

export type ListAppInstanceAdminsRequest = typeof ListAppInstanceAdminsRequestSchema.infer

export const ListAppInstanceUsersRequestSchema = type({}).configure({
  ref: 'ListAppInstanceUsersRequest',
})

export type ListAppInstanceUsersRequest = typeof ListAppInstanceUsersRequestSchema.infer

export const ListAppInstancesRequestSchema = type({}).configure({ ref: 'ListAppInstancesRequest' })

export type ListAppInstancesRequest = typeof ListAppInstancesRequestSchema.infer

export const ListAttendeeTagsRequestSchema = type({}).configure({ ref: 'ListAttendeeTagsRequest' })

export type ListAttendeeTagsRequest = typeof ListAttendeeTagsRequestSchema.infer

export const ResultMaxSchema = type('number.integer >= 1 & number.integer <= 99').configure({
  ref: 'ResultMax',
})

export type ResultMax = typeof ResultMaxSchema.infer

export const ListAttendeesRequestSchema = type({}).configure({ ref: 'ListAttendeesRequest' })

export type ListAttendeesRequest = typeof ListAttendeesRequestSchema.infer

export const ListBotsRequestSchema = type({}).configure({ ref: 'ListBotsRequest' })

export type ListBotsRequest = typeof ListBotsRequestSchema.infer

export const ListChannelBansRequestSchema = type({}).configure({ ref: 'ListChannelBansRequest' })

export type ListChannelBansRequest = typeof ListChannelBansRequestSchema.infer

export const ListChannelMembershipsForAppInstanceUserRequestSchema = type({}).configure({
  ref: 'ListChannelMembershipsForAppInstanceUserRequest',
})

export type ListChannelMembershipsForAppInstanceUserRequest =
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema.infer

export const ListChannelMembershipsRequestSchema = type({}).configure({
  ref: 'ListChannelMembershipsRequest',
})

export type ListChannelMembershipsRequest = typeof ListChannelMembershipsRequestSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'").configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

export const ListChannelMessagesRequestSchema = type({}).configure({
  ref: 'ListChannelMessagesRequest',
})

export type ListChannelMessagesRequest = typeof ListChannelMessagesRequestSchema.infer

export const ListChannelModeratorsRequestSchema = type({}).configure({
  ref: 'ListChannelModeratorsRequest',
})

export type ListChannelModeratorsRequest = typeof ListChannelModeratorsRequestSchema.infer

export const ListChannelsModeratedByAppInstanceUserRequestSchema = type({}).configure({
  ref: 'ListChannelsModeratedByAppInstanceUserRequest',
})

export type ListChannelsModeratedByAppInstanceUserRequest =
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema.infer

export const ListChannelsRequestSchema = type({}).configure({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const ListMediaCapturePipelinesRequestSchema = type({}).configure({
  ref: 'ListMediaCapturePipelinesRequest',
})

export type ListMediaCapturePipelinesRequest = typeof ListMediaCapturePipelinesRequestSchema.infer

export const ListMeetingTagsRequestSchema = type({}).configure({ ref: 'ListMeetingTagsRequest' })

export type ListMeetingTagsRequest = typeof ListMeetingTagsRequestSchema.infer

export const ListMeetingsRequestSchema = type({}).configure({ ref: 'ListMeetingsRequest' })

export type ListMeetingsRequest = typeof ListMeetingsRequestSchema.infer

export const ListPhoneNumberOrdersRequestSchema = type({}).configure({
  ref: 'ListPhoneNumberOrdersRequest',
})

export type ListPhoneNumberOrdersRequest = typeof ListPhoneNumberOrdersRequestSchema.infer

export const ListPhoneNumbersRequestSchema = type({}).configure({ ref: 'ListPhoneNumbersRequest' })

export type ListPhoneNumbersRequest = typeof ListPhoneNumbersRequestSchema.infer

export const ListProxySessionsRequestSchema = type({}).configure({
  ref: 'ListProxySessionsRequest',
})

export type ListProxySessionsRequest = typeof ListProxySessionsRequestSchema.infer

export const ListRoomMembershipsRequestSchema = type({}).configure({
  ref: 'ListRoomMembershipsRequest',
})

export type ListRoomMembershipsRequest = typeof ListRoomMembershipsRequestSchema.infer

export const ListRoomsRequestSchema = type({}).configure({ ref: 'ListRoomsRequest' })

export type ListRoomsRequest = typeof ListRoomsRequestSchema.infer

export const ListSipMediaApplicationsRequestSchema = type({}).configure({
  ref: 'ListSipMediaApplicationsRequest',
})

export type ListSipMediaApplicationsRequest = typeof ListSipMediaApplicationsRequestSchema.infer

export const ListSipRulesRequestSchema = type({}).configure({ ref: 'ListSipRulesRequest' })

export type ListSipRulesRequest = typeof ListSipRulesRequestSchema.infer

export const ListSupportedPhoneNumberCountriesRequestSchema = type({}).configure({
  ref: 'ListSupportedPhoneNumberCountriesRequest',
})

export type ListSupportedPhoneNumberCountriesRequest =
  typeof ListSupportedPhoneNumberCountriesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListUsersRequestSchema = type({}).configure({ ref: 'ListUsersRequest' })

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const ListVoiceConnectorGroupsRequestSchema = type({}).configure({
  ref: 'ListVoiceConnectorGroupsRequest',
})

export type ListVoiceConnectorGroupsRequest = typeof ListVoiceConnectorGroupsRequestSchema.infer

export const ListVoiceConnectorTerminationCredentialsRequestSchema = type({}).configure({
  ref: 'ListVoiceConnectorTerminationCredentialsRequest',
})

export type ListVoiceConnectorTerminationCredentialsRequest =
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema.infer

export const ListVoiceConnectorsRequestSchema = type({}).configure({
  ref: 'ListVoiceConnectorsRequest',
})

export type ListVoiceConnectorsRequest = typeof ListVoiceConnectorsRequestSchema.infer

export const LogoutUserRequestSchema = type({}).configure({ ref: 'LogoutUserRequest' })

export type LogoutUserRequest = typeof LogoutUserRequestSchema.infer

export const MeetingTagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'MeetingTagKeyList' })

export type MeetingTagKeyList = typeof MeetingTagKeyListSchema.infer

export const NonEmptyContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'NonEmptyContent' })

export type NonEmptyContent = typeof NonEmptyContentSchema.infer

export const PhoneNumberMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 500',
).configure({ ref: 'PhoneNumberMaxResults' })

export type PhoneNumberMaxResults = typeof PhoneNumberMaxResultsSchema.infer

export const PutAppInstanceRetentionSettingsRequestSchema = type({
  AppInstanceRetentionSettings: type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The time in days to retain data. Data type: number.'),
  ),
}).configure({ ref: 'PutAppInstanceRetentionSettingsRequest' })

export type PutAppInstanceRetentionSettingsRequest =
  typeof PutAppInstanceRetentionSettingsRequestSchema.infer

export const PutAppInstanceStreamingConfigurationsRequestSchema = type({
  AppInstanceStreamingConfigurations: type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming configurations set for an <code>AppInstance</code>.'),
  ),
}).configure({ ref: 'PutAppInstanceStreamingConfigurationsRequest' })

export type PutAppInstanceStreamingConfigurationsRequest =
  typeof PutAppInstanceStreamingConfigurationsRequestSchema.infer

export const PutEventsConfigurationRequestSchema = type({
  'OutboundEventsHTTPSEndpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe('HTTPS endpoint that allows the bot to receive outgoing events.'),
  ),
  'LambdaFunctionArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('Lambda function ARN that allows the bot to receive outgoing events.'),
  ),
}).configure({ ref: 'PutEventsConfigurationRequest' })

export type PutEventsConfigurationRequest = typeof PutEventsConfigurationRequestSchema.infer

export const PutRetentionSettingsRequestSchema = type({
  RetentionSettings: type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
}).configure({ ref: 'PutRetentionSettingsRequest' })

export type PutRetentionSettingsRequest = typeof PutRetentionSettingsRequestSchema.infer

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The actual logging configuration.')),
}).configure({ ref: 'PutSipMediaApplicationLoggingConfigurationRequest' })

export type PutSipMediaApplicationLoggingConfigurationRequest =
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema.infer

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({
  EmergencyCallingConfiguration: type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
}).configure({ ref: 'PutVoiceConnectorEmergencyCallingConfigurationRequest' })

export type PutVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const PutVoiceConnectorLoggingConfigurationRequestSchema = type({
  LoggingConfiguration: type(LoggingConfigurationSchema).and(
    type('unknown').describe('The logging configuration details to add.'),
  ),
}).configure({ ref: 'PutVoiceConnectorLoggingConfigurationRequest' })

export type PutVoiceConnectorLoggingConfigurationRequest =
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema.infer

export const PutVoiceConnectorOriginationRequestSchema = type({
  Origination: type(OriginationSchema).and(
    type('unknown').describe('The origination setting details to add.'),
  ),
}).configure({ ref: 'PutVoiceConnectorOriginationRequest' })

export type PutVoiceConnectorOriginationRequest =
  typeof PutVoiceConnectorOriginationRequestSchema.infer

export const PutVoiceConnectorProxyRequestSchema = type({
  DefaultSessionExpiryMinutes: type(IntegerSchema).and(
    type('unknown').describe('The default number of minutes allowed for proxy sessions.'),
  ),
  PhoneNumberPoolCountries: type(CountryListSchema).and(
    type('unknown').describe('The countries for proxy phone numbers to be selected from.'),
  ),
  'FallBackPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number to route calls to after a proxy session expires.'),
  ),
  'Disabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
    ),
  ),
}).configure({ ref: 'PutVoiceConnectorProxyRequest' })

export type PutVoiceConnectorProxyRequest = typeof PutVoiceConnectorProxyRequestSchema.infer

export const PutVoiceConnectorStreamingConfigurationRequestSchema = type({
  StreamingConfiguration: type(StreamingConfigurationSchema).and(
    type('unknown').describe('The streaming configuration details to add.'),
  ),
}).configure({ ref: 'PutVoiceConnectorStreamingConfigurationRequest' })

export type PutVoiceConnectorStreamingConfigurationRequest =
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema.infer

export const PutVoiceConnectorTerminationCredentialsRequestSchema = type({
  'Credentials?': type(CredentialListSchema).and(
    type('unknown').describe('The termination SIP credentials.'),
  ),
}).configure({ ref: 'PutVoiceConnectorTerminationCredentialsRequest' })

export type PutVoiceConnectorTerminationCredentialsRequest =
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema.infer

export const PutVoiceConnectorTerminationRequestSchema = type({
  Termination: type(TerminationSchema).and(
    type('unknown').describe('The termination setting details to add.'),
  ),
}).configure({ ref: 'PutVoiceConnectorTerminationRequest' })

export type PutVoiceConnectorTerminationRequest =
  typeof PutVoiceConnectorTerminationRequestSchema.infer

export const RedactChannelMessageRequestSchema = type({}).configure({
  ref: 'RedactChannelMessageRequest',
})

export type RedactChannelMessageRequest = typeof RedactChannelMessageRequestSchema.infer

export const RedactConversationMessageRequestSchema = type({}).configure({
  ref: 'RedactConversationMessageRequest',
})

export type RedactConversationMessageRequest = typeof RedactConversationMessageRequestSchema.infer

export const RedactRoomMessageRequestSchema = type({}).configure({
  ref: 'RedactRoomMessageRequest',
})

export type RedactRoomMessageRequest = typeof RedactRoomMessageRequestSchema.infer

export const RegenerateSecurityTokenRequestSchema = type({}).configure({
  ref: 'RegenerateSecurityTokenRequest',
})

export type RegenerateSecurityTokenRequest = typeof RegenerateSecurityTokenRequestSchema.infer

export const ResetPersonalPINRequestSchema = type({}).configure({ ref: 'ResetPersonalPINRequest' })

export type ResetPersonalPINRequest = typeof ResetPersonalPINRequestSchema.infer

export const RestorePhoneNumberRequestSchema = type({}).configure({
  ref: 'RestorePhoneNumberRequest',
})

export type RestorePhoneNumberRequest = typeof RestorePhoneNumberRequestSchema.infer

export const SMAUpdateCallArgumentsMapSchema = type({
  '[string]': SensitiveStringSchema,
}).configure({ ref: 'SMAUpdateCallArgumentsMap' })

export type SMAUpdateCallArgumentsMap = typeof SMAUpdateCallArgumentsMapSchema.infer

export const TollFreePrefixSchema = type('string')
  .and(/^8(00|33|44|55|66|77|88)$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .configure({ ref: 'TollFreePrefix' })

export type TollFreePrefix = typeof TollFreePrefixSchema.infer

export const SearchAvailablePhoneNumbersRequestSchema = type({}).configure({
  ref: 'SearchAvailablePhoneNumbersRequest',
})

export type SearchAvailablePhoneNumbersRequest =
  typeof SearchAvailablePhoneNumbersRequestSchema.infer

export const SendChannelMessageRequestSchema = type({
  Content: type(NonEmptyContentSchema).and(type('unknown').describe('The content of the message.')),
  Type: type(ChannelMessageTypeSchema).and(
    type('unknown').describe('The type of message, <code>STANDARD</code> or <code>CONTROL</code>.'),
  ),
  Persistence: type(ChannelMessagePersistenceTypeSchema).and(
    type('unknown').describe(
      'Boolean that controls whether the message is persisted on the back end. Required.',
    ),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The optional metadata for each message.'),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe('The <code>Idempotency</code> token for each client request.'),
  ),
}).configure({ ref: 'SendChannelMessageRequest' })

export type SendChannelMessageRequest = typeof SendChannelMessageRequestSchema.infer

export const TranscriptionConfigurationSchema = type({
  'EngineTranscribeSettings?': type(EngineTranscribeSettingsSchema).and(
    type('unknown').describe(
      'The transcription configuration settings passed to Amazon Transcribe.',
    ),
  ),
  'EngineTranscribeMedicalSettings?': type(EngineTranscribeMedicalSettingsSchema).and(
    type('unknown').describe(
      'The transcription configuration settings passed to Amazon Transcribe Medical.',
    ),
  ),
})
  .describe(
    'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
  )
  .configure({ ref: 'TranscriptionConfiguration' })

export type TranscriptionConfiguration = typeof TranscriptionConfigurationSchema.infer

export const StartMeetingTranscriptionRequestSchema = type({
  TranscriptionConfiguration: type(TranscriptionConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
    ),
  ),
}).configure({ ref: 'StartMeetingTranscriptionRequest' })

export type StartMeetingTranscriptionRequest = typeof StartMeetingTranscriptionRequestSchema.infer

export const StopMeetingTranscriptionRequestSchema = type({}).configure({
  ref: 'StopMeetingTranscriptionRequest',
})

export type StopMeetingTranscriptionRequest = typeof StopMeetingTranscriptionRequestSchema.infer

export const TagAttendeeRequestSchema = type({
  Tags: type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
}).configure({ ref: 'TagAttendeeRequest' })

export type TagAttendeeRequest = typeof TagAttendeeRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagMeetingRequestSchema = type({
  Tags: type(MeetingTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
}).configure({ ref: 'TagMeetingRequest' })

export type TagMeetingRequest = typeof TagMeetingRequestSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
  Tags: type(TagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagAttendeeRequestSchema = type({
  TagKeys: type(AttendeeTagKeyListSchema).and(type('unknown').describe('The tag keys.')),
}).configure({ ref: 'UntagAttendeeRequest' })

export type UntagAttendeeRequest = typeof UntagAttendeeRequestSchema.infer

export const UntagMeetingRequestSchema = type({
  TagKeys: type(MeetingTagKeyListSchema).and(type('unknown').describe('The tag keys.')),
}).configure({ ref: 'UntagMeetingRequest' })

export type UntagMeetingRequest = typeof UntagMeetingRequestSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccountRequestSchema = type({
  'Name?': type(AccountNameSchema).and(
    type('unknown').describe('The new name for the specified Amazon Chime account.'),
  ),
  'DefaultLicense?': type(LicenseSchema).and(
    type('unknown').describe(
      'The default license applied when you add users to an Amazon Chime account.',
    ),
  ),
}).configure({ ref: 'UpdateAccountRequest' })

export type UpdateAccountRequest = typeof UpdateAccountRequestSchema.infer

export const UpdateAccountSettingsRequestSchema = type({
  AccountSettings: type(AccountSettingsSchema).and(
    type('unknown').describe('The Amazon Chime account settings to update.'),
  ),
}).configure({ ref: 'UpdateAccountSettingsRequest' })

export type UpdateAccountSettingsRequest = typeof UpdateAccountSettingsRequestSchema.infer

export const UpdateAppInstanceRequestSchema = type({
  Name: type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name that you want to change.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata that you want to change.'),
  ),
}).configure({ ref: 'UpdateAppInstanceRequest' })

export type UpdateAppInstanceRequest = typeof UpdateAppInstanceRequestSchema.infer

export const UpdateAppInstanceUserRequestSchema = type({
  Name: type(UserNameSchema).and(
    type('unknown').describe('The name of the <code>AppInstanceUser</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the <code>AppInstanceUser</code>.'),
  ),
}).configure({ ref: 'UpdateAppInstanceUserRequest' })

export type UpdateAppInstanceUserRequest = typeof UpdateAppInstanceUserRequestSchema.infer

export const UpdateBotRequestSchema = type({
  'Disabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('When true, stops the specified bot from running in your account.'),
  ),
}).configure({ ref: 'UpdateBotRequest' })

export type UpdateBotRequest = typeof UpdateBotRequestSchema.infer

export const UpdateChannelMessageRequestSchema = type({
  'Content?': type(ContentSchema).and(
    type('unknown').describe('The content of the message being updated.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the message being updated.'),
  ),
}).configure({ ref: 'UpdateChannelMessageRequest' })

export type UpdateChannelMessageRequest = typeof UpdateChannelMessageRequestSchema.infer

export const UpdateChannelReadMarkerRequestSchema = type({}).configure({
  ref: 'UpdateChannelReadMarkerRequest',
})

export type UpdateChannelReadMarkerRequest = typeof UpdateChannelReadMarkerRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  Name: type(NonEmptyResourceNameSchema).and(type('unknown').describe('The name of the channel.')),
  Mode: type(ChannelModeSchema).and(type('unknown').describe('The mode of the update request.')),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata for the update request.'),
  ),
}).configure({ ref: 'UpdateChannelRequest' })

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateGlobalSettingsRequestSchema = type({
  'BusinessCalling?': type(BusinessCallingSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Business Calling settings.'),
  ),
  'VoiceConnector?': type(VoiceConnectorSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector settings.'),
  ),
}).configure({ ref: 'UpdateGlobalSettingsRequest' })

export type UpdateGlobalSettingsRequest = typeof UpdateGlobalSettingsRequestSchema.infer

export const UpdatePhoneNumberRequestSchema = type({
  'ProductType?': type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The outbound calling name associated with the phone number.'),
  ),
}).configure({ ref: 'UpdatePhoneNumberRequest' })

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequestSchema.infer

export const UpdatePhoneNumberSettingsRequestSchema = type({
  CallingName: type(CallingNameSchema).and(
    type('unknown').describe('The default outbound calling name for the account.'),
  ),
}).configure({ ref: 'UpdatePhoneNumberSettingsRequest' })

export type UpdatePhoneNumberSettingsRequest = typeof UpdatePhoneNumberSettingsRequestSchema.infer

export const UpdateProxySessionRequestSchema = type({
  Capabilities: type(CapabilityListSchema).and(
    type('unknown').describe('The proxy session capabilities.'),
  ),
  'ExpiryMinutes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The number of minutes allowed for the proxy session.'),
  ),
}).configure({ ref: 'UpdateProxySessionRequest' })

export type UpdateProxySessionRequest = typeof UpdateProxySessionRequestSchema.infer

export const UpdateRoomMembershipRequestSchema = type({
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The role of the member.')),
}).configure({ ref: 'UpdateRoomMembershipRequest' })

export type UpdateRoomMembershipRequest = typeof UpdateRoomMembershipRequestSchema.infer

export const UpdateRoomRequestSchema = type({
  'Name?': type(SensitiveStringSchema).and(type('unknown').describe('The room name.')),
}).configure({ ref: 'UpdateRoomRequest' })

export type UpdateRoomRequest = typeof UpdateRoomRequestSchema.infer

export const UpdateSipMediaApplicationCallRequestSchema = type({
  Arguments: type(SMAUpdateCallArgumentsMapSchema).and(
    type('unknown').describe(
      'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
    ),
  ),
}).configure({ ref: 'UpdateSipMediaApplicationCallRequest' })

export type UpdateSipMediaApplicationCallRequest =
  typeof UpdateSipMediaApplicationCallRequestSchema.infer

export const UpdateSipMediaApplicationRequestSchema = type({
  'Name?': type(SipMediaApplicationNameSchema).and(
    type('unknown').describe('The new name for the specified SIP media application.'),
  ),
  'Endpoints?': type(SipMediaApplicationEndpointListSchema).and(
    type('unknown').describe('The new set of endpoints for the specified SIP media application.'),
  ),
}).configure({ ref: 'UpdateSipMediaApplicationRequest' })

export type UpdateSipMediaApplicationRequest = typeof UpdateSipMediaApplicationRequestSchema.infer

export const UpdateSipRuleRequestSchema = type({
  Name: type(SipRuleNameSchema).and(
    type('unknown').describe('The new name for the specified SIP rule.'),
  ),
  'Disabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('The new value specified to indicate whether the rule is disabled.'),
  ),
  'TargetApplications?': type(SipRuleTargetApplicationListSchema).and(
    type('unknown').describe('The new value of the list of target applications.'),
  ),
}).configure({ ref: 'UpdateSipRuleRequest' })

export type UpdateSipRuleRequest = typeof UpdateSipRuleRequestSchema.infer

export const UpdateUserRequestSchema = type({
  'LicenseType?': type(LicenseSchema).and(
    type('unknown').describe(
      'The user license type to update. This must be a supported license type for the Amazon Chime account that the user belongs to.',
    ),
  ),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
  'AlexaForBusinessMetadata?': type(AlexaForBusinessMetadataSchema).and(
    type('unknown').describe('The Alexa for Business metadata.'),
  ),
}).configure({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UpdateUserSettingsRequestSchema = type({
  UserSettings: type(UserSettingsSchema).and(
    type('unknown').describe('The user settings to update.'),
  ),
}).configure({ ref: 'UpdateUserSettingsRequest' })

export type UpdateUserSettingsRequest = typeof UpdateUserSettingsRequestSchema.infer

export const UpdateVoiceConnectorGroupRequestSchema = type({
  Name: type(VoiceConnectorGroupNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector group.'),
  ),
  VoiceConnectorItems: type(VoiceConnectorItemListSchema).and(
    type('unknown').describe('The <code>VoiceConnectorItems</code> to associate with the group.'),
  ),
}).configure({ ref: 'UpdateVoiceConnectorGroupRequest' })

export type UpdateVoiceConnectorGroupRequest = typeof UpdateVoiceConnectorGroupRequestSchema.infer

export const UpdateVoiceConnectorRequestSchema = type({
  Name: type(VoiceConnectorNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector.'),
  ),
  RequireEncryption: type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, requires encryption for the Amazon Chime Voice Connector.',
    ),
  ),
}).configure({ ref: 'UpdateVoiceConnectorRequest' })

export type UpdateVoiceConnectorRequest = typeof UpdateVoiceConnectorRequestSchema.infer

export const ValidateE911AddressRequestSchema = type({
  AwsAccountId: type(NonEmptyStringSchema).and(type('unknown').describe('The AWS account ID.')),
  StreetNumber: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe(
      'The address street number, such as <code>200</code> or <code>2121</code>.',
    ),
  ),
  StreetInfo: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address street information, such as <code>8th Avenue</code>.'),
  ),
  City: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address city, such as <code>Portland</code>.'),
  ),
  State: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address state, such as <code>ME</code>.'),
  ),
  Country: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address country, such as <code>US</code>. '),
  ),
  PostalCode: type(SensitiveNonEmptyStringSchema).and(
    type('unknown').describe('The address postal code, such as <code>04352</code>.'),
  ),
}).configure({ ref: 'ValidateE911AddressRequest' })

export type ValidateE911AddressRequest = typeof ValidateE911AddressRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
