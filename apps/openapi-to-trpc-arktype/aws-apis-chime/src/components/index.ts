import { type } from 'arktype'

export const AssociatePhoneNumberWithUserResponseSchema = type({})

export type AssociatePhoneNumberWithUserResponseSchema =
  typeof AssociatePhoneNumberWithUserResponseSchema.infer

export const UnauthorizedClientExceptionSchema = type('unknown')

export type UnauthorizedClientExceptionSchema = typeof UnauthorizedClientExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ThrottledClientExceptionSchema = type('unknown')

export type ThrottledClientExceptionSchema = typeof ThrottledClientExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const ServiceFailureExceptionSchema = type('unknown')

export type ServiceFailureExceptionSchema = typeof ServiceFailureExceptionSchema.infer

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyStringSchema = typeof NonEmptyStringSchema.infer

export const ErrorCodeSchema = type(
  "'BadRequest' | 'Conflict' | 'Forbidden' | 'NotFound' | 'PreconditionFailed' | 'ResourceLimitExceeded' | 'ServiceFailure' | 'AccessDenied' | 'ServiceUnavailable' | 'Throttled' | 'Throttling' | 'Unauthorized' | 'Unprocessable' | 'VoiceConnectorGroupAssociationsExist' | 'PhoneNumberAssociationsExist'",
)

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const PhoneNumberErrorSchema = type({
  'PhoneNumberId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The phone number ID for which the action failed.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe(
  'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
)

export type PhoneNumberErrorSchema = typeof PhoneNumberErrorSchema.infer

export const PhoneNumberErrorListSchema = type(PhoneNumberErrorSchema).array()

export type PhoneNumberErrorListSchema = typeof PhoneNumberErrorListSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type AssociatePhoneNumbersWithVoiceConnectorResponseSchema =
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseSchema.infer

export const E164PhoneNumberSchema = type('string').and(/^\+?[1-9]\d{1,14}$/)

export type E164PhoneNumberSchema = typeof E164PhoneNumberSchema.infer

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema =
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema.infer

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = type({})

export type AssociateSigninDelegateGroupsWithAccountResponseSchema =
  typeof AssociateSigninDelegateGroupsWithAccountResponseSchema.infer

export const SigninDelegateGroupSchema = type({
  'GroupName?': type(NonEmptyStringSchema).and(type('unknown').describe('The group name.')),
}).describe(
  'An Active Directory (AD) group whose members are granted permission to act as delegates.',
)

export type SigninDelegateGroupSchema = typeof SigninDelegateGroupSchema.infer

export const ExternalUserIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExternalUserIdTypeSchema = typeof ExternalUserIdTypeSchema.infer

export const GuidStringSchema = type('string').and(
  /[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/,
)

export type GuidStringSchema = typeof GuidStringSchema.infer

export const JoinTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9+\/]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type JoinTokenStringSchema = typeof JoinTokenStringSchema.infer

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
}).describe(
  '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
)

export type AttendeeSchema = typeof AttendeeSchema.infer

export const AttendeeListSchema = type(AttendeeSchema).array()

export type AttendeeListSchema = typeof AttendeeListSchema.infer

export const CreateAttendeeErrorSchema = type({
  'ExternalUserId?': type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe(
  'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
)

export type CreateAttendeeErrorSchema = typeof CreateAttendeeErrorSchema.infer

export const BatchCreateAttendeeErrorListSchema = type(CreateAttendeeErrorSchema).array()

export type BatchCreateAttendeeErrorListSchema = typeof BatchCreateAttendeeErrorListSchema.infer

export const BatchCreateAttendeeResponseSchema = type({
  'Attendees?': type(AttendeeListSchema).and(
    type('unknown').describe('The attendee information, including attendees IDs and join tokens.'),
  ),
  'Errors?': type(BatchCreateAttendeeErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the attendees in the request, a list of the attendees is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchCreateAttendeeResponseSchema = typeof BatchCreateAttendeeResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag applied to a resource.')

export type TagSchema = typeof TagSchema.infer

export const AttendeeTagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 10'))

export type AttendeeTagListSchema = typeof AttendeeTagListSchema.infer

export const CreateAttendeeRequestItemSchema = type({
  ExternalUserId: type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'Tags?': type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
}).describe(
  'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
)

export type CreateAttendeeRequestItemSchema = typeof CreateAttendeeRequestItemSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededExceptionSchema = typeof ResourceLimitExceededExceptionSchema.infer

export const ChimeArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ChimeArnSchema = typeof ChimeArnSchema.infer

export const ResourceNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const IdentitySchema = type({
  'Arn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN in an Identity.')),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name in an Identity.')),
}).describe('The details of a user.')

export type IdentitySchema = typeof IdentitySchema.infer

export const ChannelMembershipTypeSchema = type("'DEFAULT' | 'HIDDEN'")

export type ChannelMembershipTypeSchema = typeof ChannelMembershipTypeSchema.infer

export const MembersSchema = type(IdentitySchema).array()

export type MembersSchema = typeof MembersSchema.infer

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
}).describe(
  'The membership information, including member ARNs, the channel ARN, and membership types.',
)

export type BatchChannelMembershipsSchema = typeof BatchChannelMembershipsSchema.infer

export const BatchCreateChannelMembershipErrorSchema = type({
  'MemberArn?': type(ChimeArnSchema).and(
    type('unknown').describe("The ARN of the member that the service couldn't add."),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('A list of failed member ARNs, error codes, and error messages.')

export type BatchCreateChannelMembershipErrorSchema =
  typeof BatchCreateChannelMembershipErrorSchema.infer

export const BatchCreateChannelMembershipErrorsSchema = type(
  BatchCreateChannelMembershipErrorSchema,
).array()

export type BatchCreateChannelMembershipErrorsSchema =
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
})

export type BatchCreateChannelMembershipResponseSchema =
  typeof BatchCreateChannelMembershipResponseSchema.infer

export const MemberErrorSchema = type({
  'MemberId?': type(NonEmptyStringSchema).and(type('unknown').describe('The member ID.')),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('The list of errors returned when a member action results in an error.')

export type MemberErrorSchema = typeof MemberErrorSchema.infer

export const MemberErrorListSchema = type(MemberErrorSchema).array()

export type MemberErrorListSchema = typeof MemberErrorListSchema.infer

export const BatchCreateRoomMembershipResponseSchema = type({
  'Errors?': type(MemberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the member IDs in the request, a list of the member IDs is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchCreateRoomMembershipResponseSchema =
  typeof BatchCreateRoomMembershipResponseSchema.infer

export const RoomMembershipRoleSchema = type("'Administrator' | 'Member'")

export type RoomMembershipRoleSchema = typeof RoomMembershipRoleSchema.infer

export const MembershipItemSchema = type({
  'MemberId?': type(NonEmptyStringSchema).and(type('unknown').describe('The member ID.')),
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The member role.')),
}).describe('Membership details, such as member ID and member role.')

export type MembershipItemSchema = typeof MembershipItemSchema.infer

export const BatchDeletePhoneNumberResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchDeletePhoneNumberResponseSchema = typeof BatchDeletePhoneNumberResponseSchema.infer

export const UserErrorSchema = type({
  'UserId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The user ID for which the action failed.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe(
  'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
)

export type UserErrorSchema = typeof UserErrorSchema.infer

export const UserErrorListSchema = type(UserErrorSchema).array()

export type UserErrorListSchema = typeof UserErrorListSchema.infer

export const BatchSuspendUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchSuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchSuspendUserResponseSchema = typeof BatchSuspendUserResponseSchema.infer

export const BatchUnsuspendUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchUnsuspendUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchUnsuspendUserResponseSchema = typeof BatchUnsuspendUserResponseSchema.infer

export const BatchUpdatePhoneNumberResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchUpdatePhoneNumberResponseSchema = typeof BatchUpdatePhoneNumberResponseSchema.infer

export const PhoneNumberProductTypeSchema = type(
  "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
)

export type PhoneNumberProductTypeSchema = typeof PhoneNumberProductTypeSchema.infer

export const CallingNameSchema = type('string').and(/^$|^[a-zA-Z0-9 ]{2,15}$/)

export type CallingNameSchema = typeof CallingNameSchema.infer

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
}).describe(
  'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
)

export type UpdatePhoneNumberRequestItemSchema = typeof UpdatePhoneNumberRequestItemSchema.infer

export const BatchUpdateUserResponseSchema = type({
  'UserErrors?': type(UserErrorListSchema).and(
    type('unknown').describe(
      'If the <a>BatchUpdateUser</a> action fails for one or more of the user IDs in the request, a list of the user IDs is returned, along with error codes and error messages.',
    ),
  ),
})

export type BatchUpdateUserResponseSchema = typeof BatchUpdateUserResponseSchema.infer

export const LicenseSchema = type("'Basic' | 'Plus' | 'Pro' | 'ProTrial'")

export type LicenseSchema = typeof LicenseSchema.infer

export const UserTypeSchema = type("'PrivateUser' | 'SharedDevice'")

export type UserTypeSchema = typeof UserTypeSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveStringSchema = typeof SensitiveStringSchema.infer

export const AlexaForBusinessMetadataSchema = type({
  'IsAlexaForBusinessEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Starts or stops Alexa for Business.'),
  ),
  'AlexaForBusinessRoomArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('The ARN of the room resource.'),
  ),
}).describe(
  'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
)

export type AlexaForBusinessMetadataSchema = typeof AlexaForBusinessMetadataSchema.infer

export const UpdateUserRequestItemSchema = type({
  UserId: type(NonEmptyStringSchema).and(type('unknown').describe('The user ID.')),
  'LicenseType?': type(LicenseSchema).and(type('unknown').describe('The user license type.')),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
  'AlexaForBusinessMetadata?': type(AlexaForBusinessMetadataSchema).and(
    type('unknown').describe('The Alexa for Business metadata.'),
  ),
}).describe('The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.')

export type UpdateUserRequestItemSchema = typeof UpdateUserRequestItemSchema.infer

export const AccountTypeSchema = type(
  "'Team' | 'EnterpriseDirectory' | 'EnterpriseLWA' | 'EnterpriseOIDC'",
)

export type AccountTypeSchema = typeof AccountTypeSchema.infer

export const Iso8601TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Iso8601TimestampSchema = typeof Iso8601TimestampSchema.infer

export const LicenseListSchema = type(LicenseSchema).array()

export type LicenseListSchema = typeof LicenseListSchema.infer

export const AccountStatusSchema = type("'Suspended' | 'Active'")

export type AccountStatusSchema = typeof AccountStatusSchema.infer

export const SigninDelegateGroupListSchema = type(SigninDelegateGroupSchema).array()

export type SigninDelegateGroupListSchema = typeof SigninDelegateGroupListSchema.infer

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
}).describe(
  'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
)

export type AccountSchema = typeof AccountSchema.infer

export const CreateAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The Amazon Chime account details.'),
  ),
})

export type CreateAccountResponseSchema = typeof CreateAccountResponseSchema.infer

export const CreateAppInstanceResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the <code>AppInstance</code>.'),
  ),
})

export type CreateAppInstanceResponseSchema = typeof CreateAppInstanceResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const CreateAppInstanceAdminResponseSchema = type({
  'AppInstanceAdmin?': type(IdentitySchema).and(
    type('unknown').describe('The name and ARN of the admin for the <code>AppInstance</code>.'),
  ),
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the of the admin for the <code>AppInstance</code>.'),
  ),
})

export type CreateAppInstanceAdminResponseSchema = typeof CreateAppInstanceAdminResponseSchema.infer

export const CreateAppInstanceUserResponseSchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(type('unknown').describe("The user's ARN.")),
})

export type CreateAppInstanceUserResponseSchema = typeof CreateAppInstanceUserResponseSchema.infer

export const CreateAttendeeResponseSchema = type({
  'Attendee?': type(AttendeeSchema).and(
    type('unknown').describe('The attendee information, including attendee ID and join token.'),
  ),
})

export type CreateAttendeeResponseSchema = typeof CreateAttendeeResponseSchema.infer

export const BotTypeSchema = type("'ChatBot'")

export type BotTypeSchema = typeof BotTypeSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBooleanSchema = typeof NullableBooleanSchema.infer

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
}).describe(
  'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
)

export type BotSchema = typeof BotSchema.infer

export const CreateBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The bot details.')),
})

export type CreateBotResponseSchema = typeof CreateBotResponseSchema.infer

export const CreateChannelResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
})

export type CreateChannelResponseSchema = typeof CreateChannelResponseSchema.infer

export const CreateChannelBanResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the response to the ban request.'),
  ),
  'Member?': type(IdentitySchema).and(
    type('unknown').describe(
      'The <code>ChannelArn</code> and <code>BannedIdentity</code> of the member in the ban response.',
    ),
  ),
})

export type CreateChannelBanResponseSchema = typeof CreateChannelBanResponseSchema.infer

export const CreateChannelMembershipResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'Member?': type(IdentitySchema).and(
    type('unknown').describe('The ARN and metadata of the member being added.'),
  ),
})

export type CreateChannelMembershipResponseSchema =
  typeof CreateChannelMembershipResponseSchema.infer

export const CreateChannelModeratorResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'ChannelModerator?': type(IdentitySchema).and(
    type('unknown').describe('The ARNs of the channel and the moderator.'),
  ),
})

export type CreateChannelModeratorResponseSchema = typeof CreateChannelModeratorResponseSchema.infer

export const MediaPipelineSourceTypeSchema = type("'ChimeSdkMeeting'")

export type MediaPipelineSourceTypeSchema = typeof MediaPipelineSourceTypeSchema.infer

export const ArnSchema = type('string')
  .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const MediaPipelineStatusSchema = type(
  "'Initializing' | 'InProgress' | 'Failed' | 'Stopping' | 'Stopped'",
)

export type MediaPipelineStatusSchema = typeof MediaPipelineStatusSchema.infer

export const MediaPipelineSinkTypeSchema = type("'S3Bucket'")

export type MediaPipelineSinkTypeSchema = typeof MediaPipelineSinkTypeSchema.infer

export const AttendeeIdListSchema = type(type(GuidStringSchema).array()).and(type('unknown[] >= 1'))

export type AttendeeIdListSchema = typeof AttendeeIdListSchema.infer

export const ExternalUserIdListSchema = type(type(ExternalUserIdTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ExternalUserIdListSchema = typeof ExternalUserIdListSchema.infer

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
}).describe(
  "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
)

export type SelectedVideoStreamsSchema = typeof SelectedVideoStreamsSchema.infer

export const SourceConfigurationSchema = type({
  'SelectedVideoStreams?': type(SelectedVideoStreamsSchema).and(
    type('unknown').describe(
      "The selected video streams to capture for a specified media capture pipeline. The number of video streams can't exceed 25.",
    ),
  ),
}).describe('Source configuration for a specified media capture pipeline.')

export type SourceConfigurationSchema = typeof SourceConfigurationSchema.infer

export const AudioMuxTypeSchema = type("'AudioOnly' | 'AudioWithActiveSpeakerVideo'")

export type AudioMuxTypeSchema = typeof AudioMuxTypeSchema.infer

export const AudioArtifactsConfigurationSchema = type({
  MuxType: type(AudioMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the audio artifact configuration object.'),
  ),
}).describe('The audio artifact configuration object.')

export type AudioArtifactsConfigurationSchema = typeof AudioArtifactsConfigurationSchema.infer

export const ArtifactsStateSchema = type("'Enabled' | 'Disabled'")

export type ArtifactsStateSchema = typeof ArtifactsStateSchema.infer

export const VideoMuxTypeSchema = type("'VideoOnly'")

export type VideoMuxTypeSchema = typeof VideoMuxTypeSchema.infer

export const VideoArtifactsConfigurationSchema = type({
  State: type(ArtifactsStateSchema).and(
    type('unknown').describe('Indicates whether the video artifact is enabled or disabled.'),
  ),
  'MuxType?': type(VideoMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the video artifact configuration object.'),
  ),
}).describe('The video artifact configuration object.')

export type VideoArtifactsConfigurationSchema = typeof VideoArtifactsConfigurationSchema.infer

export const ContentMuxTypeSchema = type("'ContentOnly'")

export type ContentMuxTypeSchema = typeof ContentMuxTypeSchema.infer

export const ContentArtifactsConfigurationSchema = type({
  State: type(ArtifactsStateSchema).and(
    type('unknown').describe('Indicates whether the content artifact is enabled or disabled.'),
  ),
  'MuxType?': type(ContentMuxTypeSchema).and(
    type('unknown').describe('The MUX type of the artifact configuration.'),
  ),
}).describe('The content artifact object.')

export type ContentArtifactsConfigurationSchema = typeof ContentArtifactsConfigurationSchema.infer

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
}).describe('The configuration for the artifacts.')

export type ArtifactsConfigurationSchema = typeof ArtifactsConfigurationSchema.infer

export const ChimeSdkMeetingConfigurationSchema = type({
  'SourceConfiguration?': type(SourceConfigurationSchema).and(
    type('unknown').describe('The source configuration for a specified media capture pipeline.'),
  ),
  'ArtifactsConfiguration?': type(ArtifactsConfigurationSchema).and(
    type('unknown').describe('The configuration for the artifacts in an Amazon Chime SDK meeting.'),
  ),
}).describe(
  'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
)

export type ChimeSdkMeetingConfigurationSchema = typeof ChimeSdkMeetingConfigurationSchema.infer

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
}).describe(
  'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
)

export type MediaCapturePipelineSchema = typeof MediaCapturePipelineSchema.infer

export const CreateMediaCapturePipelineResponseSchema = type({
  'MediaCapturePipeline?': type(MediaCapturePipelineSchema).and(
    type('unknown').describe(
      'A media capture pipeline object, the ID, source type, source ARN, sink type, and sink ARN of a media capture pipeline object.',
    ),
  ),
})

export type CreateMediaCapturePipelineResponseSchema =
  typeof CreateMediaCapturePipelineResponseSchema.infer

export const ExternalMeetingIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExternalMeetingIdTypeSchema = typeof ExternalMeetingIdTypeSchema.infer

export const UriTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type UriTypeSchema = typeof UriTypeSchema.infer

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
}).describe(
  'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
)

export type MediaPlacementSchema = typeof MediaPlacementSchema.infer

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
}).describe('A meeting created using the Amazon Chime SDK.')

export type MeetingSchema = typeof MeetingSchema.infer

export const CreateMeetingResponseSchema = type({
  'Meeting?': type(MeetingSchema).and(
    type('unknown').describe(
      ' The meeting information, including the meeting ID and <code>MediaPlacement</code> . ',
    ),
  ),
})

export type CreateMeetingResponseSchema = typeof CreateMeetingResponseSchema.infer

export const CreateMeetingDialOutResponseSchema = type({
  'TransactionId?': type(GuidStringSchema).and(
    type('unknown').describe('Unique ID that tracks API calls.'),
  ),
})

export type CreateMeetingDialOutResponseSchema = typeof CreateMeetingDialOutResponseSchema.infer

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
})

export type CreateMeetingWithAttendeesResponseSchema =
  typeof CreateMeetingWithAttendeesResponseSchema.infer

export const PhoneNumberOrderStatusSchema = type(
  "'Processing' | 'Successful' | 'Failed' | 'Partial'",
)

export type PhoneNumberOrderStatusSchema = typeof PhoneNumberOrderStatusSchema.infer

export const OrderedPhoneNumberStatusSchema = type("'Processing' | 'Acquired' | 'Failed'")

export type OrderedPhoneNumberStatusSchema = typeof OrderedPhoneNumberStatusSchema.infer

export const OrderedPhoneNumberSchema = type({
  'E164PhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number, in E.164 format.'),
  ),
  'Status?': type(OrderedPhoneNumberStatusSchema).and(
    type('unknown').describe('The phone number status.'),
  ),
}).describe('A phone number for which an order has been placed.')

export type OrderedPhoneNumberSchema = typeof OrderedPhoneNumberSchema.infer

export const OrderedPhoneNumberListSchema = type(OrderedPhoneNumberSchema).array()

export type OrderedPhoneNumberListSchema = typeof OrderedPhoneNumberListSchema.infer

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
}).describe('The details of a phone number order created for Amazon Chime.')

export type PhoneNumberOrderSchema = typeof PhoneNumberOrderSchema.infer

export const CreatePhoneNumberOrderResponseSchema = type({
  'PhoneNumberOrder?': type(PhoneNumberOrderSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
})

export type CreatePhoneNumberOrderResponseSchema = typeof CreatePhoneNumberOrderResponseSchema.infer

export const NonEmptyString128Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NonEmptyString128Schema = typeof NonEmptyString128Schema.infer

export const String128Schema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type String128Schema = typeof String128Schema.infer

export const ProxySessionStatusSchema = type("'Open' | 'InProgress' | 'Closed'")

export type ProxySessionStatusSchema = typeof ProxySessionStatusSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1')

export type PositiveIntegerSchema = typeof PositiveIntegerSchema.infer

export const CapabilitySchema = type("'Voice' | 'SMS'")

export type CapabilitySchema = typeof CapabilitySchema.infer

export const CapabilityListSchema = type(CapabilitySchema).array()

export type CapabilityListSchema = typeof CapabilityListSchema.infer

export const ParticipantSchema = type({
  'PhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe("The participant's phone number."),
  ),
  'ProxyPhoneNumber?': type(E164PhoneNumberSchema).and(
    type('unknown').describe("The participant's proxy phone number."),
  ),
}).describe(
  'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
)

export type ParticipantSchema = typeof ParticipantSchema.infer

export const ParticipantsSchema = type(ParticipantSchema).array()

export type ParticipantsSchema = typeof ParticipantsSchema.infer

export const NumberSelectionBehaviorSchema = type("'PreferSticky' | 'AvoidSticky'")

export type NumberSelectionBehaviorSchema = typeof NumberSelectionBehaviorSchema.infer

export const GeoMatchLevelSchema = type("'Country' | 'AreaCode'")

export type GeoMatchLevelSchema = typeof GeoMatchLevelSchema.infer

export const CountrySchema = type('string').and(/^$|^[A-Z]{2,2}$/)

export type CountrySchema = typeof CountrySchema.infer

export const AreaCodeSchema = type('string').and(/^$|^[0-9]{3,3}$/)

export type AreaCodeSchema = typeof AreaCodeSchema.infer

export const GeoMatchParamsSchema = type({
  Country: type(CountrySchema).and(type('unknown').describe('The country.')),
  AreaCode: type(AreaCodeSchema).and(type('unknown').describe('The area code.')),
}).describe('The country and area code for a proxy phone number in a proxy phone session.')

export type GeoMatchParamsSchema = typeof GeoMatchParamsSchema.infer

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
}).describe('The proxy session for an Amazon Chime Voice Connector.')

export type ProxySessionSchema = typeof ProxySessionSchema.infer

export const CreateProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
})

export type CreateProxySessionResponseSchema = typeof CreateProxySessionResponseSchema.infer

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
}).describe('The Amazon Chime chat room details.')

export type RoomSchema = typeof RoomSchema.infer

export const CreateRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
})

export type CreateRoomResponseSchema = typeof CreateRoomResponseSchema.infer

export const MemberTypeSchema = type("'User' | 'Bot' | 'Webhook'")

export type MemberTypeSchema = typeof MemberTypeSchema.infer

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
}).describe('The member details, such as email address, name, member ID, and member type.')

export type MemberSchema = typeof MemberSchema.infer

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
}).describe('The room membership details.')

export type RoomMembershipSchema = typeof RoomMembershipSchema.infer

export const CreateRoomMembershipResponseSchema = type({
  'RoomMembership?': type(RoomMembershipSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
})

export type CreateRoomMembershipResponseSchema = typeof CreateRoomMembershipResponseSchema.infer

export const SipMediaApplicationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SipMediaApplicationNameSchema = typeof SipMediaApplicationNameSchema.infer

export const FunctionArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type FunctionArnSchema = typeof FunctionArnSchema.infer

export const SipMediaApplicationEndpointSchema = type({
  'LambdaArn?': type(FunctionArnSchema).and(
    type('unknown').describe(
      'Valid Amazon Resource Name (ARN) of the Lambda function, version, or alias. The function must be created in the same AWS Region as the SIP media application.',
    ),
  ),
}).describe('The endpoint assigned to the SIP media application.')

export type SipMediaApplicationEndpointSchema = typeof SipMediaApplicationEndpointSchema.infer

export const SipMediaApplicationEndpointListSchema = type(
  type(SipMediaApplicationEndpointSchema).array(),
).and(type('unknown[] == 1'))

export type SipMediaApplicationEndpointListSchema =
  typeof SipMediaApplicationEndpointListSchema.infer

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
}).describe(
  'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
)

export type SipMediaApplicationSchema = typeof SipMediaApplicationSchema.infer

export const CreateSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The SIP media application details.'),
  ),
})

export type CreateSipMediaApplicationResponseSchema =
  typeof CreateSipMediaApplicationResponseSchema.infer

export const SipMediaApplicationCallSchema = type({
  'TransactionId?': type(GuidStringSchema).and(
    type('unknown').describe('The transaction ID of a call.'),
  ),
}).describe('A <code>Call</code> instance for a SIP media application.')

export type SipMediaApplicationCallSchema = typeof SipMediaApplicationCallSchema.infer

export const CreateSipMediaApplicationCallResponseSchema = type({
  'SipMediaApplicationCall?': type(SipMediaApplicationCallSchema).and(
    type('unknown').describe('The actual call.'),
  ),
})

export type CreateSipMediaApplicationCallResponseSchema =
  typeof CreateSipMediaApplicationCallResponseSchema.infer

export const SipRuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SipRuleNameSchema = typeof SipRuleNameSchema.infer

export const SipRuleTriggerTypeSchema = type("'ToPhoneNumber' | 'RequestUriHostname'")

export type SipRuleTriggerTypeSchema = typeof SipRuleTriggerTypeSchema.infer

export const SipApplicationPrioritySchema = type('number.integer >= 1')

export type SipApplicationPrioritySchema = typeof SipApplicationPrioritySchema.infer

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
}).describe(
  'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
)

export type SipRuleTargetApplicationSchema = typeof SipRuleTargetApplicationSchema.infer

export const SipRuleTargetApplicationListSchema = type(
  type(SipRuleTargetApplicationSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type SipRuleTargetApplicationListSchema = typeof SipRuleTargetApplicationListSchema.infer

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
}).describe(
  'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
)

export type SipRuleSchema = typeof SipRuleSchema.infer

export const CreateSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(
    type('unknown').describe(
      'Returns the SIP rule information, including the rule ID, triggers, and target applications.',
    ),
  ),
})

export type CreateSipRuleResponseSchema = typeof CreateSipRuleResponseSchema.infer

export const EmailAddressSchema = type('string').and(/.+@.+\..+/)

export type EmailAddressSchema = typeof EmailAddressSchema.infer

export const RegistrationStatusSchema = type("'Unregistered' | 'Registered' | 'Suspended'")

export type RegistrationStatusSchema = typeof RegistrationStatusSchema.infer

export const InviteStatusSchema = type("'Pending' | 'Accepted' | 'Failed'")

export type InviteStatusSchema = typeof InviteStatusSchema.infer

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
}).describe('The user on the Amazon Chime account.')

export type UserSchema = typeof UserSchema.infer

export const CreateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user on the Amazon Chime account.')),
})

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const VoiceConnectorAwsRegionSchema = type("'us-east-1' | 'us-west-2'")

export type VoiceConnectorAwsRegionSchema = typeof VoiceConnectorAwsRegionSchema.infer

export const VoiceConnectorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type VoiceConnectorNameSchema = typeof VoiceConnectorNameSchema.infer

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
}).describe(
  'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
)

export type VoiceConnectorSchema = typeof VoiceConnectorSchema.infer

export const CreateVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector details.'),
  ),
})

export type CreateVoiceConnectorResponseSchema = typeof CreateVoiceConnectorResponseSchema.infer

export const VoiceConnectorGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type VoiceConnectorGroupNameSchema = typeof VoiceConnectorGroupNameSchema.infer

export const VoiceConnectorItemPrioritySchema = type('number.integer >= 1 & number.integer <= 99')

export type VoiceConnectorItemPrioritySchema = typeof VoiceConnectorItemPrioritySchema.infer

export const VoiceConnectorItemSchema = type({
  VoiceConnectorId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector ID.'),
  ),
  Priority: type(VoiceConnectorItemPrioritySchema).and(
    type('unknown').describe(
      'The priority associated with the Amazon Chime Voice Connector, with 1 being the highest priority. Higher priority Amazon Chime Voice Connectors are attempted first.',
    ),
  ),
}).describe(
  'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
)

export type VoiceConnectorItemSchema = typeof VoiceConnectorItemSchema.infer

export const VoiceConnectorItemListSchema = type(VoiceConnectorItemSchema).array()

export type VoiceConnectorItemListSchema = typeof VoiceConnectorItemListSchema.infer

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
}).describe(
  'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
)

export type VoiceConnectorGroupSchema = typeof VoiceConnectorGroupSchema.infer

export const CreateVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector group details.'),
  ),
})

export type CreateVoiceConnectorGroupResponseSchema =
  typeof CreateVoiceConnectorGroupResponseSchema.infer

export const DeleteAccountResponseSchema = type({})

export type DeleteAccountResponseSchema = typeof DeleteAccountResponseSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown')

export type UnprocessableEntityExceptionSchema = typeof UnprocessableEntityExceptionSchema.infer

export const NonEmptyResourceNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type NonEmptyResourceNameSchema = typeof NonEmptyResourceNameSchema.infer

export const MetadataSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MetadataSchema = typeof MetadataSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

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
}).describe(
  'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
)

export type AppInstanceSchema = typeof AppInstanceSchema.infer

export const DescribeAppInstanceResponseSchema = type({
  'AppInstance?': type(AppInstanceSchema).and(
    type('unknown').describe(
      'The ARN, metadata, created and last-updated timestamps, and the name of the <code>AppInstance</code>. All timestamps use epoch milliseconds.',
    ),
  ),
})

export type DescribeAppInstanceResponseSchema = typeof DescribeAppInstanceResponseSchema.infer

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
}).describe('The details of an <code>AppInstanceAdmin</code>.')

export type AppInstanceAdminSchema = typeof AppInstanceAdminSchema.infer

export const DescribeAppInstanceAdminResponseSchema = type({
  'AppInstanceAdmin?': type(AppInstanceAdminSchema).and(
    type('unknown').describe(
      'The ARN and name of the <code>AppInstanceUser</code>, the ARN of the <code>AppInstance</code>, and the created and last-updated timestamps. All timestamps use epoch milliseconds.',
    ),
  ),
})

export type DescribeAppInstanceAdminResponseSchema =
  typeof DescribeAppInstanceAdminResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UserNameSchema = typeof UserNameSchema.infer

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
}).describe('The details of an <code>AppInstanceUser</code>.')

export type AppInstanceUserSchema = typeof AppInstanceUserSchema.infer

export const DescribeAppInstanceUserResponseSchema = type({
  'AppInstanceUser?': type(AppInstanceUserSchema).and(
    type('unknown').describe('The name of the <code>AppInstanceUser</code>.'),
  ),
})

export type DescribeAppInstanceUserResponseSchema =
  typeof DescribeAppInstanceUserResponseSchema.infer

export const ChannelModeSchema = type("'UNRESTRICTED' | 'RESTRICTED'")

export type ChannelModeSchema = typeof ChannelModeSchema.infer

export const ChannelPrivacySchema = type("'PUBLIC' | 'PRIVATE'")

export type ChannelPrivacySchema = typeof ChannelPrivacySchema.infer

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
}).describe('The details of a channel.')

export type ChannelSchema = typeof ChannelSchema.infer

export const DescribeChannelResponseSchema = type({
  'Channel?': type(ChannelSchema).and(type('unknown').describe('The channel details.')),
})

export type DescribeChannelResponseSchema = typeof DescribeChannelResponseSchema.infer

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
}).describe('The details of a channel ban.')

export type ChannelBanSchema = typeof ChannelBanSchema.infer

export const DescribeChannelBanResponseSchema = type({
  'ChannelBan?': type(ChannelBanSchema).and(type('unknown').describe('The details of the ban.')),
})

export type DescribeChannelBanResponseSchema = typeof DescribeChannelBanResponseSchema.infer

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
}).describe('The details of a channel member.')

export type ChannelMembershipSchema = typeof ChannelMembershipSchema.infer

export const DescribeChannelMembershipResponseSchema = type({
  'ChannelMembership?': type(ChannelMembershipSchema).and(
    type('unknown').describe('The details of the membership.'),
  ),
})

export type DescribeChannelMembershipResponseSchema =
  typeof DescribeChannelMembershipResponseSchema.infer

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
}).describe('Summary of the details of a <code>Channel</code>.')

export type ChannelSummarySchema = typeof ChannelSummarySchema.infer

export const AppInstanceUserMembershipSummarySchema = type({
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe('The type of <code>ChannelMembership</code>.'),
  ),
  'ReadMarkerTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which a message was last read.'),
  ),
}).describe('Summary of the membership details of an <code>AppInstanceUser</code>.')

export type AppInstanceUserMembershipSummarySchema =
  typeof AppInstanceUserMembershipSummarySchema.infer

export const ChannelMembershipForAppInstanceUserSummarySchema = type({
  'ChannelSummary?': type(ChannelSummarySchema).and(
    type('unknown').describe('Summary of the details of a <code>Channel</code>.'),
  ),
  'AppInstanceUserMembershipSummary?': type(AppInstanceUserMembershipSummarySchema).and(
    type('unknown').describe(
      'Summary of the membership details of an <code>AppInstanceUser</code>.',
    ),
  ),
}).describe('Summary of the channel membership details of an <code>AppInstanceUser</code>.')

export type ChannelMembershipForAppInstanceUserSummarySchema =
  typeof ChannelMembershipForAppInstanceUserSummarySchema.infer

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = type({
  'ChannelMembership?': type(ChannelMembershipForAppInstanceUserSummarySchema).and(
    type('unknown').describe('The channel to which a user belongs.'),
  ),
})

export type DescribeChannelMembershipForAppInstanceUserResponseSchema =
  typeof DescribeChannelMembershipForAppInstanceUserResponseSchema.infer

export const ChannelModeratedByAppInstanceUserSummarySchema = type({
  'ChannelSummary?': type(ChannelSummarySchema).and(
    type('unknown').describe('Summary of the details of a <code>Channel</code>.'),
  ),
}).describe('Summary of the details of a moderated channel.')

export type ChannelModeratedByAppInstanceUserSummarySchema =
  typeof ChannelModeratedByAppInstanceUserSummarySchema.infer

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = type({
  'Channel?': type(ChannelModeratedByAppInstanceUserSummarySchema).and(
    type('unknown').describe('The moderated channel.'),
  ),
})

export type DescribeChannelModeratedByAppInstanceUserResponseSchema =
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
}).describe('The details of a channel moderator.')

export type ChannelModeratorSchema = typeof ChannelModeratorSchema.infer

export const DescribeChannelModeratorResponseSchema = type({
  'ChannelModerator?': type(ChannelModeratorSchema).and(
    type('unknown').describe('The details of the channel moderator.'),
  ),
})

export type DescribeChannelModeratorResponseSchema =
  typeof DescribeChannelModeratorResponseSchema.infer

export const DisassociatePhoneNumberFromUserResponseSchema = type({})

export type DisassociatePhoneNumberFromUserResponseSchema =
  typeof DisassociatePhoneNumberFromUserResponseSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorResponseSchema =
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = type({
  'PhoneNumberErrors?': type(PhoneNumberErrorListSchema).and(
    type('unknown').describe(
      'If the action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
    ),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema.infer

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = type({})

export type DisassociateSigninDelegateGroupsFromAccountResponseSchema =
  typeof DisassociateSigninDelegateGroupsFromAccountResponseSchema.infer

export const GetAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The Amazon Chime account details.'),
  ),
})

export type GetAccountResponseSchema = typeof GetAccountResponseSchema.infer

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
}).describe(
  'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
)

export type AccountSettingsSchema = typeof AccountSettingsSchema.infer

export const GetAccountSettingsResponseSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe('The Amazon Chime account settings.'),
  ),
})

export type GetAccountSettingsResponseSchema = typeof GetAccountSettingsResponseSchema.infer

export const RetentionDaysSchema = type('number.integer >= 1 & number.integer <= 5475')

export type RetentionDaysSchema = typeof RetentionDaysSchema.infer

export const ChannelRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The time in days to retain the messages in a channel.'),
  ),
}).describe('The details of the retention settings for a channel.')

export type ChannelRetentionSettingsSchema = typeof ChannelRetentionSettingsSchema.infer

export const AppInstanceRetentionSettingsSchema = type({
  'ChannelRetentionSettings?': type(ChannelRetentionSettingsSchema).and(
    type('unknown').describe('The length of time in days to retain the messages in a channel.'),
  ),
}).describe('The details of the data-retention settings for an <code>AppInstance</code>.')

export type AppInstanceRetentionSettingsSchema = typeof AppInstanceRetentionSettingsSchema.infer

export const GetAppInstanceRetentionSettingsResponseSchema = type({
  'AppInstanceRetentionSettings?': type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The retention settings for the <code>AppInstance</code>.'),
  ),
  'InitiateDeletionTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are retained, in Epoch Seconds.',
    ),
  ),
})

export type GetAppInstanceRetentionSettingsResponseSchema =
  typeof GetAppInstanceRetentionSettingsResponseSchema.infer

export const AppInstanceDataTypeSchema = type("'Channel' | 'ChannelMessage'")

export type AppInstanceDataTypeSchema = typeof AppInstanceDataTypeSchema.infer

export const AppInstanceStreamingConfigurationSchema = type({
  AppInstanceDataType: type(AppInstanceDataTypeSchema).and(
    type('unknown').describe('The type of data to be streamed.'),
  ),
  ResourceArn: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
}).describe('The details of the streaming configuration of an <code>AppInstance</code>.')

export type AppInstanceStreamingConfigurationSchema =
  typeof AppInstanceStreamingConfigurationSchema.infer

export const AppInstanceStreamingConfigurationListSchema = type(
  type(AppInstanceStreamingConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 2'))

export type AppInstanceStreamingConfigurationListSchema =
  typeof AppInstanceStreamingConfigurationListSchema.infer

export const GetAppInstanceStreamingConfigurationsResponseSchema = type({
  'AppInstanceStreamingConfigurations?': type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming settings.'),
  ),
})

export type GetAppInstanceStreamingConfigurationsResponseSchema =
  typeof GetAppInstanceStreamingConfigurationsResponseSchema.infer

export const GetAttendeeResponseSchema = type({
  'Attendee?': type(AttendeeSchema).and(
    type('unknown').describe('The Amazon Chime SDK attendee information.'),
  ),
})

export type GetAttendeeResponseSchema = typeof GetAttendeeResponseSchema.infer

export const GetBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The chat bot details.')),
})

export type GetBotResponseSchema = typeof GetBotResponseSchema.infer

export const MessageIdSchema = type('string')
  .and(/[-_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MessageIdSchema = typeof MessageIdSchema.infer

export const ContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ContentSchema = typeof ContentSchema.infer

export const ChannelMessageTypeSchema = type("'STANDARD' | 'CONTROL'")

export type ChannelMessageTypeSchema = typeof ChannelMessageTypeSchema.infer

export const NonNullableBooleanSchema = type('boolean')

export type NonNullableBooleanSchema = typeof NonNullableBooleanSchema.infer

export const ChannelMessagePersistenceTypeSchema = type("'PERSISTENT' | 'NON_PERSISTENT'")

export type ChannelMessagePersistenceTypeSchema = typeof ChannelMessagePersistenceTypeSchema.infer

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
}).describe('The details of a message in a channel.')

export type ChannelMessageSchema = typeof ChannelMessageSchema.infer

export const GetChannelMessageResponseSchema = type({
  'ChannelMessage?': type(ChannelMessageSchema).and(
    type('unknown').describe('The details of and content in the message.'),
  ),
})

export type GetChannelMessageResponseSchema = typeof GetChannelMessageResponseSchema.infer

export const EventsConfigurationSchema = type({
  'BotId?': type(StringSchema).and(type('unknown').describe('The bot ID.')),
  'OutboundEventsHTTPSEndpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe('HTTPS endpoint that allows a bot to receive outgoing events.'),
  ),
  'LambdaFunctionArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('Lambda function ARN that allows a bot to receive outgoing events.'),
  ),
}).describe(
  'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
)

export type EventsConfigurationSchema = typeof EventsConfigurationSchema.infer

export const GetEventsConfigurationResponseSchema = type({
  'EventsConfiguration?': type(EventsConfigurationSchema).and(
    type('unknown').describe('The events configuration details.'),
  ),
})

export type GetEventsConfigurationResponseSchema = typeof GetEventsConfigurationResponseSchema.infer

export const BusinessCallingSettingsSchema = type({
  'CdrBucket?': type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket designated for call detail record storage.'),
  ),
}).describe(
  "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
)

export type BusinessCallingSettingsSchema = typeof BusinessCallingSettingsSchema.infer

export const VoiceConnectorSettingsSchema = type({
  'CdrBucket?': type(StringSchema).and(
    type('unknown').describe('The Amazon S3 bucket designated for call detail record storage.'),
  ),
}).describe(
  'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
)

export type VoiceConnectorSettingsSchema = typeof VoiceConnectorSettingsSchema.infer

export const GetGlobalSettingsResponseSchema = type({
  'BusinessCalling?': type(BusinessCallingSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Business Calling settings.'),
  ),
  'VoiceConnector?': type(VoiceConnectorSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector settings.'),
  ),
})

export type GetGlobalSettingsResponseSchema = typeof GetGlobalSettingsResponseSchema.infer

export const GetMediaCapturePipelineResponseSchema = type({
  'MediaCapturePipeline?': type(MediaCapturePipelineSchema).and(
    type('unknown').describe('The media capture pipeline object.'),
  ),
})

export type GetMediaCapturePipelineResponseSchema =
  typeof GetMediaCapturePipelineResponseSchema.infer

export const GetMeetingResponseSchema = type({
  'Meeting?': type(MeetingSchema).and(
    type('unknown').describe('The Amazon Chime SDK meeting information.'),
  ),
})

export type GetMeetingResponseSchema = typeof GetMeetingResponseSchema.infer

export const UrlTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type UrlTypeSchema = typeof UrlTypeSchema.infer

export const MessagingSessionEndpointSchema = type({
  'Url?': type(UrlTypeSchema).and(
    type('unknown').describe('The endpoint to which you establish a websocket connection.'),
  ),
}).describe('The websocket endpoint used to connect to Amazon Chime SDK messaging.')

export type MessagingSessionEndpointSchema = typeof MessagingSessionEndpointSchema.infer

export const GetMessagingSessionEndpointResponseSchema = type({
  'Endpoint?': type(MessagingSessionEndpointSchema).and(
    type('unknown').describe('The endpoint returned in the response.'),
  ),
})

export type GetMessagingSessionEndpointResponseSchema =
  typeof GetMessagingSessionEndpointResponseSchema.infer

export const Alpha2CountryCodeSchema = type('string').and(/[A-Z]{2}/)

export type Alpha2CountryCodeSchema = typeof Alpha2CountryCodeSchema.infer

export const PhoneNumberTypeSchema = type("'Local' | 'TollFree'")

export type PhoneNumberTypeSchema = typeof PhoneNumberTypeSchema.infer

export const PhoneNumberStatusSchema = type(
  "'AcquireInProgress' | 'AcquireFailed' | 'Unassigned' | 'Assigned' | 'ReleaseInProgress' | 'DeleteInProgress' | 'ReleaseFailed' | 'DeleteFailed'",
)

export type PhoneNumberStatusSchema = typeof PhoneNumberStatusSchema.infer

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
}).describe(
  'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
)

export type PhoneNumberCapabilitiesSchema = typeof PhoneNumberCapabilitiesSchema.infer

export const PhoneNumberAssociationNameSchema = type(
  "'AccountId' | 'UserId' | 'VoiceConnectorId' | 'VoiceConnectorGroupId' | 'SipRuleId'",
)

export type PhoneNumberAssociationNameSchema = typeof PhoneNumberAssociationNameSchema.infer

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
}).describe(
  'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
)

export type PhoneNumberAssociationSchema = typeof PhoneNumberAssociationSchema.infer

export const PhoneNumberAssociationListSchema = type(PhoneNumberAssociationSchema).array()

export type PhoneNumberAssociationListSchema = typeof PhoneNumberAssociationListSchema.infer

export const CallingNameStatusSchema = type(
  "'Unassigned' | 'UpdateInProgress' | 'UpdateSucceeded' | 'UpdateFailed'",
)

export type CallingNameStatusSchema = typeof CallingNameStatusSchema.infer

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
}).describe(
  'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
)

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const GetPhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
})

export type GetPhoneNumberResponseSchema = typeof GetPhoneNumberResponseSchema.infer

export const GetPhoneNumberOrderResponseSchema = type({
  'PhoneNumberOrder?': type(PhoneNumberOrderSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
})

export type GetPhoneNumberOrderResponseSchema = typeof GetPhoneNumberOrderResponseSchema.infer

export const GetPhoneNumberSettingsResponseSchema = type({
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The default outbound calling name for the account.'),
  ),
  'CallingNameUpdatedTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The updated outbound calling name timestamp, in ISO 8601 format.'),
  ),
})

export type GetPhoneNumberSettingsResponseSchema = typeof GetPhoneNumberSettingsResponseSchema.infer

export const GetProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
})

export type GetProxySessionResponseSchema = typeof GetProxySessionResponseSchema.infer

export const RoomRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days for which to retain chat-room messages.'),
  ),
}).describe(
  'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
)

export type RoomRetentionSettingsSchema = typeof RoomRetentionSettingsSchema.infer

export const ConversationRetentionSettingsSchema = type({
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days for which to retain conversation messages.'),
  ),
}).describe(
  'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
)

export type ConversationRetentionSettingsSchema = typeof ConversationRetentionSettingsSchema.infer

export const RetentionSettingsSchema = type({
  'RoomRetentionSettings?': type(RoomRetentionSettingsSchema).and(
    type('unknown').describe('The chat room retention settings.'),
  ),
  'ConversationRetentionSettings?': type(ConversationRetentionSettingsSchema).and(
    type('unknown').describe('The chat conversation retention settings.'),
  ),
}).describe(
  'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
)

export type RetentionSettingsSchema = typeof RetentionSettingsSchema.infer

export const GetRetentionSettingsResponseSchema = type({
  'RetentionSettings?': type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
  'InitiateDeletionTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
    ),
  ),
})

export type GetRetentionSettingsResponseSchema = typeof GetRetentionSettingsResponseSchema.infer

export const GetRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
})

export type GetRoomResponseSchema = typeof GetRoomResponseSchema.infer

export const GetSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The SIP media application details.'),
  ),
})

export type GetSipMediaApplicationResponseSchema = typeof GetSipMediaApplicationResponseSchema.infer

export const SipMediaApplicationLoggingConfigurationSchema = type({
  'EnableSipMediaApplicationMessageLogs?': type(BooleanSchema).and(
    type('unknown').describe('Enables application message logs for the SIP media application.'),
  ),
}).describe('Logging configuration of the SIP media application.')

export type SipMediaApplicationLoggingConfigurationSchema =
  typeof SipMediaApplicationLoggingConfigurationSchema.infer

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The actual logging configuration.')),
})

export type GetSipMediaApplicationLoggingConfigurationResponseSchema =
  typeof GetSipMediaApplicationLoggingConfigurationResponseSchema.infer

export const GetSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(type('unknown').describe('The SIP rule details.')),
})

export type GetSipRuleResponseSchema = typeof GetSipRuleResponseSchema.infer

export const GetUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user details.')),
})

export type GetUserResponseSchema = typeof GetUserResponseSchema.infer

export const TelephonySettingsSchema = type({
  InboundCalling: type(BooleanSchema).and(
    type('unknown').describe('Allows or denies inbound calling.'),
  ),
  OutboundCalling: type(BooleanSchema).and(
    type('unknown').describe('Allows or denies outbound calling.'),
  ),
  SMS: type(BooleanSchema).and(type('unknown').describe('Allows or denies SMS messaging.')),
}).describe(
  'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
)

export type TelephonySettingsSchema = typeof TelephonySettingsSchema.infer

export const UserSettingsSchema = type({
  Telephony: type(TelephonySettingsSchema).and(
    type('unknown').describe('The telephony settings associated with the user.'),
  ),
}).describe(
  'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
)

export type UserSettingsSchema = typeof UserSettingsSchema.infer

export const GetUserSettingsResponseSchema = type({
  'UserSettings?': type(UserSettingsSchema).and(type('unknown').describe('The user settings.')),
})

export type GetUserSettingsResponseSchema = typeof GetUserSettingsResponseSchema.infer

export const GetVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector details.'),
  ),
})

export type GetVoiceConnectorResponseSchema = typeof GetVoiceConnectorResponseSchema.infer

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
}).describe(
  "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
)

export type DNISEmergencyCallingConfigurationSchema =
  typeof DNISEmergencyCallingConfigurationSchema.infer

export const DNISEmergencyCallingConfigurationListSchema = type(
  DNISEmergencyCallingConfigurationSchema,
).array()

export type DNISEmergencyCallingConfigurationListSchema =
  typeof DNISEmergencyCallingConfigurationListSchema.infer

export const EmergencyCallingConfigurationSchema = type({
  'DNIS?': type(DNISEmergencyCallingConfigurationListSchema).and(
    type('unknown').describe(
      'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
    ),
  ),
}).describe(
  'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
)

export type EmergencyCallingConfigurationSchema = typeof EmergencyCallingConfigurationSchema.infer

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = type({
  'EmergencyCallingConfiguration?': type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
})

export type GetVoiceConnectorEmergencyCallingConfigurationResponseSchema =
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseSchema.infer

export const GetVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector group details.'),
  ),
})

export type GetVoiceConnectorGroupResponseSchema = typeof GetVoiceConnectorGroupResponseSchema.infer

export const LoggingConfigurationSchema = type({
  'EnableSIPLogs?': type(BooleanSchema).and(
    type('unknown').describe('Boolean that enables SIP message logs to Amazon CloudWatch logs.'),
  ),
  'EnableMediaMetricLogs?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
    ),
  ),
}).describe(
  'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
)

export type LoggingConfigurationSchema = typeof LoggingConfigurationSchema.infer

export const GetVoiceConnectorLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The logging configuration details.'),
  ),
})

export type GetVoiceConnectorLoggingConfigurationResponseSchema =
  typeof GetVoiceConnectorLoggingConfigurationResponseSchema.infer

export const PortSchema = type('number.integer >= 0 & number.integer <= 65535')

export type PortSchema = typeof PortSchema.infer

export const OriginationRouteProtocolSchema = type("'TCP' | 'UDP'")

export type OriginationRouteProtocolSchema = typeof OriginationRouteProtocolSchema.infer

export const OriginationRoutePrioritySchema = type('number.integer >= 1 & number.integer <= 100')

export type OriginationRoutePrioritySchema = typeof OriginationRoutePrioritySchema.infer

export const OriginationRouteWeightSchema = type('number.integer >= 1 & number.integer <= 100')

export type OriginationRouteWeightSchema = typeof OriginationRouteWeightSchema.infer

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
}).describe(
  '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
)

export type OriginationRouteSchema = typeof OriginationRouteSchema.infer

export const OriginationRouteListSchema = type(OriginationRouteSchema).array()

export type OriginationRouteListSchema = typeof OriginationRouteListSchema.infer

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
}).describe(
  '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
)

export type OriginationSchema = typeof OriginationSchema.infer

export const GetVoiceConnectorOriginationResponseSchema = type({
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe('The origination setting details.'),
  ),
})

export type GetVoiceConnectorOriginationResponseSchema =
  typeof GetVoiceConnectorOriginationResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringListSchema = typeof StringListSchema.infer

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
}).describe('The proxy configuration for an Amazon Chime Voice Connector.')

export type ProxySchema = typeof ProxySchema.infer

export const GetVoiceConnectorProxyResponseSchema = type({
  'Proxy?': type(ProxySchema).and(type('unknown').describe('The proxy configuration details.')),
})

export type GetVoiceConnectorProxyResponseSchema = typeof GetVoiceConnectorProxyResponseSchema.infer

export const DataRetentionInHoursSchema = type('number.integer >= 0')

export type DataRetentionInHoursSchema = typeof DataRetentionInHoursSchema.infer

export const NotificationTargetSchema = type("'EventBridge' | 'SNS' | 'SQS'")

export type NotificationTargetSchema = typeof NotificationTargetSchema.infer

export const StreamingNotificationTargetSchema = type({
  NotificationTarget: type(NotificationTargetSchema).and(
    type('unknown').describe('The streaming notification target.'),
  ),
}).describe('The targeted recipient for a streaming configuration notification.')

export type StreamingNotificationTargetSchema = typeof StreamingNotificationTargetSchema.infer

export const StreamingNotificationTargetListSchema = type(
  type(StreamingNotificationTargetSchema).array(),
).and(type('1 <= unknown[] <= 3'))

export type StreamingNotificationTargetListSchema =
  typeof StreamingNotificationTargetListSchema.infer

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
}).describe(
  'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
)

export type StreamingConfigurationSchema = typeof StreamingConfigurationSchema.infer

export const GetVoiceConnectorStreamingConfigurationResponseSchema = type({
  'StreamingConfiguration?': type(StreamingConfigurationSchema).and(
    type('unknown').describe('The streaming configuration details.'),
  ),
})

export type GetVoiceConnectorStreamingConfigurationResponseSchema =
  typeof GetVoiceConnectorStreamingConfigurationResponseSchema.infer

export const CpsLimitSchema = type('number.integer >= 1')

export type CpsLimitSchema = typeof CpsLimitSchema.infer

export const CallingRegionSchema = type('string')

export type CallingRegionSchema = typeof CallingRegionSchema.infer

export const CallingRegionListSchema = type(CallingRegionSchema).array()

export type CallingRegionListSchema = typeof CallingRegionListSchema.infer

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
}).describe(
  'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
)

export type TerminationSchema = typeof TerminationSchema.infer

export const GetVoiceConnectorTerminationResponseSchema = type({
  'Termination?': type(TerminationSchema).and(
    type('unknown').describe('The termination setting details.'),
  ),
})

export type GetVoiceConnectorTerminationResponseSchema =
  typeof GetVoiceConnectorTerminationResponseSchema.infer

export const TerminationHealthSchema = type({
  'Timestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe('The timestamp, in ISO 8601 format.'),
  ),
  'Source?': type(StringSchema).and(type('unknown').describe('The source IP address.')),
}).describe(
  'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
)

export type TerminationHealthSchema = typeof TerminationHealthSchema.infer

export const GetVoiceConnectorTerminationHealthResponseSchema = type({
  'TerminationHealth?': type(TerminationHealthSchema).and(
    type('unknown').describe('The termination health details.'),
  ),
})

export type GetVoiceConnectorTerminationHealthResponseSchema =
  typeof GetVoiceConnectorTerminationHealthResponseSchema.infer

export const EmailStatusSchema = type("'NotSent' | 'Sent' | 'Failed'")

export type EmailStatusSchema = typeof EmailStatusSchema.infer

export const InviteSchema = type({
  'InviteId?': type(StringSchema).and(type('unknown').describe('The invite ID.')),
  'Status?': type(InviteStatusSchema).and(type('unknown').describe('The status of the invite.')),
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address to which the invite is sent.'),
  ),
  'EmailStatus?': type(EmailStatusSchema).and(
    type('unknown').describe('The status of the invite email.'),
  ),
}).describe(
  'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
)

export type InviteSchema = typeof InviteSchema.infer

export const InviteListSchema = type(InviteSchema).array()

export type InviteListSchema = typeof InviteListSchema.infer

export const InviteUsersResponseSchema = type({
  'Invites?': type(InviteListSchema).and(type('unknown').describe('The email invitation details.')),
})

export type InviteUsersResponseSchema = typeof InviteUsersResponseSchema.infer

export const AccountListSchema = type(AccountSchema).array()

export type AccountListSchema = typeof AccountListSchema.infer

export const ListAccountsResponseSchema = type({
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe('List of Amazon Chime accounts and account details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListAccountsResponseSchema = typeof ListAccountsResponseSchema.infer

export const AppInstanceAdminSummarySchema = type({
  'Admin?': type(IdentitySchema).and(
    type('unknown').describe('The details of the <code>AppInstanceAdmin</code>.'),
  ),
}).describe('Summary of the details of an <code>AppInstanceAdmin</code>.')

export type AppInstanceAdminSummarySchema = typeof AppInstanceAdminSummarySchema.infer

export const AppInstanceAdminListSchema = type(AppInstanceAdminSummarySchema).array()

export type AppInstanceAdminListSchema = typeof AppInstanceAdminListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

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
})

export type ListAppInstanceAdminsResponseSchema = typeof ListAppInstanceAdminsResponseSchema.infer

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
}).describe('Summary of the details of an <code>AppInstanceUser</code>.')

export type AppInstanceUserSummarySchema = typeof AppInstanceUserSummarySchema.infer

export const AppInstanceUserListSchema = type(AppInstanceUserSummarySchema).array()

export type AppInstanceUserListSchema = typeof AppInstanceUserListSchema.infer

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
})

export type ListAppInstanceUsersResponseSchema = typeof ListAppInstanceUsersResponseSchema.infer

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
}).describe('Summary of the data for an <code>AppInstance</code>.')

export type AppInstanceSummarySchema = typeof AppInstanceSummarySchema.infer

export const AppInstanceListSchema = type(AppInstanceSummarySchema).array()

export type AppInstanceListSchema = typeof AppInstanceListSchema.infer

export const ListAppInstancesResponseSchema = type({
  'AppInstances?': type(AppInstanceListSchema).and(
    type('unknown').describe('The information for each <code>AppInstance</code>.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token passed by previous API requests until the maximum number of <code>AppInstance</code>s is reached.',
    ),
  ),
})

export type ListAppInstancesResponseSchema = typeof ListAppInstancesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagListSchema = typeof TagListSchema.infer

export const ListAttendeeTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
})

export type ListAttendeeTagsResponseSchema = typeof ListAttendeeTagsResponseSchema.infer

export const ListAttendeesResponseSchema = type({
  'Attendees?': type(AttendeeListSchema).and(
    type('unknown').describe('The Amazon Chime SDK attendee information.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListAttendeesResponseSchema = typeof ListAttendeesResponseSchema.infer

export const BotListSchema = type(BotSchema).array()

export type BotListSchema = typeof BotListSchema.infer

export const ListBotsResponseSchema = type({
  'Bots?': type(BotListSchema).and(type('unknown').describe('List of bots and bot details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListBotsResponseSchema = typeof ListBotsResponseSchema.infer

export const ChannelBanSummarySchema = type({
  'Member?': type(IdentitySchema).and(
    type('unknown').describe('The member being banned from a channel.'),
  ),
}).describe('Summary of the details of a <code>ChannelBan</code>.')

export type ChannelBanSummarySchema = typeof ChannelBanSummarySchema.infer

export const ChannelBanSummaryListSchema = type(ChannelBanSummarySchema).array()

export type ChannelBanSummaryListSchema = typeof ChannelBanSummaryListSchema.infer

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
})

export type ListChannelBansResponseSchema = typeof ListChannelBansResponseSchema.infer

export const ChannelMembershipSummarySchema = type({
  'Member?': type(IdentitySchema).and(type('unknown').describe("A member's summary data.")),
}).describe('Summary of the details of a <code>ChannelMembership</code>.')

export type ChannelMembershipSummarySchema = typeof ChannelMembershipSummarySchema.infer

export const ChannelMembershipSummaryListSchema = type(ChannelMembershipSummarySchema).array()

export type ChannelMembershipSummaryListSchema = typeof ChannelMembershipSummaryListSchema.infer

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
})

export type ListChannelMembershipsResponseSchema = typeof ListChannelMembershipsResponseSchema.infer

export const ChannelMembershipForAppInstanceUserSummaryListSchema = type(
  ChannelMembershipForAppInstanceUserSummarySchema,
).array()

export type ChannelMembershipForAppInstanceUserSummaryListSchema =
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
})

export type ListChannelMembershipsForAppInstanceUserResponseSchema =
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
}).describe('Summary of the messages in a <code>Channel</code>.')

export type ChannelMessageSummarySchema = typeof ChannelMessageSummarySchema.infer

export const ChannelMessageSummaryListSchema = type(ChannelMessageSummarySchema).array()

export type ChannelMessageSummaryListSchema = typeof ChannelMessageSummaryListSchema.infer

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
})

export type ListChannelMessagesResponseSchema = typeof ListChannelMessagesResponseSchema.infer

export const ChannelModeratorSummarySchema = type({
  'Moderator?': type(IdentitySchema).and(type('unknown').describe('The data for a moderator.')),
}).describe('Summary of the details of a <code>ChannelModerator</code>.')

export type ChannelModeratorSummarySchema = typeof ChannelModeratorSummarySchema.infer

export const ChannelModeratorSummaryListSchema = type(ChannelModeratorSummarySchema).array()

export type ChannelModeratorSummaryListSchema = typeof ChannelModeratorSummaryListSchema.infer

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
})

export type ListChannelModeratorsResponseSchema = typeof ListChannelModeratorsResponseSchema.infer

export const ChannelSummaryListSchema = type(ChannelSummarySchema).array()

export type ChannelSummaryListSchema = typeof ChannelSummaryListSchema.infer

export const ListChannelsResponseSchema = type({
  'Channels?': type(ChannelSummaryListSchema).and(
    type('unknown').describe('The information about each channel.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned from previous API requests until the number of channels is reached.',
    ),
  ),
})

export type ListChannelsResponseSchema = typeof ListChannelsResponseSchema.infer

export const ChannelModeratedByAppInstanceUserSummaryListSchema = type(
  ChannelModeratedByAppInstanceUserSummarySchema,
).array()

export type ChannelModeratedByAppInstanceUserSummaryListSchema =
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
})

export type ListChannelsModeratedByAppInstanceUserResponseSchema =
  typeof ListChannelsModeratedByAppInstanceUserResponseSchema.infer

export const MediaCapturePipelineListSchema = type(MediaCapturePipelineSchema).array()

export type MediaCapturePipelineListSchema = typeof MediaCapturePipelineListSchema.infer

export const ListMediaCapturePipelinesResponseSchema = type({
  'MediaCapturePipelines?': type(MediaCapturePipelineListSchema).and(
    type('unknown').describe('The media capture pipeline objects in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token used to retrieve the next page of results. '),
  ),
})

export type ListMediaCapturePipelinesResponseSchema =
  typeof ListMediaCapturePipelinesResponseSchema.infer

export const ListMeetingTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
})

export type ListMeetingTagsResponseSchema = typeof ListMeetingTagsResponseSchema.infer

export const MeetingListSchema = type(MeetingSchema).array()

export type MeetingListSchema = typeof MeetingListSchema.infer

export const ListMeetingsResponseSchema = type({
  'Meetings?': type(MeetingListSchema).and(
    type('unknown').describe('The Amazon Chime SDK meeting information.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListMeetingsResponseSchema = typeof ListMeetingsResponseSchema.infer

export const PhoneNumberOrderListSchema = type(PhoneNumberOrderSchema).array()

export type PhoneNumberOrderListSchema = typeof PhoneNumberOrderListSchema.infer

export const ListPhoneNumberOrdersResponseSchema = type({
  'PhoneNumberOrders?': type(PhoneNumberOrderListSchema).and(
    type('unknown').describe('The phone number order details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListPhoneNumberOrdersResponseSchema = typeof ListPhoneNumberOrdersResponseSchema.infer

export const PhoneNumberListSchema = type(PhoneNumberSchema).array()

export type PhoneNumberListSchema = typeof PhoneNumberListSchema.infer

export const ListPhoneNumbersResponseSchema = type({
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListPhoneNumbersResponseSchema = typeof ListPhoneNumbersResponseSchema.infer

export const ProxySessionsSchema = type(ProxySessionSchema).array()

export type ProxySessionsSchema = typeof ProxySessionsSchema.infer

export const NextTokenStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type NextTokenStringSchema = typeof NextTokenStringSchema.infer

export const ListProxySessionsResponseSchema = type({
  'ProxySessions?': type(ProxySessionsSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListProxySessionsResponseSchema = typeof ListProxySessionsResponseSchema.infer

export const RoomMembershipListSchema = type(RoomMembershipSchema).array()

export type RoomMembershipListSchema = typeof RoomMembershipListSchema.infer

export const ListRoomMembershipsResponseSchema = type({
  'RoomMemberships?': type(RoomMembershipListSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListRoomMembershipsResponseSchema = typeof ListRoomMembershipsResponseSchema.infer

export const RoomListSchema = type(RoomSchema).array()

export type RoomListSchema = typeof RoomListSchema.infer

export const ListRoomsResponseSchema = type({
  'Rooms?': type(RoomListSchema).and(type('unknown').describe('The room details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListRoomsResponseSchema = typeof ListRoomsResponseSchema.infer

export const SipMediaApplicationListSchema = type(SipMediaApplicationSchema).array()

export type SipMediaApplicationListSchema = typeof SipMediaApplicationListSchema.infer

export const ListSipMediaApplicationsResponseSchema = type({
  'SipMediaApplications?': type(SipMediaApplicationListSchema).and(
    type('unknown').describe('List of SIP media applications and application details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListSipMediaApplicationsResponseSchema =
  typeof ListSipMediaApplicationsResponseSchema.infer

export const SipRuleListSchema = type(SipRuleSchema).array()

export type SipRuleListSchema = typeof SipRuleListSchema.infer

export const ListSipRulesResponseSchema = type({
  'SipRules?': type(SipRuleListSchema).and(
    type('unknown').describe('List of SIP rules and rule details.'),
  ),
  'NextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListSipRulesResponseSchema = typeof ListSipRulesResponseSchema.infer

export const PhoneNumberTypeListSchema = type(PhoneNumberTypeSchema).array()

export type PhoneNumberTypeListSchema = typeof PhoneNumberTypeListSchema.infer

export const PhoneNumberCountrySchema = type({
  'CountryCode?': type(Alpha2CountryCodeSchema).and(
    type('unknown').describe('The phone number country code. Format: ISO 3166-1 alpha-2.'),
  ),
  'SupportedPhoneNumberTypes?': type(PhoneNumberTypeListSchema).and(
    type('unknown').describe('The supported phone number types. '),
  ),
}).describe('The phone number country.')

export type PhoneNumberCountrySchema = typeof PhoneNumberCountrySchema.infer

export const PhoneNumberCountriesListSchema = type(PhoneNumberCountrySchema).array()

export type PhoneNumberCountriesListSchema = typeof PhoneNumberCountriesListSchema.infer

export const ListSupportedPhoneNumberCountriesResponseSchema = type({
  'PhoneNumberCountries?': type(PhoneNumberCountriesListSchema).and(
    type('unknown').describe('The supported phone number countries.'),
  ),
})

export type ListSupportedPhoneNumberCountriesResponseSchema =
  typeof ListSupportedPhoneNumberCountriesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag-key value pairs.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserListSchema = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UserListSchema).and(type('unknown').describe('List of users and user details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListUsersResponseSchema = typeof ListUsersResponseSchema.infer

export const VoiceConnectorGroupListSchema = type(VoiceConnectorGroupSchema).array()

export type VoiceConnectorGroupListSchema = typeof VoiceConnectorGroupListSchema.infer

export const ListVoiceConnectorGroupsResponseSchema = type({
  'VoiceConnectorGroups?': type(VoiceConnectorGroupListSchema).and(
    type('unknown').describe('The details of the Amazon Chime Voice Connector groups.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListVoiceConnectorGroupsResponseSchema =
  typeof ListVoiceConnectorGroupsResponseSchema.infer

export const SensitiveStringListSchema = type(SensitiveStringSchema).array()

export type SensitiveStringListSchema = typeof SensitiveStringListSchema.infer

export const ListVoiceConnectorTerminationCredentialsResponseSchema = type({
  'Usernames?': type(SensitiveStringListSchema).and(
    type('unknown').describe('A list of user names.'),
  ),
})

export type ListVoiceConnectorTerminationCredentialsResponseSchema =
  typeof ListVoiceConnectorTerminationCredentialsResponseSchema.infer

export const VoiceConnectorListSchema = type(VoiceConnectorSchema).array()

export type VoiceConnectorListSchema = typeof VoiceConnectorListSchema.infer

export const ListVoiceConnectorsResponseSchema = type({
  'VoiceConnectors?': type(VoiceConnectorListSchema).and(
    type('unknown').describe('The details of the Amazon Chime Voice Connectors.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListVoiceConnectorsResponseSchema = typeof ListVoiceConnectorsResponseSchema.infer

export const LogoutUserResponseSchema = type({})

export type LogoutUserResponseSchema = typeof LogoutUserResponseSchema.infer

export const PutAppInstanceRetentionSettingsResponseSchema = type({
  'AppInstanceRetentionSettings?': type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The time in days to retain data. Data type: number.'),
  ),
  'InitiateDeletionTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the API deletes data.'),
  ),
})

export type PutAppInstanceRetentionSettingsResponseSchema =
  typeof PutAppInstanceRetentionSettingsResponseSchema.infer

export const PutAppInstanceStreamingConfigurationsResponseSchema = type({
  'AppInstanceStreamingConfigurations?': type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming configurations of an <code>AppInstance</code>.'),
  ),
})

export type PutAppInstanceStreamingConfigurationsResponseSchema =
  typeof PutAppInstanceStreamingConfigurationsResponseSchema.infer

export const PutEventsConfigurationResponseSchema = type({
  'EventsConfiguration?': type(EventsConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that allows a bot to receive outgoing events. Can be an HTTPS endpoint or an AWS Lambda function ARN.',
    ),
  ),
})

export type PutEventsConfigurationResponseSchema = typeof PutEventsConfigurationResponseSchema.infer

export const PutRetentionSettingsResponseSchema = type({
  'RetentionSettings?': type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
  'InitiateDeletionTimestamp?': type(Iso8601TimestampSchema).and(
    type('unknown').describe(
      'The timestamp representing the time at which the specified items are permanently deleted, in ISO 8601 format.',
    ),
  ),
})

export type PutRetentionSettingsResponseSchema = typeof PutRetentionSettingsResponseSchema.infer

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The logging configuration of the SIP media application.')),
})

export type PutSipMediaApplicationLoggingConfigurationResponseSchema =
  typeof PutSipMediaApplicationLoggingConfigurationResponseSchema.infer

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = type({
  'EmergencyCallingConfiguration?': type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
})

export type PutVoiceConnectorEmergencyCallingConfigurationResponseSchema =
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseSchema.infer

export const PutVoiceConnectorLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The updated logging configuration details.'),
  ),
})

export type PutVoiceConnectorLoggingConfigurationResponseSchema =
  typeof PutVoiceConnectorLoggingConfigurationResponseSchema.infer

export const PutVoiceConnectorOriginationResponseSchema = type({
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe('The updated origination setting details.'),
  ),
})

export type PutVoiceConnectorOriginationResponseSchema =
  typeof PutVoiceConnectorOriginationResponseSchema.infer

export const PutVoiceConnectorProxyResponseSchema = type({
  'Proxy?': type(ProxySchema).and(type('unknown').describe('The proxy configuration details.')),
})

export type PutVoiceConnectorProxyResponseSchema = typeof PutVoiceConnectorProxyResponseSchema.infer

export const PutVoiceConnectorStreamingConfigurationResponseSchema = type({
  'StreamingConfiguration?': type(StreamingConfigurationSchema).and(
    type('unknown').describe('The updated streaming configuration details.'),
  ),
})

export type PutVoiceConnectorStreamingConfigurationResponseSchema =
  typeof PutVoiceConnectorStreamingConfigurationResponseSchema.infer

export const PutVoiceConnectorTerminationResponseSchema = type({
  'Termination?': type(TerminationSchema).and(
    type('unknown').describe('The updated termination setting details.'),
  ),
})

export type PutVoiceConnectorTerminationResponseSchema =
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
}).describe(
  'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
)

export type CredentialSchema = typeof CredentialSchema.infer

export const RedactChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(
    type('unknown').describe(
      'The ARN of the channel containing the messages that you want to redact.',
    ),
  ),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID of the message being redacted.'),
  ),
})

export type RedactChannelMessageResponseSchema = typeof RedactChannelMessageResponseSchema.infer

export const RedactConversationMessageResponseSchema = type({})

export type RedactConversationMessageResponseSchema =
  typeof RedactConversationMessageResponseSchema.infer

export const RedactRoomMessageResponseSchema = type({})

export type RedactRoomMessageResponseSchema = typeof RedactRoomMessageResponseSchema.infer

export const RegenerateSecurityTokenResponseSchema = type({
  'Bot?': type(BotSchema).and(
    type('unknown').describe(
      'A resource that allows Enterprise account administrators to configure an interface that receives events from Amazon Chime.',
    ),
  ),
})

export type RegenerateSecurityTokenResponseSchema =
  typeof RegenerateSecurityTokenResponseSchema.infer

export const ResetPersonalPINResponseSchema = type({
  'User?': type(UserSchema).and(
    type('unknown').describe('The user details and new personal meeting PIN.'),
  ),
})

export type ResetPersonalPINResponseSchema = typeof ResetPersonalPINResponseSchema.infer

export const RestorePhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number details.'),
  ),
})

export type RestorePhoneNumberResponseSchema = typeof RestorePhoneNumberResponseSchema.infer

export const E164PhoneNumberListSchema = type(E164PhoneNumberSchema).array()

export type E164PhoneNumberListSchema = typeof E164PhoneNumberListSchema.infer

export const SearchAvailablePhoneNumbersResponseSchema = type({
  'E164PhoneNumbers?': type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token used to retrieve the next page of search results.'),
  ),
})

export type SearchAvailablePhoneNumbersResponseSchema =
  typeof SearchAvailablePhoneNumbersResponseSchema.infer

export const SendChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID string assigned to each message.'),
  ),
})

export type SendChannelMessageResponseSchema = typeof SendChannelMessageResponseSchema.infer

export const StartMeetingTranscriptionResponseSchema = type({})

export type StartMeetingTranscriptionResponseSchema =
  typeof StartMeetingTranscriptionResponseSchema.infer

export const TranscribeLanguageCodeSchema = type(
  "'en-US' | 'en-GB' | 'es-US' | 'fr-CA' | 'fr-FR' | 'en-AU' | 'it-IT' | 'de-DE' | 'pt-BR' | 'ja-JP' | 'ko-KR' | 'zh-CN' | 'th-TH' | 'hi-IN'",
)

export type TranscribeLanguageCodeSchema = typeof TranscribeLanguageCodeSchema.infer

export const TranscribeVocabularyFilterMethodSchema = type("'remove' | 'mask' | 'tag'")

export type TranscribeVocabularyFilterMethodSchema =
  typeof TranscribeVocabularyFilterMethodSchema.infer

export const TranscribeRegionSchema = type(
  "'us-east-2' | 'us-east-1' | 'us-west-2' | 'ap-northeast-2' | 'ap-southeast-2' | 'ap-northeast-1' | 'ca-central-1' | 'eu-central-1' | 'eu-west-1' | 'eu-west-2' | 'sa-east-1' | 'auto'",
)

export type TranscribeRegionSchema = typeof TranscribeRegionSchema.infer

export const TranscribePartialResultsStabilitySchema = type("'low' | 'medium' | 'high'")

export type TranscribePartialResultsStabilitySchema =
  typeof TranscribePartialResultsStabilitySchema.infer

export const TranscribeContentIdentificationTypeSchema = type("'PII'")

export type TranscribeContentIdentificationTypeSchema =
  typeof TranscribeContentIdentificationTypeSchema.infer

export const TranscribeContentRedactionTypeSchema = type("'PII'")

export type TranscribeContentRedactionTypeSchema = typeof TranscribeContentRedactionTypeSchema.infer

export const TranscribePiiEntityTypesSchema = type('string')
  .and(/^[A-Z_, ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type TranscribePiiEntityTypesSchema = typeof TranscribePiiEntityTypesSchema.infer

export const TranscribeLanguageModelNameSchema = type('string')
  .and(/^[0-9a-zA-Z._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type TranscribeLanguageModelNameSchema = typeof TranscribeLanguageModelNameSchema.infer

export const TranscribeLanguageOptionsSchema = type('string')
  .and(/^[a-zA-Z-,]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type TranscribeLanguageOptionsSchema = typeof TranscribeLanguageOptionsSchema.infer

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = type('string')
  .and(/^[a-zA-Z0-9,-._]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type TranscribeVocabularyNamesOrFilterNamesStringSchema =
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
}).describe(
  '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
)

export type EngineTranscribeSettingsSchema = typeof EngineTranscribeSettingsSchema.infer

export const TranscribeMedicalLanguageCodeSchema = type("'en-US'")

export type TranscribeMedicalLanguageCodeSchema = typeof TranscribeMedicalLanguageCodeSchema.infer

export const TranscribeMedicalSpecialtySchema = type(
  "'PRIMARYCARE' | 'CARDIOLOGY' | 'NEUROLOGY' | 'ONCOLOGY' | 'RADIOLOGY' | 'UROLOGY'",
)

export type TranscribeMedicalSpecialtySchema = typeof TranscribeMedicalSpecialtySchema.infer

export const TranscribeMedicalTypeSchema = type("'CONVERSATION' | 'DICTATION'")

export type TranscribeMedicalTypeSchema = typeof TranscribeMedicalTypeSchema.infer

export const TranscribeMedicalRegionSchema = type(
  "'us-east-1' | 'us-east-2' | 'us-west-2' | 'ap-southeast-2' | 'ca-central-1' | 'eu-west-1' | 'auto'",
)

export type TranscribeMedicalRegionSchema = typeof TranscribeMedicalRegionSchema.infer

export const TranscribeMedicalContentIdentificationTypeSchema = type("'PHI'")

export type TranscribeMedicalContentIdentificationTypeSchema =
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
}).describe('Settings specific to the Amazon Transcribe Medical engine.')

export type EngineTranscribeMedicalSettingsSchema =
  typeof EngineTranscribeMedicalSettingsSchema.infer

export const StopMeetingTranscriptionResponseSchema = type({})

export type StopMeetingTranscriptionResponseSchema =
  typeof StopMeetingTranscriptionResponseSchema.infer

export const UpdateAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('The updated Amazon Chime account details.'),
  ),
})

export type UpdateAccountResponseSchema = typeof UpdateAccountResponseSchema.infer

export const UpdateAccountSettingsResponseSchema = type({})

export type UpdateAccountSettingsResponseSchema = typeof UpdateAccountSettingsResponseSchema.infer

export const UpdateAppInstanceResponseSchema = type({
  'AppInstanceArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstance</code>. '),
  ),
})

export type UpdateAppInstanceResponseSchema = typeof UpdateAppInstanceResponseSchema.infer

export const UpdateAppInstanceUserResponseSchema = type({
  'AppInstanceUserArn?': type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the <code>AppInstanceUser</code>.'),
  ),
})

export type UpdateAppInstanceUserResponseSchema = typeof UpdateAppInstanceUserResponseSchema.infer

export const UpdateBotResponseSchema = type({
  'Bot?': type(BotSchema).and(type('unknown').describe('The updated bot details.')),
})

export type UpdateBotResponseSchema = typeof UpdateBotResponseSchema.infer

export const UpdateChannelResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
})

export type UpdateChannelResponseSchema = typeof UpdateChannelResponseSchema.infer

export const UpdateChannelMessageResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID string of the message being updated.'),
  ),
})

export type UpdateChannelMessageResponseSchema = typeof UpdateChannelMessageResponseSchema.infer

export const UpdateChannelReadMarkerResponseSchema = type({
  'ChannelArn?': type(ChimeArnSchema).and(type('unknown').describe('The ARN of the channel.')),
})

export type UpdateChannelReadMarkerResponseSchema =
  typeof UpdateChannelReadMarkerResponseSchema.infer

export const UpdatePhoneNumberResponseSchema = type({
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The updated phone number details.'),
  ),
})

export type UpdatePhoneNumberResponseSchema = typeof UpdatePhoneNumberResponseSchema.infer

export const UpdateProxySessionResponseSchema = type({
  'ProxySession?': type(ProxySessionSchema).and(
    type('unknown').describe('The proxy session details.'),
  ),
})

export type UpdateProxySessionResponseSchema = typeof UpdateProxySessionResponseSchema.infer

export const UpdateRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The room details.')),
})

export type UpdateRoomResponseSchema = typeof UpdateRoomResponseSchema.infer

export const UpdateRoomMembershipResponseSchema = type({
  'RoomMembership?': type(RoomMembershipSchema).and(
    type('unknown').describe('The room membership details.'),
  ),
})

export type UpdateRoomMembershipResponseSchema = typeof UpdateRoomMembershipResponseSchema.infer

export const UpdateSipMediaApplicationResponseSchema = type({
  'SipMediaApplication?': type(SipMediaApplicationSchema).and(
    type('unknown').describe('The updated SIP media application details.'),
  ),
})

export type UpdateSipMediaApplicationResponseSchema =
  typeof UpdateSipMediaApplicationResponseSchema.infer

export const UpdateSipMediaApplicationCallResponseSchema = type({
  'SipMediaApplicationCall?': type(SipMediaApplicationCallSchema).and(
    type('unknown').describe('A <code>Call</code> instance for a SIP media application.'),
  ),
})

export type UpdateSipMediaApplicationCallResponseSchema =
  typeof UpdateSipMediaApplicationCallResponseSchema.infer

export const UpdateSipRuleResponseSchema = type({
  'SipRule?': type(SipRuleSchema).and(type('unknown').describe('Updated SIP rule details.')),
})

export type UpdateSipRuleResponseSchema = typeof UpdateSipRuleResponseSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The updated user details.')),
})

export type UpdateUserResponseSchema = typeof UpdateUserResponseSchema.infer

export const UpdateVoiceConnectorResponseSchema = type({
  'VoiceConnector?': type(VoiceConnectorSchema).and(
    type('unknown').describe('The updated Amazon Chime Voice Connector details.'),
  ),
})

export type UpdateVoiceConnectorResponseSchema = typeof UpdateVoiceConnectorResponseSchema.infer

export const UpdateVoiceConnectorGroupResponseSchema = type({
  'VoiceConnectorGroup?': type(VoiceConnectorGroupSchema).and(
    type('unknown').describe('The updated Amazon Chime Voice Connector group details.'),
  ),
})

export type UpdateVoiceConnectorGroupResponseSchema =
  typeof UpdateVoiceConnectorGroupResponseSchema.infer

export const ValidationResultSchema = type('number.integer >= 0 & number.integer <= 2')

export type ValidationResultSchema = typeof ValidationResultSchema.infer

export const SensitiveNonEmptyStringSchema = type('string').and(/.*\S.*/)

export type SensitiveNonEmptyStringSchema = typeof SensitiveNonEmptyStringSchema.infer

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
}).describe('A validated address.')

export type AddressSchema = typeof AddressSchema.infer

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
}).describe('A suggested address.')

export type CandidateAddressSchema = typeof CandidateAddressSchema.infer

export const CandidateAddressListSchema = type(CandidateAddressSchema).array()

export type CandidateAddressListSchema = typeof CandidateAddressListSchema.infer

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
})

export type ValidateE911AddressResponseSchema = typeof ValidateE911AddressResponseSchema.infer

export const AccountNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AccountNameSchema = typeof AccountNameSchema.infer

export const AssociatePhoneNumberWithUserRequestSchema = type({
  E164PhoneNumber: type(E164PhoneNumberSchema).and(
    type('unknown').describe('The phone number, in E.164 format.'),
  ),
})

export type AssociatePhoneNumberWithUserRequestSchema =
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
})

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema =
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
})

export type AssociatePhoneNumbersWithVoiceConnectorRequestSchema =
  typeof AssociatePhoneNumbersWithVoiceConnectorRequestSchema.infer

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = type({
  SigninDelegateGroups: type(SigninDelegateGroupListSchema).and(
    type('unknown').describe('The sign-in delegate groups.'),
  ),
})

export type AssociateSigninDelegateGroupsWithAccountRequestSchema =
  typeof AssociateSigninDelegateGroupsWithAccountRequestSchema.infer

export const AttendeeTagKeyListSchema = type(type(TagKeySchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type AttendeeTagKeyListSchema = typeof AttendeeTagKeyListSchema.infer

export const CreateAttendeeRequestItemListSchema = type(CreateAttendeeRequestItemSchema).array()

export type CreateAttendeeRequestItemListSchema = typeof CreateAttendeeRequestItemListSchema.infer

export const BatchCreateAttendeeRequestSchema = type({
  Attendees: type(CreateAttendeeRequestItemListSchema).and(
    type('unknown').describe('The request containing the attendees to create.'),
  ),
})

export type BatchCreateAttendeeRequestSchema = typeof BatchCreateAttendeeRequestSchema.infer

export const MemberArnsSchema = type(type(ChimeArnSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type MemberArnsSchema = typeof MemberArnsSchema.infer

export const BatchCreateChannelMembershipRequestSchema = type({
  'Type?': type(ChannelMembershipTypeSchema).and(
    type('unknown').describe(
      'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
    ),
  ),
  MemberArns: type(MemberArnsSchema).and(
    type('unknown').describe('The ARNs of the members you want to add to the channel.'),
  ),
})

export type BatchCreateChannelMembershipRequestSchema =
  typeof BatchCreateChannelMembershipRequestSchema.infer

export const MembershipItemListSchema = type(type(MembershipItemSchema).array()).and(
  type('unknown[] <= 50'),
)

export type MembershipItemListSchema = typeof MembershipItemListSchema.infer

export const BatchCreateRoomMembershipRequestSchema = type({
  MembershipItemList: type(MembershipItemListSchema).and(
    type('unknown').describe('The list of membership items.'),
  ),
})

export type BatchCreateRoomMembershipRequestSchema =
  typeof BatchCreateRoomMembershipRequestSchema.infer

export const NonEmptyStringListSchema = type(type(StringSchema).array()).and(type('unknown[] >= 1'))

export type NonEmptyStringListSchema = typeof NonEmptyStringListSchema.infer

export const BatchDeletePhoneNumberRequestSchema = type({
  PhoneNumberIds: type(NonEmptyStringListSchema).and(
    type('unknown').describe('List of phone number IDs.'),
  ),
})

export type BatchDeletePhoneNumberRequestSchema = typeof BatchDeletePhoneNumberRequestSchema.infer

export const UserIdListSchema = type(type(NonEmptyStringSchema).array()).and(
  type('unknown[] <= 50'),
)

export type UserIdListSchema = typeof UserIdListSchema.infer

export const BatchSuspendUserRequestSchema = type({
  UserIdList: type(UserIdListSchema).and(
    type('unknown').describe('The request containing the user IDs to suspend.'),
  ),
})

export type BatchSuspendUserRequestSchema = typeof BatchSuspendUserRequestSchema.infer

export const BatchUnsuspendUserRequestSchema = type({
  UserIdList: type(UserIdListSchema).and(
    type('unknown').describe('The request containing the user IDs to unsuspend.'),
  ),
})

export type BatchUnsuspendUserRequestSchema = typeof BatchUnsuspendUserRequestSchema.infer

export const UpdatePhoneNumberRequestItemListSchema = type(
  UpdatePhoneNumberRequestItemSchema,
).array()

export type UpdatePhoneNumberRequestItemListSchema =
  typeof UpdatePhoneNumberRequestItemListSchema.infer

export const BatchUpdatePhoneNumberRequestSchema = type({
  UpdatePhoneNumberRequestItems: type(UpdatePhoneNumberRequestItemListSchema).and(
    type('unknown').describe(
      'The request containing the phone number IDs and product types or calling names to update.',
    ),
  ),
})

export type BatchUpdatePhoneNumberRequestSchema = typeof BatchUpdatePhoneNumberRequestSchema.infer

export const UpdateUserRequestItemListSchema = type(type(UpdateUserRequestItemSchema).array()).and(
  type('unknown[] <= 20'),
)

export type UpdateUserRequestItemListSchema = typeof UpdateUserRequestItemListSchema.infer

export const BatchUpdateUserRequestSchema = type({
  UpdateUserRequestItems: type(UpdateUserRequestItemListSchema).and(
    type('unknown').describe('The request containing the user IDs and details to update.'),
  ),
})

export type BatchUpdateUserRequestSchema = typeof BatchUpdateUserRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[-_a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestTokenSchema = typeof ClientRequestTokenSchema.infer

export const CountryListSchema = type(type(CountrySchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type CountryListSchema = typeof CountryListSchema.infer

export const CreateAccountRequestSchema = type({
  Name: type(AccountNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime account.'),
  ),
})

export type CreateAccountRequestSchema = typeof CreateAccountRequestSchema.infer

export const CreateAppInstanceAdminRequestSchema = type({
  AppInstanceAdminArn: type(ChimeArnSchema).and(
    type('unknown').describe(
      'The ARN of the administrator of the current <code>AppInstance</code>.',
    ),
  ),
})

export type CreateAppInstanceAdminRequestSchema = typeof CreateAppInstanceAdminRequestSchema.infer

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
})

export type CreateAppInstanceRequestSchema = typeof CreateAppInstanceRequestSchema.infer

export const UserIdSchema = type('string')
  .and(/[A-Za-z0-9]([A-Za-z0-9\:\-\_\.\@]{0,62}[A-Za-z0-9])?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserIdSchema = typeof UserIdSchema.infer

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
})

export type CreateAppInstanceUserRequestSchema = typeof CreateAppInstanceUserRequestSchema.infer

export const CreateAttendeeRequestSchema = type({
  ExternalUserId: type(ExternalUserIdTypeSchema).and(
    type('unknown').describe(
      'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    ),
  ),
  'Tags?': type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type CreateAttendeeRequestSchema = typeof CreateAttendeeRequestSchema.infer

export const CreateBotRequestSchema = type({
  DisplayName: type(SensitiveStringSchema).and(type('unknown').describe('The bot display name.')),
  'Domain?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The domain of the Amazon Chime Enterprise account.'),
  ),
})

export type CreateBotRequestSchema = typeof CreateBotRequestSchema.infer

export const CreateChannelBanRequestSchema = type({
  MemberArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the member being banned.'),
  ),
})

export type CreateChannelBanRequestSchema = typeof CreateChannelBanRequestSchema.infer

export const CreateChannelMembershipRequestSchema = type({
  MemberArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the member you want to add to the channel.'),
  ),
  Type: type(ChannelMembershipTypeSchema).and(
    type('unknown').describe(
      'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
    ),
  ),
})

export type CreateChannelMembershipRequestSchema = typeof CreateChannelMembershipRequestSchema.infer

export const CreateChannelModeratorRequestSchema = type({
  ChannelModeratorArn: type(ChimeArnSchema).and(
    type('unknown').describe('The ARN of the moderator.'),
  ),
})

export type CreateChannelModeratorRequestSchema = typeof CreateChannelModeratorRequestSchema.infer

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
})

export type CreateChannelRequestSchema = typeof CreateChannelRequestSchema.infer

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
})

export type CreateMediaCapturePipelineRequestSchema =
  typeof CreateMediaCapturePipelineRequestSchema.infer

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
})

export type CreateMeetingDialOutRequestSchema = typeof CreateMeetingDialOutRequestSchema.infer

export const MeetingTagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type MeetingTagListSchema = typeof MeetingTagListSchema.infer

export const MeetingNotificationConfigurationSchema = type({
  'SnsTopicArn?': type(ArnSchema).and(type('unknown').describe('The SNS topic ARN.')),
  'SqsQueueArn?': type(ArnSchema).and(type('unknown').describe('The SQS queue ARN.')),
}).describe(
  ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
)

export type MeetingNotificationConfigurationSchema =
  typeof MeetingNotificationConfigurationSchema.infer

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
})

export type CreateMeetingRequestSchema = typeof CreateMeetingRequestSchema.infer

export const CreateMeetingWithAttendeesRequestItemListSchema = type(
  type(CreateAttendeeRequestItemSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type CreateMeetingWithAttendeesRequestItemListSchema =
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
})

export type CreateMeetingWithAttendeesRequestSchema =
  typeof CreateMeetingWithAttendeesRequestSchema.infer

export const CreatePhoneNumberOrderRequestSchema = type({
  ProductType: type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The phone number product type.'),
  ),
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
})

export type CreatePhoneNumberOrderRequestSchema = typeof CreatePhoneNumberOrderRequestSchema.infer

export const ParticipantPhoneNumberListSchema = type(type(E164PhoneNumberSchema).array()).and(
  type('unknown[] == 2'),
)

export type ParticipantPhoneNumberListSchema = typeof ParticipantPhoneNumberListSchema.infer

export const ProxySessionNameStringSchema = type('string').and(/^$|^[a-zA-Z0-9 ]{0,30}$/)

export type ProxySessionNameStringSchema = typeof ProxySessionNameStringSchema.infer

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
})

export type CreateProxySessionRequestSchema = typeof CreateProxySessionRequestSchema.infer

export const CreateRoomMembershipRequestSchema = type({
  MemberId: type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Chime member ID (user ID or bot ID).'),
  ),
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The role of the member.')),
})

export type CreateRoomMembershipRequestSchema = typeof CreateRoomMembershipRequestSchema.infer

export const CreateRoomRequestSchema = type({
  Name: type(SensitiveStringSchema).and(type('unknown').describe('The room name.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The idempotency token for the request.'),
  ),
})

export type CreateRoomRequestSchema = typeof CreateRoomRequestSchema.infer

export const SipHeadersMapSchema = type({ '[string]': SensitiveStringSchema })

export type SipHeadersMapSchema = typeof SipHeadersMapSchema.infer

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
})

export type CreateSipMediaApplicationCallRequestSchema =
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
})

export type CreateSipMediaApplicationRequestSchema =
  typeof CreateSipMediaApplicationRequestSchema.infer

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
})

export type CreateSipRuleRequestSchema = typeof CreateSipRuleRequestSchema.infer

export const CreateUserRequestSchema = type({
  'Username?': type(StringSchema).and(type('unknown').describe('The user name.')),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe("The user's email address.")),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
})

export type CreateUserRequestSchema = typeof CreateUserRequestSchema.infer

export const CreateVoiceConnectorGroupRequestSchema = type({
  Name: type(VoiceConnectorGroupNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector group.'),
  ),
  'VoiceConnectorItems?': type(VoiceConnectorItemListSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connectors to route inbound calls to.'),
  ),
})

export type CreateVoiceConnectorGroupRequestSchema =
  typeof CreateVoiceConnectorGroupRequestSchema.infer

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
})

export type CreateVoiceConnectorRequestSchema = typeof CreateVoiceConnectorRequestSchema.infer

export const CredentialListSchema = type(CredentialSchema).array()

export type CredentialListSchema = typeof CredentialListSchema.infer

export const DeleteAccountRequestSchema = type({})

export type DeleteAccountRequestSchema = typeof DeleteAccountRequestSchema.infer

export const DeleteAppInstanceAdminRequestSchema = type({})

export type DeleteAppInstanceAdminRequestSchema = typeof DeleteAppInstanceAdminRequestSchema.infer

export const DeleteAppInstanceRequestSchema = type({})

export type DeleteAppInstanceRequestSchema = typeof DeleteAppInstanceRequestSchema.infer

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = type({})

export type DeleteAppInstanceStreamingConfigurationsRequestSchema =
  typeof DeleteAppInstanceStreamingConfigurationsRequestSchema.infer

export const DeleteAppInstanceUserRequestSchema = type({})

export type DeleteAppInstanceUserRequestSchema = typeof DeleteAppInstanceUserRequestSchema.infer

export const DeleteAttendeeRequestSchema = type({})

export type DeleteAttendeeRequestSchema = typeof DeleteAttendeeRequestSchema.infer

export const DeleteChannelBanRequestSchema = type({})

export type DeleteChannelBanRequestSchema = typeof DeleteChannelBanRequestSchema.infer

export const DeleteChannelMembershipRequestSchema = type({})

export type DeleteChannelMembershipRequestSchema = typeof DeleteChannelMembershipRequestSchema.infer

export const DeleteChannelMessageRequestSchema = type({})

export type DeleteChannelMessageRequestSchema = typeof DeleteChannelMessageRequestSchema.infer

export const DeleteChannelModeratorRequestSchema = type({})

export type DeleteChannelModeratorRequestSchema = typeof DeleteChannelModeratorRequestSchema.infer

export const DeleteChannelRequestSchema = type({})

export type DeleteChannelRequestSchema = typeof DeleteChannelRequestSchema.infer

export const DeleteEventsConfigurationRequestSchema = type({})

export type DeleteEventsConfigurationRequestSchema =
  typeof DeleteEventsConfigurationRequestSchema.infer

export const DeleteMediaCapturePipelineRequestSchema = type({})

export type DeleteMediaCapturePipelineRequestSchema =
  typeof DeleteMediaCapturePipelineRequestSchema.infer

export const DeleteMeetingRequestSchema = type({})

export type DeleteMeetingRequestSchema = typeof DeleteMeetingRequestSchema.infer

export const DeletePhoneNumberRequestSchema = type({})

export type DeletePhoneNumberRequestSchema = typeof DeletePhoneNumberRequestSchema.infer

export const DeleteProxySessionRequestSchema = type({})

export type DeleteProxySessionRequestSchema = typeof DeleteProxySessionRequestSchema.infer

export const DeleteRoomMembershipRequestSchema = type({})

export type DeleteRoomMembershipRequestSchema = typeof DeleteRoomMembershipRequestSchema.infer

export const DeleteRoomRequestSchema = type({})

export type DeleteRoomRequestSchema = typeof DeleteRoomRequestSchema.infer

export const DeleteSipMediaApplicationRequestSchema = type({})

export type DeleteSipMediaApplicationRequestSchema =
  typeof DeleteSipMediaApplicationRequestSchema.infer

export const DeleteSipRuleRequestSchema = type({})

export type DeleteSipRuleRequestSchema = typeof DeleteSipRuleRequestSchema.infer

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({})

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema =
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const DeleteVoiceConnectorGroupRequestSchema = type({})

export type DeleteVoiceConnectorGroupRequestSchema =
  typeof DeleteVoiceConnectorGroupRequestSchema.infer

export const DeleteVoiceConnectorOriginationRequestSchema = type({})

export type DeleteVoiceConnectorOriginationRequestSchema =
  typeof DeleteVoiceConnectorOriginationRequestSchema.infer

export const DeleteVoiceConnectorProxyRequestSchema = type({})

export type DeleteVoiceConnectorProxyRequestSchema =
  typeof DeleteVoiceConnectorProxyRequestSchema.infer

export const DeleteVoiceConnectorRequestSchema = type({})

export type DeleteVoiceConnectorRequestSchema = typeof DeleteVoiceConnectorRequestSchema.infer

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = type({})

export type DeleteVoiceConnectorStreamingConfigurationRequestSchema =
  typeof DeleteVoiceConnectorStreamingConfigurationRequestSchema.infer

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = type({
  Usernames: type(SensitiveStringListSchema).and(
    type('unknown').describe(
      'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
    ),
  ),
})

export type DeleteVoiceConnectorTerminationCredentialsRequestSchema =
  typeof DeleteVoiceConnectorTerminationCredentialsRequestSchema.infer

export const DeleteVoiceConnectorTerminationRequestSchema = type({})

export type DeleteVoiceConnectorTerminationRequestSchema =
  typeof DeleteVoiceConnectorTerminationRequestSchema.infer

export const DescribeAppInstanceAdminRequestSchema = type({})

export type DescribeAppInstanceAdminRequestSchema =
  typeof DescribeAppInstanceAdminRequestSchema.infer

export const DescribeAppInstanceRequestSchema = type({})

export type DescribeAppInstanceRequestSchema = typeof DescribeAppInstanceRequestSchema.infer

export const DescribeAppInstanceUserRequestSchema = type({})

export type DescribeAppInstanceUserRequestSchema = typeof DescribeAppInstanceUserRequestSchema.infer

export const DescribeChannelBanRequestSchema = type({})

export type DescribeChannelBanRequestSchema = typeof DescribeChannelBanRequestSchema.infer

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = type({})

export type DescribeChannelMembershipForAppInstanceUserRequestSchema =
  typeof DescribeChannelMembershipForAppInstanceUserRequestSchema.infer

export const DescribeChannelMembershipRequestSchema = type({})

export type DescribeChannelMembershipRequestSchema =
  typeof DescribeChannelMembershipRequestSchema.infer

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = type({})

export type DescribeChannelModeratedByAppInstanceUserRequestSchema =
  typeof DescribeChannelModeratedByAppInstanceUserRequestSchema.infer

export const DescribeChannelModeratorRequestSchema = type({})

export type DescribeChannelModeratorRequestSchema =
  typeof DescribeChannelModeratorRequestSchema.infer

export const DescribeChannelRequestSchema = type({})

export type DescribeChannelRequestSchema = typeof DescribeChannelRequestSchema.infer

export const DisassociatePhoneNumberFromUserRequestSchema = type({})

export type DisassociatePhoneNumberFromUserRequestSchema =
  typeof DisassociatePhoneNumberFromUserRequestSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema.infer

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = type({
  E164PhoneNumbers: type(E164PhoneNumberListSchema).and(
    type('unknown').describe('List of phone numbers, in E.164 format.'),
  ),
})

export type DisassociatePhoneNumbersFromVoiceConnectorRequestSchema =
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequestSchema.infer

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = type({
  GroupNames: type(NonEmptyStringListSchema).and(
    type('unknown').describe('The sign-in delegate group names.'),
  ),
})

export type DisassociateSigninDelegateGroupsFromAccountRequestSchema =
  typeof DisassociateSigninDelegateGroupsFromAccountRequestSchema.infer

export const GetAccountRequestSchema = type({})

export type GetAccountRequestSchema = typeof GetAccountRequestSchema.infer

export const GetAccountSettingsRequestSchema = type({})

export type GetAccountSettingsRequestSchema = typeof GetAccountSettingsRequestSchema.infer

export const GetAppInstanceRetentionSettingsRequestSchema = type({})

export type GetAppInstanceRetentionSettingsRequestSchema =
  typeof GetAppInstanceRetentionSettingsRequestSchema.infer

export const GetAppInstanceStreamingConfigurationsRequestSchema = type({})

export type GetAppInstanceStreamingConfigurationsRequestSchema =
  typeof GetAppInstanceStreamingConfigurationsRequestSchema.infer

export const GetAttendeeRequestSchema = type({})

export type GetAttendeeRequestSchema = typeof GetAttendeeRequestSchema.infer

export const GetBotRequestSchema = type({})

export type GetBotRequestSchema = typeof GetBotRequestSchema.infer

export const GetChannelMessageRequestSchema = type({})

export type GetChannelMessageRequestSchema = typeof GetChannelMessageRequestSchema.infer

export const GetEventsConfigurationRequestSchema = type({})

export type GetEventsConfigurationRequestSchema = typeof GetEventsConfigurationRequestSchema.infer

export const GetMediaCapturePipelineRequestSchema = type({})

export type GetMediaCapturePipelineRequestSchema = typeof GetMediaCapturePipelineRequestSchema.infer

export const GetMeetingRequestSchema = type({})

export type GetMeetingRequestSchema = typeof GetMeetingRequestSchema.infer

export const GetMessagingSessionEndpointRequestSchema = type({})

export type GetMessagingSessionEndpointRequestSchema =
  typeof GetMessagingSessionEndpointRequestSchema.infer

export const GetPhoneNumberOrderRequestSchema = type({})

export type GetPhoneNumberOrderRequestSchema = typeof GetPhoneNumberOrderRequestSchema.infer

export const GetPhoneNumberRequestSchema = type({})

export type GetPhoneNumberRequestSchema = typeof GetPhoneNumberRequestSchema.infer

export const GetProxySessionRequestSchema = type({})

export type GetProxySessionRequestSchema = typeof GetProxySessionRequestSchema.infer

export const GetRetentionSettingsRequestSchema = type({})

export type GetRetentionSettingsRequestSchema = typeof GetRetentionSettingsRequestSchema.infer

export const GetRoomRequestSchema = type({})

export type GetRoomRequestSchema = typeof GetRoomRequestSchema.infer

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = type({})

export type GetSipMediaApplicationLoggingConfigurationRequestSchema =
  typeof GetSipMediaApplicationLoggingConfigurationRequestSchema.infer

export const GetSipMediaApplicationRequestSchema = type({})

export type GetSipMediaApplicationRequestSchema = typeof GetSipMediaApplicationRequestSchema.infer

export const GetSipRuleRequestSchema = type({})

export type GetSipRuleRequestSchema = typeof GetSipRuleRequestSchema.infer

export const GetUserRequestSchema = type({})

export type GetUserRequestSchema = typeof GetUserRequestSchema.infer

export const GetUserSettingsRequestSchema = type({})

export type GetUserSettingsRequestSchema = typeof GetUserSettingsRequestSchema.infer

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({})

export type GetVoiceConnectorEmergencyCallingConfigurationRequestSchema =
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const GetVoiceConnectorGroupRequestSchema = type({})

export type GetVoiceConnectorGroupRequestSchema = typeof GetVoiceConnectorGroupRequestSchema.infer

export const GetVoiceConnectorLoggingConfigurationRequestSchema = type({})

export type GetVoiceConnectorLoggingConfigurationRequestSchema =
  typeof GetVoiceConnectorLoggingConfigurationRequestSchema.infer

export const GetVoiceConnectorOriginationRequestSchema = type({})

export type GetVoiceConnectorOriginationRequestSchema =
  typeof GetVoiceConnectorOriginationRequestSchema.infer

export const GetVoiceConnectorProxyRequestSchema = type({})

export type GetVoiceConnectorProxyRequestSchema = typeof GetVoiceConnectorProxyRequestSchema.infer

export const GetVoiceConnectorRequestSchema = type({})

export type GetVoiceConnectorRequestSchema = typeof GetVoiceConnectorRequestSchema.infer

export const GetVoiceConnectorStreamingConfigurationRequestSchema = type({})

export type GetVoiceConnectorStreamingConfigurationRequestSchema =
  typeof GetVoiceConnectorStreamingConfigurationRequestSchema.infer

export const GetVoiceConnectorTerminationHealthRequestSchema = type({})

export type GetVoiceConnectorTerminationHealthRequestSchema =
  typeof GetVoiceConnectorTerminationHealthRequestSchema.infer

export const GetVoiceConnectorTerminationRequestSchema = type({})

export type GetVoiceConnectorTerminationRequestSchema =
  typeof GetVoiceConnectorTerminationRequestSchema.infer

export const UserEmailListSchema = type(type(EmailAddressSchema).array()).and(
  type('unknown[] <= 50'),
)

export type UserEmailListSchema = typeof UserEmailListSchema.infer

export const InviteUsersRequestSchema = type({
  UserEmailList: type(UserEmailListSchema).and(
    type('unknown').describe('The user email addresses to which to send the email invitation.'),
  ),
  'UserType?': type(UserTypeSchema).and(type('unknown').describe('The user type.')),
})

export type InviteUsersRequestSchema = typeof InviteUsersRequestSchema.infer

export const ProfileServiceMaxResultsSchema = type('number.integer >= 1 & number.integer <= 200')

export type ProfileServiceMaxResultsSchema = typeof ProfileServiceMaxResultsSchema.infer

export const ListAccountsRequestSchema = type({})

export type ListAccountsRequestSchema = typeof ListAccountsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAppInstanceAdminsRequestSchema = type({})

export type ListAppInstanceAdminsRequestSchema = typeof ListAppInstanceAdminsRequestSchema.infer

export const ListAppInstanceUsersRequestSchema = type({})

export type ListAppInstanceUsersRequestSchema = typeof ListAppInstanceUsersRequestSchema.infer

export const ListAppInstancesRequestSchema = type({})

export type ListAppInstancesRequestSchema = typeof ListAppInstancesRequestSchema.infer

export const ListAttendeeTagsRequestSchema = type({})

export type ListAttendeeTagsRequestSchema = typeof ListAttendeeTagsRequestSchema.infer

export const ResultMaxSchema = type('number.integer >= 1 & number.integer <= 99')

export type ResultMaxSchema = typeof ResultMaxSchema.infer

export const ListAttendeesRequestSchema = type({})

export type ListAttendeesRequestSchema = typeof ListAttendeesRequestSchema.infer

export const ListBotsRequestSchema = type({})

export type ListBotsRequestSchema = typeof ListBotsRequestSchema.infer

export const ListChannelBansRequestSchema = type({})

export type ListChannelBansRequestSchema = typeof ListChannelBansRequestSchema.infer

export const ListChannelMembershipsForAppInstanceUserRequestSchema = type({})

export type ListChannelMembershipsForAppInstanceUserRequestSchema =
  typeof ListChannelMembershipsForAppInstanceUserRequestSchema.infer

export const ListChannelMembershipsRequestSchema = type({})

export type ListChannelMembershipsRequestSchema = typeof ListChannelMembershipsRequestSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrderSchema = typeof SortOrderSchema.infer

export const ListChannelMessagesRequestSchema = type({})

export type ListChannelMessagesRequestSchema = typeof ListChannelMessagesRequestSchema.infer

export const ListChannelModeratorsRequestSchema = type({})

export type ListChannelModeratorsRequestSchema = typeof ListChannelModeratorsRequestSchema.infer

export const ListChannelsModeratedByAppInstanceUserRequestSchema = type({})

export type ListChannelsModeratedByAppInstanceUserRequestSchema =
  typeof ListChannelsModeratedByAppInstanceUserRequestSchema.infer

export const ListChannelsRequestSchema = type({})

export type ListChannelsRequestSchema = typeof ListChannelsRequestSchema.infer

export const ListMediaCapturePipelinesRequestSchema = type({})

export type ListMediaCapturePipelinesRequestSchema =
  typeof ListMediaCapturePipelinesRequestSchema.infer

export const ListMeetingTagsRequestSchema = type({})

export type ListMeetingTagsRequestSchema = typeof ListMeetingTagsRequestSchema.infer

export const ListMeetingsRequestSchema = type({})

export type ListMeetingsRequestSchema = typeof ListMeetingsRequestSchema.infer

export const ListPhoneNumberOrdersRequestSchema = type({})

export type ListPhoneNumberOrdersRequestSchema = typeof ListPhoneNumberOrdersRequestSchema.infer

export const ListPhoneNumbersRequestSchema = type({})

export type ListPhoneNumbersRequestSchema = typeof ListPhoneNumbersRequestSchema.infer

export const ListProxySessionsRequestSchema = type({})

export type ListProxySessionsRequestSchema = typeof ListProxySessionsRequestSchema.infer

export const ListRoomMembershipsRequestSchema = type({})

export type ListRoomMembershipsRequestSchema = typeof ListRoomMembershipsRequestSchema.infer

export const ListRoomsRequestSchema = type({})

export type ListRoomsRequestSchema = typeof ListRoomsRequestSchema.infer

export const ListSipMediaApplicationsRequestSchema = type({})

export type ListSipMediaApplicationsRequestSchema =
  typeof ListSipMediaApplicationsRequestSchema.infer

export const ListSipRulesRequestSchema = type({})

export type ListSipRulesRequestSchema = typeof ListSipRulesRequestSchema.infer

export const ListSupportedPhoneNumberCountriesRequestSchema = type({})

export type ListSupportedPhoneNumberCountriesRequestSchema =
  typeof ListSupportedPhoneNumberCountriesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListUsersRequestSchema = type({})

export type ListUsersRequestSchema = typeof ListUsersRequestSchema.infer

export const ListVoiceConnectorGroupsRequestSchema = type({})

export type ListVoiceConnectorGroupsRequestSchema =
  typeof ListVoiceConnectorGroupsRequestSchema.infer

export const ListVoiceConnectorTerminationCredentialsRequestSchema = type({})

export type ListVoiceConnectorTerminationCredentialsRequestSchema =
  typeof ListVoiceConnectorTerminationCredentialsRequestSchema.infer

export const ListVoiceConnectorsRequestSchema = type({})

export type ListVoiceConnectorsRequestSchema = typeof ListVoiceConnectorsRequestSchema.infer

export const LogoutUserRequestSchema = type({})

export type LogoutUserRequestSchema = typeof LogoutUserRequestSchema.infer

export const MeetingTagKeyListSchema = type(type(TagKeySchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type MeetingTagKeyListSchema = typeof MeetingTagKeyListSchema.infer

export const NonEmptyContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type NonEmptyContentSchema = typeof NonEmptyContentSchema.infer

export const PhoneNumberMaxResultsSchema = type('number.integer >= 1 & number.integer <= 500')

export type PhoneNumberMaxResultsSchema = typeof PhoneNumberMaxResultsSchema.infer

export const PutAppInstanceRetentionSettingsRequestSchema = type({
  AppInstanceRetentionSettings: type(AppInstanceRetentionSettingsSchema).and(
    type('unknown').describe('The time in days to retain data. Data type: number.'),
  ),
})

export type PutAppInstanceRetentionSettingsRequestSchema =
  typeof PutAppInstanceRetentionSettingsRequestSchema.infer

export const PutAppInstanceStreamingConfigurationsRequestSchema = type({
  AppInstanceStreamingConfigurations: type(AppInstanceStreamingConfigurationListSchema).and(
    type('unknown').describe('The streaming configurations set for an <code>AppInstance</code>.'),
  ),
})

export type PutAppInstanceStreamingConfigurationsRequestSchema =
  typeof PutAppInstanceStreamingConfigurationsRequestSchema.infer

export const PutEventsConfigurationRequestSchema = type({
  'OutboundEventsHTTPSEndpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe('HTTPS endpoint that allows the bot to receive outgoing events.'),
  ),
  'LambdaFunctionArn?': type(SensitiveStringSchema).and(
    type('unknown').describe('Lambda function ARN that allows the bot to receive outgoing events.'),
  ),
})

export type PutEventsConfigurationRequestSchema = typeof PutEventsConfigurationRequestSchema.infer

export const PutRetentionSettingsRequestSchema = type({
  RetentionSettings: type(RetentionSettingsSchema).and(
    type('unknown').describe('The retention settings.'),
  ),
})

export type PutRetentionSettingsRequestSchema = typeof PutRetentionSettingsRequestSchema.infer

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = type({
  'SipMediaApplicationLoggingConfiguration?': type(
    SipMediaApplicationLoggingConfigurationSchema,
  ).and(type('unknown').describe('The actual logging configuration.')),
})

export type PutSipMediaApplicationLoggingConfigurationRequestSchema =
  typeof PutSipMediaApplicationLoggingConfigurationRequestSchema.infer

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = type({
  EmergencyCallingConfiguration: type(EmergencyCallingConfigurationSchema).and(
    type('unknown').describe('The emergency calling configuration details.'),
  ),
})

export type PutVoiceConnectorEmergencyCallingConfigurationRequestSchema =
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequestSchema.infer

export const PutVoiceConnectorLoggingConfigurationRequestSchema = type({
  LoggingConfiguration: type(LoggingConfigurationSchema).and(
    type('unknown').describe('The logging configuration details to add.'),
  ),
})

export type PutVoiceConnectorLoggingConfigurationRequestSchema =
  typeof PutVoiceConnectorLoggingConfigurationRequestSchema.infer

export const PutVoiceConnectorOriginationRequestSchema = type({
  Origination: type(OriginationSchema).and(
    type('unknown').describe('The origination setting details to add.'),
  ),
})

export type PutVoiceConnectorOriginationRequestSchema =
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
})

export type PutVoiceConnectorProxyRequestSchema = typeof PutVoiceConnectorProxyRequestSchema.infer

export const PutVoiceConnectorStreamingConfigurationRequestSchema = type({
  StreamingConfiguration: type(StreamingConfigurationSchema).and(
    type('unknown').describe('The streaming configuration details to add.'),
  ),
})

export type PutVoiceConnectorStreamingConfigurationRequestSchema =
  typeof PutVoiceConnectorStreamingConfigurationRequestSchema.infer

export const PutVoiceConnectorTerminationCredentialsRequestSchema = type({
  'Credentials?': type(CredentialListSchema).and(
    type('unknown').describe('The termination SIP credentials.'),
  ),
})

export type PutVoiceConnectorTerminationCredentialsRequestSchema =
  typeof PutVoiceConnectorTerminationCredentialsRequestSchema.infer

export const PutVoiceConnectorTerminationRequestSchema = type({
  Termination: type(TerminationSchema).and(
    type('unknown').describe('The termination setting details to add.'),
  ),
})

export type PutVoiceConnectorTerminationRequestSchema =
  typeof PutVoiceConnectorTerminationRequestSchema.infer

export const RedactChannelMessageRequestSchema = type({})

export type RedactChannelMessageRequestSchema = typeof RedactChannelMessageRequestSchema.infer

export const RedactConversationMessageRequestSchema = type({})

export type RedactConversationMessageRequestSchema =
  typeof RedactConversationMessageRequestSchema.infer

export const RedactRoomMessageRequestSchema = type({})

export type RedactRoomMessageRequestSchema = typeof RedactRoomMessageRequestSchema.infer

export const RegenerateSecurityTokenRequestSchema = type({})

export type RegenerateSecurityTokenRequestSchema = typeof RegenerateSecurityTokenRequestSchema.infer

export const ResetPersonalPINRequestSchema = type({})

export type ResetPersonalPINRequestSchema = typeof ResetPersonalPINRequestSchema.infer

export const RestorePhoneNumberRequestSchema = type({})

export type RestorePhoneNumberRequestSchema = typeof RestorePhoneNumberRequestSchema.infer

export const SMAUpdateCallArgumentsMapSchema = type({ '[string]': SensitiveStringSchema })

export type SMAUpdateCallArgumentsMapSchema = typeof SMAUpdateCallArgumentsMapSchema.infer

export const TollFreePrefixSchema = type('string')
  .and(/^8(00|33|44|55|66|77|88)$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))

export type TollFreePrefixSchema = typeof TollFreePrefixSchema.infer

export const SearchAvailablePhoneNumbersRequestSchema = type({})

export type SearchAvailablePhoneNumbersRequestSchema =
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
})

export type SendChannelMessageRequestSchema = typeof SendChannelMessageRequestSchema.infer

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
}).describe(
  'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
)

export type TranscriptionConfigurationSchema = typeof TranscriptionConfigurationSchema.infer

export const StartMeetingTranscriptionRequestSchema = type({
  TranscriptionConfiguration: type(TranscriptionConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
    ),
  ),
})

export type StartMeetingTranscriptionRequestSchema =
  typeof StartMeetingTranscriptionRequestSchema.infer

export const StopMeetingTranscriptionRequestSchema = type({})

export type StopMeetingTranscriptionRequestSchema =
  typeof StopMeetingTranscriptionRequestSchema.infer

export const TagAttendeeRequestSchema = type({
  Tags: type(AttendeeTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type TagAttendeeRequestSchema = typeof TagAttendeeRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagMeetingRequestSchema = type({
  Tags: type(MeetingTagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type TagMeetingRequestSchema = typeof TagMeetingRequestSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
  Tags: type(TagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagAttendeeRequestSchema = type({
  TagKeys: type(AttendeeTagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagAttendeeRequestSchema = typeof UntagAttendeeRequestSchema.infer

export const UntagMeetingRequestSchema = type({
  TagKeys: type(MeetingTagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagMeetingRequestSchema = typeof UntagMeetingRequestSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(type('unknown').describe('The resource ARN.')),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAccountRequestSchema = type({
  'Name?': type(AccountNameSchema).and(
    type('unknown').describe('The new name for the specified Amazon Chime account.'),
  ),
  'DefaultLicense?': type(LicenseSchema).and(
    type('unknown').describe(
      'The default license applied when you add users to an Amazon Chime account.',
    ),
  ),
})

export type UpdateAccountRequestSchema = typeof UpdateAccountRequestSchema.infer

export const UpdateAccountSettingsRequestSchema = type({
  AccountSettings: type(AccountSettingsSchema).and(
    type('unknown').describe('The Amazon Chime account settings to update.'),
  ),
})

export type UpdateAccountSettingsRequestSchema = typeof UpdateAccountSettingsRequestSchema.infer

export const UpdateAppInstanceRequestSchema = type({
  Name: type(NonEmptyResourceNameSchema).and(
    type('unknown').describe('The name that you want to change.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata that you want to change.'),
  ),
})

export type UpdateAppInstanceRequestSchema = typeof UpdateAppInstanceRequestSchema.infer

export const UpdateAppInstanceUserRequestSchema = type({
  Name: type(UserNameSchema).and(
    type('unknown').describe('The name of the <code>AppInstanceUser</code>.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the <code>AppInstanceUser</code>.'),
  ),
})

export type UpdateAppInstanceUserRequestSchema = typeof UpdateAppInstanceUserRequestSchema.infer

export const UpdateBotRequestSchema = type({
  'Disabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('When true, stops the specified bot from running in your account.'),
  ),
})

export type UpdateBotRequestSchema = typeof UpdateBotRequestSchema.infer

export const UpdateChannelMessageRequestSchema = type({
  'Content?': type(ContentSchema).and(
    type('unknown').describe('The content of the message being updated.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata of the message being updated.'),
  ),
})

export type UpdateChannelMessageRequestSchema = typeof UpdateChannelMessageRequestSchema.infer

export const UpdateChannelReadMarkerRequestSchema = type({})

export type UpdateChannelReadMarkerRequestSchema = typeof UpdateChannelReadMarkerRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  Name: type(NonEmptyResourceNameSchema).and(type('unknown').describe('The name of the channel.')),
  Mode: type(ChannelModeSchema).and(type('unknown').describe('The mode of the update request.')),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('The metadata for the update request.'),
  ),
})

export type UpdateChannelRequestSchema = typeof UpdateChannelRequestSchema.infer

export const UpdateGlobalSettingsRequestSchema = type({
  'BusinessCalling?': type(BusinessCallingSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Business Calling settings.'),
  ),
  'VoiceConnector?': type(VoiceConnectorSettingsSchema).and(
    type('unknown').describe('The Amazon Chime Voice Connector settings.'),
  ),
})

export type UpdateGlobalSettingsRequestSchema = typeof UpdateGlobalSettingsRequestSchema.infer

export const UpdatePhoneNumberRequestSchema = type({
  'ProductType?': type(PhoneNumberProductTypeSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'CallingName?': type(CallingNameSchema).and(
    type('unknown').describe('The outbound calling name associated with the phone number.'),
  ),
})

export type UpdatePhoneNumberRequestSchema = typeof UpdatePhoneNumberRequestSchema.infer

export const UpdatePhoneNumberSettingsRequestSchema = type({
  CallingName: type(CallingNameSchema).and(
    type('unknown').describe('The default outbound calling name for the account.'),
  ),
})

export type UpdatePhoneNumberSettingsRequestSchema =
  typeof UpdatePhoneNumberSettingsRequestSchema.infer

export const UpdateProxySessionRequestSchema = type({
  Capabilities: type(CapabilityListSchema).and(
    type('unknown').describe('The proxy session capabilities.'),
  ),
  'ExpiryMinutes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The number of minutes allowed for the proxy session.'),
  ),
})

export type UpdateProxySessionRequestSchema = typeof UpdateProxySessionRequestSchema.infer

export const UpdateRoomMembershipRequestSchema = type({
  'Role?': type(RoomMembershipRoleSchema).and(type('unknown').describe('The role of the member.')),
})

export type UpdateRoomMembershipRequestSchema = typeof UpdateRoomMembershipRequestSchema.infer

export const UpdateRoomRequestSchema = type({
  'Name?': type(SensitiveStringSchema).and(type('unknown').describe('The room name.')),
})

export type UpdateRoomRequestSchema = typeof UpdateRoomRequestSchema.infer

export const UpdateSipMediaApplicationCallRequestSchema = type({
  Arguments: type(SMAUpdateCallArgumentsMapSchema).and(
    type('unknown').describe(
      'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
    ),
  ),
})

export type UpdateSipMediaApplicationCallRequestSchema =
  typeof UpdateSipMediaApplicationCallRequestSchema.infer

export const UpdateSipMediaApplicationRequestSchema = type({
  'Name?': type(SipMediaApplicationNameSchema).and(
    type('unknown').describe('The new name for the specified SIP media application.'),
  ),
  'Endpoints?': type(SipMediaApplicationEndpointListSchema).and(
    type('unknown').describe('The new set of endpoints for the specified SIP media application.'),
  ),
})

export type UpdateSipMediaApplicationRequestSchema =
  typeof UpdateSipMediaApplicationRequestSchema.infer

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
})

export type UpdateSipRuleRequestSchema = typeof UpdateSipRuleRequestSchema.infer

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
})

export type UpdateUserRequestSchema = typeof UpdateUserRequestSchema.infer

export const UpdateUserSettingsRequestSchema = type({
  UserSettings: type(UserSettingsSchema).and(
    type('unknown').describe('The user settings to update.'),
  ),
})

export type UpdateUserSettingsRequestSchema = typeof UpdateUserSettingsRequestSchema.infer

export const UpdateVoiceConnectorGroupRequestSchema = type({
  Name: type(VoiceConnectorGroupNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector group.'),
  ),
  VoiceConnectorItems: type(VoiceConnectorItemListSchema).and(
    type('unknown').describe('The <code>VoiceConnectorItems</code> to associate with the group.'),
  ),
})

export type UpdateVoiceConnectorGroupRequestSchema =
  typeof UpdateVoiceConnectorGroupRequestSchema.infer

export const UpdateVoiceConnectorRequestSchema = type({
  Name: type(VoiceConnectorNameSchema).and(
    type('unknown').describe('The name of the Amazon Chime Voice Connector.'),
  ),
  RequireEncryption: type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, requires encryption for the Amazon Chime Voice Connector.',
    ),
  ),
})

export type UpdateVoiceConnectorRequestSchema = typeof UpdateVoiceConnectorRequestSchema.infer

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
})

export type ValidateE911AddressRequestSchema = typeof ValidateE911AddressRequestSchema.infer
