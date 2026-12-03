import { t } from 'elysia'

export const AssociatePhoneNumberWithUserResponseSchema = t.Object({})

export const UnauthorizedClientExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottledClientExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ServiceFailureExceptionSchema = t.Unknown()

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const PhoneNumberErrorSchema = t.Object(
  {
    PhoneNumberId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'If the phone number action fails for one or more of the phone numbers in the request, a list of the phone numbers is returned, along with error codes and error messages.',
  },
)

export const PhoneNumberErrorListSchema = t.Array(PhoneNumberErrorSchema)

export const AssociatePhoneNumbersWithVoiceConnectorResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const E164PhoneNumberSchema = t.String({ pattern: '^\\+?[1-9]\\d{1,14}$' })

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const AssociateSigninDelegateGroupsWithAccountResponseSchema = t.Object({})

export const SigninDelegateGroupSchema = t.Object(
  { GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'An Active Directory (AD) group whose members are granted permission to act as delegates.',
  },
)

export const ExternalUserIdTypeSchema = t.String({ minLength: 2, maxLength: 64 })

export const GuidStringSchema = t.String({
  pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
})

export const JoinTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9+/]+$',
  minLength: 2,
  maxLength: 2048,
})

export const AttendeeSchema = t.Object(
  {
    ExternalUserId: t.Optional(t.Intersect([ExternalUserIdTypeSchema, t.Unknown()])),
    AttendeeId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])),
    JoinToken: t.Optional(t.Intersect([JoinTokenStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p> An Amazon Chime SDK meeting attendee. Includes a unique <code>AttendeeId</code> and <code>JoinToken</code> . The <code>JoinToken</code> allows a client to authenticate and join as the specified attendee. The <code>JoinToken</code> expires when the meeting ends or when <a>DeleteAttendee</a> is called. After that, the attendee is unable to join the meeting. </p> <p>We recommend securely transferring each <code>JoinToken</code> from your server application to the client so that no other client has access to the token except for the one authorized to represent the attendee.</p>',
  },
)

export const AttendeeListSchema = t.Array(AttendeeSchema)

export const CreateAttendeeErrorSchema = t.Object(
  {
    ExternalUserId: t.Optional(t.Intersect([ExternalUserIdTypeSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The list of errors returned when errors are encountered during the BatchCreateAttendee and CreateAttendee actions. This includes external user IDs, error codes, and error messages.',
  },
)

export const BatchCreateAttendeeErrorListSchema = t.Array(CreateAttendeeErrorSchema)

export const BatchCreateAttendeeResponseSchema = t.Object({
  Attendees: t.Optional(t.Intersect([AttendeeListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([BatchCreateAttendeeErrorListSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Describes a tag applied to a resource.' },
)

export const AttendeeTagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 10 })

export const CreateAttendeeRequestItemSchema = t.Object(
  {
    ExternalUserId: t.Intersect([ExternalUserIdTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([AttendeeTagListSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Chime SDK attendee fields to create, used with the BatchCreateAttendee action.',
  },
)

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const ChimeArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 5,
  maxLength: 1600,
})

export const ResourceNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 256,
})

export const IdentitySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { description: 'The details of a user.' },
)

export const ChannelMembershipTypeSchema = t.UnionEnum(['DEFAULT', 'HIDDEN'], {
  default: undefined,
})

export const MembersSchema = t.Array(IdentitySchema)

export const BatchChannelMembershipsSchema = t.Object(
  {
    InvitedBy: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChannelMembershipTypeSchema, t.Unknown()])),
    Members: t.Optional(t.Intersect([MembersSchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  },
  {
    description:
      'The membership information, including member ARNs, the channel ARN, and membership types.',
  },
)

export const BatchCreateChannelMembershipErrorSchema = t.Object(
  {
    MemberArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A list of failed member ARNs, error codes, and error messages.' },
)

export const BatchCreateChannelMembershipErrorsSchema = t.Array(
  BatchCreateChannelMembershipErrorSchema,
)

export const BatchCreateChannelMembershipResponseSchema = t.Object({
  BatchChannelMemberships: t.Optional(t.Intersect([BatchChannelMembershipsSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([BatchCreateChannelMembershipErrorsSchema, t.Unknown()])),
})

export const MemberErrorSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The list of errors returned when a member action results in an error.' },
)

export const MemberErrorListSchema = t.Array(MemberErrorSchema)

export const BatchCreateRoomMembershipResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([MemberErrorListSchema, t.Unknown()])),
})

export const RoomMembershipRoleSchema = t.UnionEnum(['Administrator', 'Member'], {
  default: undefined,
})

export const MembershipItemSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoomMembershipRoleSchema, t.Unknown()])),
  },
  { description: 'Membership details, such as member ID and member role.' },
)

export const BatchDeletePhoneNumberResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const UserErrorSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The list of errors returned when errors are encountered during the <a>BatchSuspendUser</a>, <a>BatchUnsuspendUser</a>, or <a>BatchUpdateUser</a> actions. This includes user IDs, error codes, and error messages.',
  },
)

export const UserErrorListSchema = t.Array(UserErrorSchema)

export const BatchSuspendUserResponseSchema = t.Object({
  UserErrors: t.Optional(t.Intersect([UserErrorListSchema, t.Unknown()])),
})

export const BatchUnsuspendUserResponseSchema = t.Object({
  UserErrors: t.Optional(t.Intersect([UserErrorListSchema, t.Unknown()])),
})

export const BatchUpdatePhoneNumberResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const PhoneNumberProductTypeSchema = t.UnionEnum(
  ['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'],
  { default: undefined },
)

export const CallingNameSchema = t.String({ pattern: '^$|^[a-zA-Z0-9 ]{2,15}$' })

export const UpdatePhoneNumberRequestItemSchema = t.Object(
  {
    PhoneNumberId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ProductType: t.Optional(t.Intersect([PhoneNumberProductTypeSchema, t.Unknown()])),
    CallingName: t.Optional(t.Intersect([CallingNameSchema, t.Unknown()])),
  },
  {
    description:
      'The phone number ID, product type, or calling name fields to update, used with the <a>BatchUpdatePhoneNumber</a> and <a>UpdatePhoneNumber</a> actions.',
  },
)

export const BatchUpdateUserResponseSchema = t.Object({
  UserErrors: t.Optional(t.Intersect([UserErrorListSchema, t.Unknown()])),
})

export const LicenseSchema = t.UnionEnum(['Basic', 'Plus', 'Pro', 'ProTrial'], {
  default: undefined,
})

export const UserTypeSchema = t.UnionEnum(['PrivateUser', 'SharedDevice'], { default: undefined })

export const BooleanSchema = t.Boolean()

export const SensitiveStringSchema = t.String()

export const AlexaForBusinessMetadataSchema = t.Object(
  {
    IsAlexaForBusinessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AlexaForBusinessRoomArn: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'The Alexa for Business metadata associated with an Amazon Chime user, used to integrate Alexa for Business with a device.',
  },
)

export const UpdateUserRequestItemSchema = t.Object(
  {
    UserId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    LicenseType: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    AlexaForBusinessMetadata: t.Optional(
      t.Intersect([AlexaForBusinessMetadataSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The user ID and user fields to update, used with the <a>BatchUpdateUser</a> action.',
  },
)

export const AccountTypeSchema = t.UnionEnum(
  ['Team', 'EnterpriseDirectory', 'EnterpriseLWA', 'EnterpriseOIDC'],
  { default: undefined },
)

export const Iso8601TimestampSchema = t.Date()

export const LicenseListSchema = t.Array(LicenseSchema)

export const AccountStatusSchema = t.UnionEnum(['Suspended', 'Active'], { default: undefined })

export const SigninDelegateGroupListSchema = t.Array(SigninDelegateGroupSchema)

export const AccountSchema = t.Object(
  {
    AwsAccountId: t.Intersect([StringSchema, t.Unknown()]),
    AccountId: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    AccountType: t.Optional(t.Intersect([AccountTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    DefaultLicense: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
    SupportedLicenses: t.Optional(t.Intersect([LicenseListSchema, t.Unknown()])),
    AccountStatus: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
    SigninDelegateGroups: t.Optional(t.Intersect([SigninDelegateGroupListSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Chime account details. An AWS account can have multiple Amazon Chime accounts.',
  },
)

export const CreateAccountResponseSchema = t.Object({
  Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
})

export const CreateAppInstanceResponseSchema = t.Object({
  AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const CreateAppInstanceAdminResponseSchema = t.Object({
  AppInstanceAdmin: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const CreateAppInstanceUserResponseSchema = t.Object({
  AppInstanceUserArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const CreateAttendeeResponseSchema = t.Object({
  Attendee: t.Optional(t.Intersect([AttendeeSchema, t.Unknown()])),
})

export const BotTypeSchema = t.Literal('ChatBot')

export const NullableBooleanSchema = t.Boolean()

export const BotSchema = t.Object(
  {
    BotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    BotType: t.Optional(t.Intersect([BotTypeSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    BotEmail: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    SecurityToken: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'A resource that allows Enterprise account administrators to configure an interface to receive events from Amazon Chime.',
  },
)

export const CreateBotResponseSchema = t.Object({
  Bot: t.Optional(t.Intersect([BotSchema, t.Unknown()])),
})

export const CreateChannelResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const CreateChannelBanResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
})

export const CreateChannelMembershipResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
})

export const CreateChannelModeratorResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  ChannelModerator: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
})

export const MediaPipelineSourceTypeSchema = t.Literal('ChimeSdkMeeting')

export const ArnSchema = t.String({
  pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 1024,
})

export const MediaPipelineStatusSchema = t.UnionEnum(
  ['Initializing', 'InProgress', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const MediaPipelineSinkTypeSchema = t.Literal('S3Bucket')

export const AttendeeIdListSchema = t.Array(GuidStringSchema, { minItems: 1 })

export const ExternalUserIdListSchema = t.Array(ExternalUserIdTypeSchema, { minItems: 1 })

export const SelectedVideoStreamsSchema = t.Object(
  {
    AttendeeIds: t.Optional(t.Intersect([AttendeeIdListSchema, t.Unknown()])),
    ExternalUserIds: t.Optional(t.Intersect([ExternalUserIdListSchema, t.Unknown()])),
  },
  {
    description:
      "The video streams to capture for a specified media capture pipeline. The total number of video streams can't exceed 25.",
  },
)

export const SourceConfigurationSchema = t.Object(
  { SelectedVideoStreams: t.Optional(t.Intersect([SelectedVideoStreamsSchema, t.Unknown()])) },
  { description: 'Source configuration for a specified media capture pipeline.' },
)

export const AudioMuxTypeSchema = t.UnionEnum(['AudioOnly', 'AudioWithActiveSpeakerVideo'], {
  default: undefined,
})

export const AudioArtifactsConfigurationSchema = t.Object(
  { MuxType: t.Intersect([AudioMuxTypeSchema, t.Unknown()]) },
  { description: 'The audio artifact configuration object.' },
)

export const ArtifactsStateSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const VideoMuxTypeSchema = t.Literal('VideoOnly')

export const VideoArtifactsConfigurationSchema = t.Object(
  {
    State: t.Intersect([ArtifactsStateSchema, t.Unknown()]),
    MuxType: t.Optional(t.Intersect([VideoMuxTypeSchema, t.Unknown()])),
  },
  { description: 'The video artifact configuration object.' },
)

export const ContentMuxTypeSchema = t.Literal('ContentOnly')

export const ContentArtifactsConfigurationSchema = t.Object(
  {
    State: t.Intersect([ArtifactsStateSchema, t.Unknown()]),
    MuxType: t.Optional(t.Intersect([ContentMuxTypeSchema, t.Unknown()])),
  },
  { description: 'The content artifact object.' },
)

export const ArtifactsConfigurationSchema = t.Object(
  {
    Audio: t.Intersect([AudioArtifactsConfigurationSchema, t.Unknown()]),
    Video: t.Intersect([VideoArtifactsConfigurationSchema, t.Unknown()]),
    Content: t.Intersect([ContentArtifactsConfigurationSchema, t.Unknown()]),
  },
  { description: 'The configuration for the artifacts.' },
)

export const ChimeSdkMeetingConfigurationSchema = t.Object(
  {
    SourceConfiguration: t.Optional(t.Intersect([SourceConfigurationSchema, t.Unknown()])),
    ArtifactsConfiguration: t.Optional(t.Intersect([ArtifactsConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
  },
)

export const MediaCapturePipelineSchema = t.Object(
  {
    MediaPipelineId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([MediaPipelineSourceTypeSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MediaPipelineStatusSchema, t.Unknown()])),
    SinkType: t.Optional(t.Intersect([MediaPipelineSinkTypeSchema, t.Unknown()])),
    SinkArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    ChimeSdkMeetingConfiguration: t.Optional(
      t.Intersect([ChimeSdkMeetingConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A media capture pipeline object consisting of an ID, source type, source ARN, a sink type, a sink ARN, and a configuration object.',
  },
)

export const CreateMediaCapturePipelineResponseSchema = t.Object({
  MediaCapturePipeline: t.Optional(t.Intersect([MediaCapturePipelineSchema, t.Unknown()])),
})

export const ExternalMeetingIdTypeSchema = t.String({ minLength: 2, maxLength: 64 })

export const UriTypeSchema = t.String({ maxLength: 4096 })

export const MediaPlacementSchema = t.Object(
  {
    AudioHostUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    AudioFallbackUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    ScreenDataUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    ScreenSharingUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    ScreenViewingUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    SignalingUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    TurnControlUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
    EventIngestionUrl: t.Optional(t.Intersect([UriTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A set of endpoints used by clients to connect to the media service group for an Amazon Chime SDK meeting.',
  },
)

export const MeetingSchema = t.Object(
  {
    MeetingId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])),
    ExternalMeetingId: t.Optional(t.Intersect([ExternalMeetingIdTypeSchema, t.Unknown()])),
    MediaPlacement: t.Optional(t.Intersect([MediaPlacementSchema, t.Unknown()])),
    MediaRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A meeting created using the Amazon Chime SDK.' },
)

export const CreateMeetingResponseSchema = t.Object({
  Meeting: t.Optional(t.Intersect([MeetingSchema, t.Unknown()])),
})

export const CreateMeetingDialOutResponseSchema = t.Object({
  TransactionId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])),
})

export const CreateMeetingWithAttendeesResponseSchema = t.Object({
  Meeting: t.Optional(t.Intersect([MeetingSchema, t.Unknown()])),
  Attendees: t.Optional(t.Intersect([AttendeeListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([BatchCreateAttendeeErrorListSchema, t.Unknown()])),
})

export const PhoneNumberOrderStatusSchema = t.UnionEnum(
  ['Processing', 'Successful', 'Failed', 'Partial'],
  { default: undefined },
)

export const OrderedPhoneNumberStatusSchema = t.UnionEnum(['Processing', 'Acquired', 'Failed'], {
  default: undefined,
})

export const OrderedPhoneNumberSchema = t.Object(
  {
    E164PhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OrderedPhoneNumberStatusSchema, t.Unknown()])),
  },
  { description: 'A phone number for which an order has been placed.' },
)

export const OrderedPhoneNumberListSchema = t.Array(OrderedPhoneNumberSchema)

export const PhoneNumberOrderSchema = t.Object(
  {
    PhoneNumberOrderId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])),
    ProductType: t.Optional(t.Intersect([PhoneNumberProductTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PhoneNumberOrderStatusSchema, t.Unknown()])),
    OrderedPhoneNumbers: t.Optional(t.Intersect([OrderedPhoneNumberListSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of a phone number order created for Amazon Chime.' },
)

export const CreatePhoneNumberOrderResponseSchema = t.Object({
  PhoneNumberOrder: t.Optional(t.Intersect([PhoneNumberOrderSchema, t.Unknown()])),
})

export const NonEmptyString128Schema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
})

export const String128Schema = t.String({ maxLength: 128 })

export const ProxySessionStatusSchema = t.UnionEnum(['Open', 'InProgress', 'Closed'], {
  default: undefined,
})

export const PositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CapabilitySchema = t.UnionEnum(['Voice', 'SMS'], { default: undefined })

export const CapabilityListSchema = t.Array(CapabilitySchema)

export const ParticipantSchema = t.Object(
  {
    PhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    ProxyPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
  },
  {
    description:
      'The phone number and proxy phone number for a participant in an Amazon Chime Voice Connector proxy session.',
  },
)

export const ParticipantsSchema = t.Array(ParticipantSchema)

export const NumberSelectionBehaviorSchema = t.UnionEnum(['PreferSticky', 'AvoidSticky'], {
  default: undefined,
})

export const GeoMatchLevelSchema = t.UnionEnum(['Country', 'AreaCode'], { default: undefined })

export const CountrySchema = t.String({ pattern: '^$|^[A-Z]{2,2}$' })

export const AreaCodeSchema = t.String({ pattern: '^$|^[0-9]{3,3}$' })

export const GeoMatchParamsSchema = t.Object(
  {
    Country: t.Intersect([CountrySchema, t.Unknown()]),
    AreaCode: t.Intersect([AreaCodeSchema, t.Unknown()]),
  },
  { description: 'The country and area code for a proxy phone number in a proxy phone session.' },
)

export const ProxySessionSchema = t.Object(
  {
    VoiceConnectorId: t.Optional(t.Intersect([NonEmptyString128Schema, t.Unknown()])),
    ProxySessionId: t.Optional(t.Intersect([NonEmptyString128Schema, t.Unknown()])),
    Name: t.Optional(t.Intersect([String128Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProxySessionStatusSchema, t.Unknown()])),
    ExpiryMinutes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilityListSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    EndedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    Participants: t.Optional(t.Intersect([ParticipantsSchema, t.Unknown()])),
    NumberSelectionBehavior: t.Optional(t.Intersect([NumberSelectionBehaviorSchema, t.Unknown()])),
    GeoMatchLevel: t.Optional(t.Intersect([GeoMatchLevelSchema, t.Unknown()])),
    GeoMatchParams: t.Optional(t.Intersect([GeoMatchParamsSchema, t.Unknown()])),
  },
  { description: 'The proxy session for an Amazon Chime Voice Connector.' },
)

export const CreateProxySessionResponseSchema = t.Object({
  ProxySession: t.Optional(t.Intersect([ProxySessionSchema, t.Unknown()])),
})

export const RoomSchema = t.Object(
  {
    RoomId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  { description: 'The Amazon Chime chat room details.' },
)

export const CreateRoomResponseSchema = t.Object({
  Room: t.Optional(t.Intersect([RoomSchema, t.Unknown()])),
})

export const MemberTypeSchema = t.UnionEnum(['User', 'Bot', 'Webhook'], { default: undefined })

export const MemberSchema = t.Object(
  {
    MemberId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MemberType: t.Optional(t.Intersect([MemberTypeSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    FullName: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The member details, such as email address, name, member ID, and member type.' },
)

export const RoomMembershipSchema = t.Object(
  {
    RoomId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Member: t.Optional(t.Intersect([MemberSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoomMembershipRoleSchema, t.Unknown()])),
    InvitedBy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  { description: 'The room membership details.' },
)

export const CreateRoomMembershipResponseSchema = t.Object({
  RoomMembership: t.Optional(t.Intersect([RoomMembershipSchema, t.Unknown()])),
})

export const SipMediaApplicationNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const FunctionArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  maxLength: 10000,
})

export const SipMediaApplicationEndpointSchema = t.Object(
  { LambdaArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])) },
  { description: 'The endpoint assigned to the SIP media application.' },
)

export const SipMediaApplicationEndpointListSchema = t.Array(SipMediaApplicationEndpointSchema, {
  minItems: 1,
  maxItems: 1,
})

export const SipMediaApplicationSchema = t.Object(
  {
    SipMediaApplicationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SipMediaApplicationNameSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([SipMediaApplicationEndpointListSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The details of the SIP media application, including name and endpoints. An AWS account can have multiple SIP media applications.',
  },
)

export const CreateSipMediaApplicationResponseSchema = t.Object({
  SipMediaApplication: t.Optional(t.Intersect([SipMediaApplicationSchema, t.Unknown()])),
})

export const SipMediaApplicationCallSchema = t.Object(
  { TransactionId: t.Optional(t.Intersect([GuidStringSchema, t.Unknown()])) },
  { description: 'A <code>Call</code> instance for a SIP media application.' },
)

export const CreateSipMediaApplicationCallResponseSchema = t.Object({
  SipMediaApplicationCall: t.Optional(t.Intersect([SipMediaApplicationCallSchema, t.Unknown()])),
})

export const SipRuleNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const SipRuleTriggerTypeSchema = t.UnionEnum(['ToPhoneNumber', 'RequestUriHostname'], {
  default: undefined,
})

export const SipApplicationPrioritySchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const SipRuleTargetApplicationSchema = t.Object(
  {
    SipMediaApplicationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([SipApplicationPrioritySchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Target SIP media application and other details, such as priority and AWS Region, to be specified in the SIP rule. Only one SIP rule per AWS Region can be provided.',
  },
)

export const SipRuleTargetApplicationListSchema = t.Array(SipRuleTargetApplicationSchema, {
  minItems: 1,
  maxItems: 25,
})

export const SipRuleSchema = t.Object(
  {
    SipRuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SipRuleNameSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TriggerType: t.Optional(t.Intersect([SipRuleTriggerTypeSchema, t.Unknown()])),
    TriggerValue: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TargetApplications: t.Optional(t.Intersect([SipRuleTargetApplicationListSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The SIP rule details, including name, triggers, and target applications. An AWS account can have multiple SIP rules.',
  },
)

export const CreateSipRuleResponseSchema = t.Object({
  SipRule: t.Optional(t.Intersect([SipRuleSchema, t.Unknown()])),
})

export const EmailAddressSchema = t.String({ pattern: '.+@.+\\..+' })

export const RegistrationStatusSchema = t.UnionEnum(['Unregistered', 'Registered', 'Suspended'], {
  default: undefined,
})

export const InviteStatusSchema = t.UnionEnum(['Pending', 'Accepted', 'Failed'], {
  default: undefined,
})

export const UserSchema = t.Object(
  {
    UserId: t.Intersect([StringSchema, t.Unknown()]),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrimaryEmail: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    PrimaryProvisionedNumber: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    LicenseType: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    UserRegistrationStatus: t.Optional(t.Intersect([RegistrationStatusSchema, t.Unknown()])),
    UserInvitationStatus: t.Optional(t.Intersect([InviteStatusSchema, t.Unknown()])),
    RegisteredOn: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    InvitedOn: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    AlexaForBusinessMetadata: t.Optional(
      t.Intersect([AlexaForBusinessMetadataSchema, t.Unknown()]),
    ),
    PersonalPIN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The user on the Amazon Chime account.' },
)

export const CreateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const VoiceConnectorAwsRegionSchema = t.UnionEnum(['us-east-1', 'us-west-2'], {
  default: undefined,
})

export const VoiceConnectorNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const VoiceConnectorSchema = t.Object(
  {
    VoiceConnectorId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AwsRegion: t.Optional(t.Intersect([VoiceConnectorAwsRegionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([VoiceConnectorNameSchema, t.Unknown()])),
    OutboundHostName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequireEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    VoiceConnectorArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Chime Voice Connector configuration, including outbound host name and encryption settings.',
  },
)

export const CreateVoiceConnectorResponseSchema = t.Object({
  VoiceConnector: t.Optional(t.Intersect([VoiceConnectorSchema, t.Unknown()])),
})

export const VoiceConnectorGroupNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const VoiceConnectorItemPrioritySchema = t.Integer({ minimum: 1, maximum: 99 })

export const VoiceConnectorItemSchema = t.Object(
  {
    VoiceConnectorId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Priority: t.Intersect([VoiceConnectorItemPrioritySchema, t.Unknown()]),
  },
  {
    description:
      'For Amazon Chime Voice Connector groups, the Amazon Chime Voice Connectors to which to route inbound calls. Includes priority configuration settings. Limit: 3 <code>VoiceConnectorItems</code> per Amazon Chime Voice Connector group.',
  },
)

export const VoiceConnectorItemListSchema = t.Array(VoiceConnectorItemSchema)

export const VoiceConnectorGroupSchema = t.Object(
  {
    VoiceConnectorGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([VoiceConnectorGroupNameSchema, t.Unknown()])),
    VoiceConnectorItems: t.Optional(t.Intersect([VoiceConnectorItemListSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    VoiceConnectorGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Chime Voice Connector group configuration, including associated Amazon Chime Voice Connectors. You can include Amazon Chime Voice Connectors from different AWS Regions in your group. This creates a fault tolerant mechanism for fallback in case of availability events.',
  },
)

export const CreateVoiceConnectorGroupResponseSchema = t.Object({
  VoiceConnectorGroup: t.Optional(t.Intersect([VoiceConnectorGroupSchema, t.Unknown()])),
})

export const DeleteAccountResponseSchema = t.Object({})

export const UnprocessableEntityExceptionSchema = t.Unknown()

export const NonEmptyResourceNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 256,
})

export const MetadataSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const TimestampSchema = t.Date()

export const AppInstanceSchema = t.Object(
  {
    AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyResourceNameSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The details of an <code>AppInstance</code>, an instance of an Amazon Chime SDK messaging application.',
  },
)

export const DescribeAppInstanceResponseSchema = t.Object({
  AppInstance: t.Optional(t.Intersect([AppInstanceSchema, t.Unknown()])),
})

export const AppInstanceAdminSchema = t.Object(
  {
    Admin: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of an <code>AppInstanceAdmin</code>.' },
)

export const DescribeAppInstanceAdminResponseSchema = t.Object({
  AppInstanceAdmin: t.Optional(t.Intersect([AppInstanceAdminSchema, t.Unknown()])),
})

export const UserNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })

export const AppInstanceUserSchema = t.Object(
  {
    AppInstanceUserArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of an <code>AppInstanceUser</code>.' },
)

export const DescribeAppInstanceUserResponseSchema = t.Object({
  AppInstanceUser: t.Optional(t.Intersect([AppInstanceUserSchema, t.Unknown()])),
})

export const ChannelModeSchema = t.UnionEnum(['UNRESTRICTED', 'RESTRICTED'], { default: undefined })

export const ChannelPrivacySchema = t.UnionEnum(['PUBLIC', 'PRIVATE'], { default: undefined })

export const ChannelSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyResourceNameSchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ChannelModeSchema, t.Unknown()])),
    Privacy: t.Optional(t.Intersect([ChannelPrivacySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastMessageTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of a channel.' },
)

export const DescribeChannelResponseSchema = t.Object({
  Channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
})

export const ChannelBanSchema = t.Object(
  {
    Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  },
  { description: 'The details of a channel ban.' },
)

export const DescribeChannelBanResponseSchema = t.Object({
  ChannelBan: t.Optional(t.Intersect([ChannelBanSchema, t.Unknown()])),
})

export const ChannelMembershipSchema = t.Object(
  {
    InvitedBy: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChannelMembershipTypeSchema, t.Unknown()])),
    Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details of a channel member.' },
)

export const DescribeChannelMembershipResponseSchema = t.Object({
  ChannelMembership: t.Optional(t.Intersect([ChannelMembershipSchema, t.Unknown()])),
})

export const ChannelSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyResourceNameSchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ChannelModeSchema, t.Unknown()])),
    Privacy: t.Optional(t.Intersect([ChannelPrivacySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    LastMessageTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary of the details of a <code>Channel</code>.' },
)

export const AppInstanceUserMembershipSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChannelMembershipTypeSchema, t.Unknown()])),
    ReadMarkerTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary of the membership details of an <code>AppInstanceUser</code>.' },
)

export const ChannelMembershipForAppInstanceUserSummarySchema = t.Object(
  {
    ChannelSummary: t.Optional(t.Intersect([ChannelSummarySchema, t.Unknown()])),
    AppInstanceUserMembershipSummary: t.Optional(
      t.Intersect([AppInstanceUserMembershipSummarySchema, t.Unknown()]),
    ),
  },
  { description: 'Summary of the channel membership details of an <code>AppInstanceUser</code>.' },
)

export const DescribeChannelMembershipForAppInstanceUserResponseSchema = t.Object({
  ChannelMembership: t.Optional(
    t.Intersect([ChannelMembershipForAppInstanceUserSummarySchema, t.Unknown()]),
  ),
})

export const ChannelModeratedByAppInstanceUserSummarySchema = t.Object(
  { ChannelSummary: t.Optional(t.Intersect([ChannelSummarySchema, t.Unknown()])) },
  { description: 'Summary of the details of a moderated channel.' },
)

export const DescribeChannelModeratedByAppInstanceUserResponseSchema = t.Object({
  Channel: t.Optional(t.Intersect([ChannelModeratedByAppInstanceUserSummarySchema, t.Unknown()])),
})

export const ChannelModeratorSchema = t.Object(
  {
    Moderator: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  },
  { description: 'The details of a channel moderator.' },
)

export const DescribeChannelModeratorResponseSchema = t.Object({
  ChannelModerator: t.Optional(t.Intersect([ChannelModeratorSchema, t.Unknown()])),
})

export const DisassociatePhoneNumberFromUserResponseSchema = t.Object({})

export const DisassociatePhoneNumbersFromVoiceConnectorResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseSchema = t.Object({
  PhoneNumberErrors: t.Optional(t.Intersect([PhoneNumberErrorListSchema, t.Unknown()])),
})

export const DisassociateSigninDelegateGroupsFromAccountResponseSchema = t.Object({})

export const GetAccountResponseSchema = t.Object({
  Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
})

export const AccountSettingsSchema = t.Object(
  {
    DisableRemoteControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableDialOut: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Settings related to the Amazon Chime account. This includes settings that start or stop remote control of shared screens, or start or stop the dial-out option in the Amazon Chime web application. For more information about these settings, see <a href="https://docs.aws.amazon.com/chime/latest/ag/policies.html">Use the Policies Page</a> in the <i>Amazon Chime Administration Guide</i>.',
  },
)

export const GetAccountSettingsResponseSchema = t.Object({
  AccountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])),
})

export const RetentionDaysSchema = t.Integer({ minimum: 1, maximum: 5475 })

export const ChannelRetentionSettingsSchema = t.Object(
  { RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])) },
  { description: 'The details of the retention settings for a channel.' },
)

export const AppInstanceRetentionSettingsSchema = t.Object(
  {
    ChannelRetentionSettings: t.Optional(
      t.Intersect([ChannelRetentionSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'The details of the data-retention settings for an <code>AppInstance</code>.' },
)

export const GetAppInstanceRetentionSettingsResponseSchema = t.Object({
  AppInstanceRetentionSettings: t.Optional(
    t.Intersect([AppInstanceRetentionSettingsSchema, t.Unknown()]),
  ),
  InitiateDeletionTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const AppInstanceDataTypeSchema = t.UnionEnum(['Channel', 'ChannelMessage'], {
  default: undefined,
})

export const AppInstanceStreamingConfigurationSchema = t.Object(
  {
    AppInstanceDataType: t.Intersect([AppInstanceDataTypeSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'The details of the streaming configuration of an <code>AppInstance</code>.' },
)

export const AppInstanceStreamingConfigurationListSchema = t.Array(
  AppInstanceStreamingConfigurationSchema,
  { minItems: 1, maxItems: 2 },
)

export const GetAppInstanceStreamingConfigurationsResponseSchema = t.Object({
  AppInstanceStreamingConfigurations: t.Optional(
    t.Intersect([AppInstanceStreamingConfigurationListSchema, t.Unknown()]),
  ),
})

export const GetAttendeeResponseSchema = t.Object({
  Attendee: t.Optional(t.Intersect([AttendeeSchema, t.Unknown()])),
})

export const GetBotResponseSchema = t.Object({
  Bot: t.Optional(t.Intersect([BotSchema, t.Unknown()])),
})

export const MessageIdSchema = t.String({ pattern: '[-_a-zA-Z0-9]*', minLength: 1, maxLength: 128 })

export const ContentSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 4096 })

export const ChannelMessageTypeSchema = t.UnionEnum(['STANDARD', 'CONTROL'], { default: undefined })

export const NonNullableBooleanSchema = t.Boolean()

export const ChannelMessagePersistenceTypeSchema = t.UnionEnum(['PERSISTENT', 'NON_PERSISTENT'], {
  default: undefined,
})

export const ChannelMessageSchema = t.Object(
  {
    ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChannelMessageTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastEditedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Sender: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    Redacted: t.Optional(t.Intersect([NonNullableBooleanSchema, t.Unknown()])),
    Persistence: t.Optional(t.Intersect([ChannelMessagePersistenceTypeSchema, t.Unknown()])),
  },
  { description: 'The details of a message in a channel.' },
)

export const GetChannelMessageResponseSchema = t.Object({
  ChannelMessage: t.Optional(t.Intersect([ChannelMessageSchema, t.Unknown()])),
})

export const EventsConfigurationSchema = t.Object(
  {
    BotId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutboundEventsHTTPSEndpoint: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    LambdaFunctionArn: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that allows a bot to receive outgoing events. Can be either an HTTPS endpoint or a Lambda function ARN.',
  },
)

export const GetEventsConfigurationResponseSchema = t.Object({
  EventsConfiguration: t.Optional(t.Intersect([EventsConfigurationSchema, t.Unknown()])),
})

export const BusinessCallingSettingsSchema = t.Object(
  { CdrBucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "The Amazon Chime Business Calling settings for the administrator's AWS account. Includes any Amazon S3 buckets designated for storing call detail records.",
  },
)

export const VoiceConnectorSettingsSchema = t.Object(
  { CdrBucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The Amazon Chime Voice Connector settings. Includes any Amazon S3 buckets designated for storing call detail records.',
  },
)

export const GetGlobalSettingsResponseSchema = t.Object({
  BusinessCalling: t.Optional(t.Intersect([BusinessCallingSettingsSchema, t.Unknown()])),
  VoiceConnector: t.Optional(t.Intersect([VoiceConnectorSettingsSchema, t.Unknown()])),
})

export const GetMediaCapturePipelineResponseSchema = t.Object({
  MediaCapturePipeline: t.Optional(t.Intersect([MediaCapturePipelineSchema, t.Unknown()])),
})

export const GetMeetingResponseSchema = t.Object({
  Meeting: t.Optional(t.Intersect([MeetingSchema, t.Unknown()])),
})

export const UrlTypeSchema = t.String({ maxLength: 4096 })

export const MessagingSessionEndpointSchema = t.Object(
  { Url: t.Optional(t.Intersect([UrlTypeSchema, t.Unknown()])) },
  { description: 'The websocket endpoint used to connect to Amazon Chime SDK messaging.' },
)

export const GetMessagingSessionEndpointResponseSchema = t.Object({
  Endpoint: t.Optional(t.Intersect([MessagingSessionEndpointSchema, t.Unknown()])),
})

export const Alpha2CountryCodeSchema = t.String({ pattern: '[A-Z]{2}' })

export const PhoneNumberTypeSchema = t.UnionEnum(['Local', 'TollFree'], { default: undefined })

export const PhoneNumberStatusSchema = t.UnionEnum(
  [
    'AcquireInProgress',
    'AcquireFailed',
    'Unassigned',
    'Assigned',
    'ReleaseInProgress',
    'DeleteInProgress',
    'ReleaseFailed',
    'DeleteFailed',
  ],
  { default: undefined },
)

export const PhoneNumberCapabilitiesSchema = t.Object(
  {
    InboundCall: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    OutboundCall: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    InboundSMS: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    OutboundSMS: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    InboundMMS: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    OutboundMMS: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The phone number capabilities for Amazon Chime Business Calling phone numbers, such as enabled inbound and outbound calling and text messaging.',
  },
)

export const PhoneNumberAssociationNameSchema = t.UnionEnum(
  ['AccountId', 'UserId', 'VoiceConnectorId', 'VoiceConnectorGroupId', 'SipRuleId'],
  { default: undefined },
)

export const PhoneNumberAssociationSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PhoneNumberAssociationNameSchema, t.Unknown()])),
    AssociatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The phone number associations, such as Amazon Chime account ID, Amazon Chime user ID, Amazon Chime Voice Connector ID, or Amazon Chime Voice Connector group ID.',
  },
)

export const PhoneNumberAssociationListSchema = t.Array(PhoneNumberAssociationSchema)

export const CallingNameStatusSchema = t.UnionEnum(
  ['Unassigned', 'UpdateInProgress', 'UpdateSucceeded', 'UpdateFailed'],
  { default: undefined },
)

export const PhoneNumberSchema = t.Object(
  {
    PhoneNumberId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    E164PhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([Alpha2CountryCodeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PhoneNumberTypeSchema, t.Unknown()])),
    ProductType: t.Optional(t.Intersect([PhoneNumberProductTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PhoneNumberStatusSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([PhoneNumberCapabilitiesSchema, t.Unknown()])),
    Associations: t.Optional(t.Intersect([PhoneNumberAssociationListSchema, t.Unknown()])),
    CallingName: t.Optional(t.Intersect([CallingNameSchema, t.Unknown()])),
    CallingNameStatus: t.Optional(t.Intersect([CallingNameStatusSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    UpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    DeletionTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A phone number used for Amazon Chime Business Calling or an Amazon Chime Voice Connector.',
  },
)

export const GetPhoneNumberResponseSchema = t.Object({
  PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
})

export const GetPhoneNumberOrderResponseSchema = t.Object({
  PhoneNumberOrder: t.Optional(t.Intersect([PhoneNumberOrderSchema, t.Unknown()])),
})

export const GetPhoneNumberSettingsResponseSchema = t.Object({
  CallingName: t.Optional(t.Intersect([CallingNameSchema, t.Unknown()])),
  CallingNameUpdatedTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
})

export const GetProxySessionResponseSchema = t.Object({
  ProxySession: t.Optional(t.Intersect([ProxySessionSchema, t.Unknown()])),
})

export const RoomRetentionSettingsSchema = t.Object(
  { RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])) },
  {
    description:
      'The retention settings that determine how long to retain chat-room messages for an Amazon Chime Enterprise account.',
  },
)

export const ConversationRetentionSettingsSchema = t.Object(
  { RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])) },
  {
    description:
      'The retention settings that determine how long to retain conversation messages for an Amazon Chime Enterprise account.',
  },
)

export const RetentionSettingsSchema = t.Object(
  {
    RoomRetentionSettings: t.Optional(t.Intersect([RoomRetentionSettingsSchema, t.Unknown()])),
    ConversationRetentionSettings: t.Optional(
      t.Intersect([ConversationRetentionSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The retention settings for an Amazon Chime Enterprise account that determine how long to retain items such as chat-room messages and chat-conversation messages.',
  },
)

export const GetRetentionSettingsResponseSchema = t.Object({
  RetentionSettings: t.Optional(t.Intersect([RetentionSettingsSchema, t.Unknown()])),
  InitiateDeletionTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
})

export const GetRoomResponseSchema = t.Object({
  Room: t.Optional(t.Intersect([RoomSchema, t.Unknown()])),
})

export const GetSipMediaApplicationResponseSchema = t.Object({
  SipMediaApplication: t.Optional(t.Intersect([SipMediaApplicationSchema, t.Unknown()])),
})

export const SipMediaApplicationLoggingConfigurationSchema = t.Object(
  { EnableSipMediaApplicationMessageLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Logging configuration of the SIP media application.' },
)

export const GetSipMediaApplicationLoggingConfigurationResponseSchema = t.Object({
  SipMediaApplicationLoggingConfiguration: t.Optional(
    t.Intersect([SipMediaApplicationLoggingConfigurationSchema, t.Unknown()]),
  ),
})

export const GetSipRuleResponseSchema = t.Object({
  SipRule: t.Optional(t.Intersect([SipRuleSchema, t.Unknown()])),
})

export const GetUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const TelephonySettingsSchema = t.Object(
  {
    InboundCalling: t.Intersect([BooleanSchema, t.Unknown()]),
    OutboundCalling: t.Intersect([BooleanSchema, t.Unknown()]),
    SMS: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Settings that allow management of telephony permissions for an Amazon Chime user, such as inbound and outbound calling and text messaging.',
  },
)

export const UserSettingsSchema = t.Object(
  { Telephony: t.Intersect([TelephonySettingsSchema, t.Unknown()]) },
  {
    description:
      'Settings associated with an Amazon Chime user, including inbound and outbound calling and text messaging.',
  },
)

export const GetUserSettingsResponseSchema = t.Object({
  UserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
})

export const GetVoiceConnectorResponseSchema = t.Object({
  VoiceConnector: t.Optional(t.Intersect([VoiceConnectorSchema, t.Unknown()])),
})

export const DNISEmergencyCallingConfigurationSchema = t.Object(
  {
    EmergencyPhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]),
    TestPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    CallingCountry: t.Intersect([Alpha2CountryCodeSchema, t.Unknown()]),
  },
  {
    description:
      "The Dialed Number Identification Service (DNIS) emergency calling configuration details associated with an Amazon Chime Voice Connector's emergency calling configuration.",
  },
)

export const DNISEmergencyCallingConfigurationListSchema = t.Array(
  DNISEmergencyCallingConfigurationSchema,
)

export const EmergencyCallingConfigurationSchema = t.Object(
  { DNIS: t.Optional(t.Intersect([DNISEmergencyCallingConfigurationListSchema, t.Unknown()])) },
  {
    description:
      'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
  },
)

export const GetVoiceConnectorEmergencyCallingConfigurationResponseSchema = t.Object({
  EmergencyCallingConfiguration: t.Optional(
    t.Intersect([EmergencyCallingConfigurationSchema, t.Unknown()]),
  ),
})

export const GetVoiceConnectorGroupResponseSchema = t.Object({
  VoiceConnectorGroup: t.Optional(t.Intersect([VoiceConnectorGroupSchema, t.Unknown()])),
})

export const LoggingConfigurationSchema = t.Object(
  {
    EnableSIPLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableMediaMetricLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
  },
)

export const GetVoiceConnectorLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const PortSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const OriginationRouteProtocolSchema = t.UnionEnum(['TCP', 'UDP'], { default: undefined })

export const OriginationRoutePrioritySchema = t.Integer({ minimum: 1, maximum: 100 })

export const OriginationRouteWeightSchema = t.Integer({ minimum: 1, maximum: 100 })

export const OriginationRouteSchema = t.Object(
  {
    Host: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([OriginationRouteProtocolSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([OriginationRoutePrioritySchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([OriginationRouteWeightSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Origination routes define call distribution properties for your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector. Limit: Ten origination routes for each Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  },
)

export const OriginationRouteListSchema = t.Array(OriginationRouteSchema)

export const OriginationSchema = t.Object(
  {
    Routes: t.Optional(t.Intersect([OriginationRouteListSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
  },
)

export const GetVoiceConnectorOriginationResponseSchema = t.Object({
  Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StringListSchema = t.Array(StringSchema)

export const ProxySchema = t.Object(
  {
    DefaultSessionExpiryMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FallBackPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    PhoneNumberCountries: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'The proxy configuration for an Amazon Chime Voice Connector.' },
)

export const GetVoiceConnectorProxyResponseSchema = t.Object({
  Proxy: t.Optional(t.Intersect([ProxySchema, t.Unknown()])),
})

export const DataRetentionInHoursSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const NotificationTargetSchema = t.UnionEnum(['EventBridge', 'SNS', 'SQS'], {
  default: undefined,
})

export const StreamingNotificationTargetSchema = t.Object(
  { NotificationTarget: t.Intersect([NotificationTargetSchema, t.Unknown()]) },
  { description: 'The targeted recipient for a streaming configuration notification.' },
)

export const StreamingNotificationTargetListSchema = t.Array(StreamingNotificationTargetSchema, {
  minItems: 1,
  maxItems: 3,
})

export const StreamingConfigurationSchema = t.Object(
  {
    DataRetentionInHours: t.Intersect([DataRetentionInHoursSchema, t.Unknown()]),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StreamingNotificationTargets: t.Optional(
      t.Intersect([StreamingNotificationTargetListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
  },
)

export const GetVoiceConnectorStreamingConfigurationResponseSchema = t.Object({
  StreamingConfiguration: t.Optional(t.Intersect([StreamingConfigurationSchema, t.Unknown()])),
})

export const CpsLimitSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CallingRegionSchema = t.String()

export const CallingRegionListSchema = t.Array(CallingRegionSchema)

export const TerminationSchema = t.Object(
  {
    CpsLimit: t.Optional(t.Intersect([CpsLimitSchema, t.Unknown()])),
    DefaultPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    CallingRegions: t.Optional(t.Intersect([CallingRegionListSchema, t.Unknown()])),
    CidrAllowedList: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
  },
)

export const GetVoiceConnectorTerminationResponseSchema = t.Object({
  Termination: t.Optional(t.Intersect([TerminationSchema, t.Unknown()])),
})

export const TerminationHealthSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The termination health details, including the source IP address and timestamp of the last successful SIP <code>OPTIONS</code> message from your SIP infrastructure.',
  },
)

export const GetVoiceConnectorTerminationHealthResponseSchema = t.Object({
  TerminationHealth: t.Optional(t.Intersect([TerminationHealthSchema, t.Unknown()])),
})

export const EmailStatusSchema = t.UnionEnum(['NotSent', 'Sent', 'Failed'], { default: undefined })

export const InviteSchema = t.Object(
  {
    InviteId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InviteStatusSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    EmailStatus: t.Optional(t.Intersect([EmailStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Invitation object returned after emailing users to invite them to join the Amazon Chime <code>Team</code> account.',
  },
)

export const InviteListSchema = t.Array(InviteSchema)

export const InviteUsersResponseSchema = t.Object({
  Invites: t.Optional(t.Intersect([InviteListSchema, t.Unknown()])),
})

export const AccountListSchema = t.Array(AccountSchema)

export const ListAccountsResponseSchema = t.Object({
  Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AppInstanceAdminSummarySchema = t.Object(
  { Admin: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])) },
  { description: 'Summary of the details of an <code>AppInstanceAdmin</code>.' },
)

export const AppInstanceAdminListSchema = t.Array(AppInstanceAdminSummarySchema)

export const NextTokenSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })

export const ListAppInstanceAdminsResponseSchema = t.Object({
  AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  AppInstanceAdmins: t.Optional(t.Intersect([AppInstanceAdminListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AppInstanceUserSummarySchema = t.Object(
  {
    AppInstanceUserArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { description: 'Summary of the details of an <code>AppInstanceUser</code>.' },
)

export const AppInstanceUserListSchema = t.Array(AppInstanceUserSummarySchema)

export const ListAppInstanceUsersResponseSchema = t.Object({
  AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  AppInstanceUsers: t.Optional(t.Intersect([AppInstanceUserListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AppInstanceSummarySchema = t.Object(
  {
    AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyResourceNameSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { description: 'Summary of the data for an <code>AppInstance</code>.' },
)

export const AppInstanceListSchema = t.Array(AppInstanceSummarySchema)

export const ListAppInstancesResponseSchema = t.Object({
  AppInstances: t.Optional(t.Intersect([AppInstanceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const ListAttendeeTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListAttendeesResponseSchema = t.Object({
  Attendees: t.Optional(t.Intersect([AttendeeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BotListSchema = t.Array(BotSchema)

export const ListBotsResponseSchema = t.Object({
  Bots: t.Optional(t.Intersect([BotListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ChannelBanSummarySchema = t.Object(
  { Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])) },
  { description: 'Summary of the details of a <code>ChannelBan</code>.' },
)

export const ChannelBanSummaryListSchema = t.Array(ChannelBanSummarySchema)

export const ListChannelBansResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ChannelBans: t.Optional(t.Intersect([ChannelBanSummaryListSchema, t.Unknown()])),
})

export const ChannelMembershipSummarySchema = t.Object(
  { Member: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])) },
  { description: 'Summary of the details of a <code>ChannelMembership</code>.' },
)

export const ChannelMembershipSummaryListSchema = t.Array(ChannelMembershipSummarySchema)

export const ListChannelMembershipsResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  ChannelMemberships: t.Optional(t.Intersect([ChannelMembershipSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ChannelMembershipForAppInstanceUserSummaryListSchema = t.Array(
  ChannelMembershipForAppInstanceUserSummarySchema,
)

export const ListChannelMembershipsForAppInstanceUserResponseSchema = t.Object({
  ChannelMemberships: t.Optional(
    t.Intersect([ChannelMembershipForAppInstanceUserSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ChannelMessageSummarySchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChannelMessageTypeSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastEditedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Sender: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    Redacted: t.Optional(t.Intersect([NonNullableBooleanSchema, t.Unknown()])),
  },
  { description: 'Summary of the messages in a <code>Channel</code>.' },
)

export const ChannelMessageSummaryListSchema = t.Array(ChannelMessageSummarySchema)

export const ListChannelMessagesResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ChannelMessages: t.Optional(t.Intersect([ChannelMessageSummaryListSchema, t.Unknown()])),
})

export const ChannelModeratorSummarySchema = t.Object(
  { Moderator: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])) },
  { description: 'Summary of the details of a <code>ChannelModerator</code>.' },
)

export const ChannelModeratorSummaryListSchema = t.Array(ChannelModeratorSummarySchema)

export const ListChannelModeratorsResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ChannelModerators: t.Optional(t.Intersect([ChannelModeratorSummaryListSchema, t.Unknown()])),
})

export const ChannelSummaryListSchema = t.Array(ChannelSummarySchema)

export const ListChannelsResponseSchema = t.Object({
  Channels: t.Optional(t.Intersect([ChannelSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ChannelModeratedByAppInstanceUserSummaryListSchema = t.Array(
  ChannelModeratedByAppInstanceUserSummarySchema,
)

export const ListChannelsModeratedByAppInstanceUserResponseSchema = t.Object({
  Channels: t.Optional(
    t.Intersect([ChannelModeratedByAppInstanceUserSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MediaCapturePipelineListSchema = t.Array(MediaCapturePipelineSchema)

export const ListMediaCapturePipelinesResponseSchema = t.Object({
  MediaCapturePipelines: t.Optional(t.Intersect([MediaCapturePipelineListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListMeetingTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const MeetingListSchema = t.Array(MeetingSchema)

export const ListMeetingsResponseSchema = t.Object({
  Meetings: t.Optional(t.Intersect([MeetingListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PhoneNumberOrderListSchema = t.Array(PhoneNumberOrderSchema)

export const ListPhoneNumberOrdersResponseSchema = t.Object({
  PhoneNumberOrders: t.Optional(t.Intersect([PhoneNumberOrderListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PhoneNumberListSchema = t.Array(PhoneNumberSchema)

export const ListPhoneNumbersResponseSchema = t.Object({
  PhoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ProxySessionsSchema = t.Array(ProxySessionSchema)

export const NextTokenStringSchema = t.String({ maxLength: 65535 })

export const ListProxySessionsResponseSchema = t.Object({
  ProxySessions: t.Optional(t.Intersect([ProxySessionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const RoomMembershipListSchema = t.Array(RoomMembershipSchema)

export const ListRoomMembershipsResponseSchema = t.Object({
  RoomMemberships: t.Optional(t.Intersect([RoomMembershipListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RoomListSchema = t.Array(RoomSchema)

export const ListRoomsResponseSchema = t.Object({
  Rooms: t.Optional(t.Intersect([RoomListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SipMediaApplicationListSchema = t.Array(SipMediaApplicationSchema)

export const ListSipMediaApplicationsResponseSchema = t.Object({
  SipMediaApplications: t.Optional(t.Intersect([SipMediaApplicationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const SipRuleListSchema = t.Array(SipRuleSchema)

export const ListSipRulesResponseSchema = t.Object({
  SipRules: t.Optional(t.Intersect([SipRuleListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const PhoneNumberTypeListSchema = t.Array(PhoneNumberTypeSchema)

export const PhoneNumberCountrySchema = t.Object(
  {
    CountryCode: t.Optional(t.Intersect([Alpha2CountryCodeSchema, t.Unknown()])),
    SupportedPhoneNumberTypes: t.Optional(t.Intersect([PhoneNumberTypeListSchema, t.Unknown()])),
  },
  { description: 'The phone number country.' },
)

export const PhoneNumberCountriesListSchema = t.Array(PhoneNumberCountrySchema)

export const ListSupportedPhoneNumberCountriesResponseSchema = t.Object({
  PhoneNumberCountries: t.Optional(t.Intersect([PhoneNumberCountriesListSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const UserListSchema = t.Array(UserSchema)

export const ListUsersResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VoiceConnectorGroupListSchema = t.Array(VoiceConnectorGroupSchema)

export const ListVoiceConnectorGroupsResponseSchema = t.Object({
  VoiceConnectorGroups: t.Optional(t.Intersect([VoiceConnectorGroupListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SensitiveStringListSchema = t.Array(SensitiveStringSchema)

export const ListVoiceConnectorTerminationCredentialsResponseSchema = t.Object({
  Usernames: t.Optional(t.Intersect([SensitiveStringListSchema, t.Unknown()])),
})

export const VoiceConnectorListSchema = t.Array(VoiceConnectorSchema)

export const ListVoiceConnectorsResponseSchema = t.Object({
  VoiceConnectors: t.Optional(t.Intersect([VoiceConnectorListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LogoutUserResponseSchema = t.Object({})

export const PutAppInstanceRetentionSettingsResponseSchema = t.Object({
  AppInstanceRetentionSettings: t.Optional(
    t.Intersect([AppInstanceRetentionSettingsSchema, t.Unknown()]),
  ),
  InitiateDeletionTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PutAppInstanceStreamingConfigurationsResponseSchema = t.Object({
  AppInstanceStreamingConfigurations: t.Optional(
    t.Intersect([AppInstanceStreamingConfigurationListSchema, t.Unknown()]),
  ),
})

export const PutEventsConfigurationResponseSchema = t.Object({
  EventsConfiguration: t.Optional(t.Intersect([EventsConfigurationSchema, t.Unknown()])),
})

export const PutRetentionSettingsResponseSchema = t.Object({
  RetentionSettings: t.Optional(t.Intersect([RetentionSettingsSchema, t.Unknown()])),
  InitiateDeletionTimestamp: t.Optional(t.Intersect([Iso8601TimestampSchema, t.Unknown()])),
})

export const PutSipMediaApplicationLoggingConfigurationResponseSchema = t.Object({
  SipMediaApplicationLoggingConfiguration: t.Optional(
    t.Intersect([SipMediaApplicationLoggingConfigurationSchema, t.Unknown()]),
  ),
})

export const PutVoiceConnectorEmergencyCallingConfigurationResponseSchema = t.Object({
  EmergencyCallingConfiguration: t.Optional(
    t.Intersect([EmergencyCallingConfigurationSchema, t.Unknown()]),
  ),
})

export const PutVoiceConnectorLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const PutVoiceConnectorOriginationResponseSchema = t.Object({
  Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
})

export const PutVoiceConnectorProxyResponseSchema = t.Object({
  Proxy: t.Optional(t.Intersect([ProxySchema, t.Unknown()])),
})

export const PutVoiceConnectorStreamingConfigurationResponseSchema = t.Object({
  StreamingConfiguration: t.Optional(t.Intersect([StreamingConfigurationSchema, t.Unknown()])),
})

export const PutVoiceConnectorTerminationResponseSchema = t.Object({
  Termination: t.Optional(t.Intersect([TerminationSchema, t.Unknown()])),
})

export const CredentialSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'The SIP credentials used to authenticate requests to your Amazon Chime Voice Connector.',
  },
)

export const RedactChannelMessageResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
})

export const RedactConversationMessageResponseSchema = t.Object({})

export const RedactRoomMessageResponseSchema = t.Object({})

export const RegenerateSecurityTokenResponseSchema = t.Object({
  Bot: t.Optional(t.Intersect([BotSchema, t.Unknown()])),
})

export const ResetPersonalPINResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const RestorePhoneNumberResponseSchema = t.Object({
  PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
})

export const E164PhoneNumberListSchema = t.Array(E164PhoneNumberSchema)

export const SearchAvailablePhoneNumbersResponseSchema = t.Object({
  E164PhoneNumbers: t.Optional(t.Intersect([E164PhoneNumberListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SendChannelMessageResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
})

export const StartMeetingTranscriptionResponseSchema = t.Object({})

export const TranscribeLanguageCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TranscribeVocabularyFilterMethodSchema = t.UnionEnum(['remove', 'mask', 'tag'], {
  default: undefined,
})

export const TranscribeRegionSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TranscribePartialResultsStabilitySchema = t.UnionEnum(['low', 'medium', 'high'], {
  default: undefined,
})

export const TranscribeContentIdentificationTypeSchema = t.Literal('PII')

export const TranscribeContentRedactionTypeSchema = t.Literal('PII')

export const TranscribePiiEntityTypesSchema = t.String({
  pattern: '^[A-Z_, ]+',
  minLength: 1,
  maxLength: 300,
})

export const TranscribeLanguageModelNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const TranscribeLanguageOptionsSchema = t.String({
  pattern: '^[a-zA-Z-,]+',
  minLength: 1,
  maxLength: 200,
})

export const TranscribeVocabularyNamesOrFilterNamesStringSchema = t.String({
  pattern: '^[a-zA-Z0-9,-._]+',
  minLength: 1,
  maxLength: 3000,
})

export const EngineTranscribeSettingsSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([TranscribeLanguageCodeSchema, t.Unknown()])),
    VocabularyFilterMethod: t.Optional(
      t.Intersect([TranscribeVocabularyFilterMethodSchema, t.Unknown()]),
    ),
    VocabularyFilterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VocabularyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([TranscribeRegionSchema, t.Unknown()])),
    EnablePartialResultsStabilization: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PartialResultsStability: t.Optional(
      t.Intersect([TranscribePartialResultsStabilitySchema, t.Unknown()]),
    ),
    ContentIdentificationType: t.Optional(
      t.Intersect([TranscribeContentIdentificationTypeSchema, t.Unknown()]),
    ),
    ContentRedactionType: t.Optional(
      t.Intersect([TranscribeContentRedactionTypeSchema, t.Unknown()]),
    ),
    PiiEntityTypes: t.Optional(t.Intersect([TranscribePiiEntityTypesSchema, t.Unknown()])),
    LanguageModelName: t.Optional(t.Intersect([TranscribeLanguageModelNameSchema, t.Unknown()])),
    IdentifyLanguage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LanguageOptions: t.Optional(t.Intersect([TranscribeLanguageOptionsSchema, t.Unknown()])),
    PreferredLanguage: t.Optional(t.Intersect([TranscribeLanguageCodeSchema, t.Unknown()])),
    VocabularyNames: t.Optional(
      t.Intersect([TranscribeVocabularyNamesOrFilterNamesStringSchema, t.Unknown()]),
    ),
    VocabularyFilterNames: t.Optional(
      t.Intersect([TranscribeVocabularyNamesOrFilterNamesStringSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Settings specific for Amazon Transcribe as the live transcription engine.</p> <p>If you specify an invalid combination of parameters, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p>',
  },
)

export const TranscribeMedicalLanguageCodeSchema = t.Literal('en-US')

export const TranscribeMedicalSpecialtySchema = t.UnionEnum(
  ['PRIMARYCARE', 'CARDIOLOGY', 'NEUROLOGY', 'ONCOLOGY', 'RADIOLOGY', 'UROLOGY'],
  { default: undefined },
)

export const TranscribeMedicalTypeSchema = t.UnionEnum(['CONVERSATION', 'DICTATION'], {
  default: undefined,
})

export const TranscribeMedicalRegionSchema = t.UnionEnum(
  ['us-east-1', 'us-east-2', 'us-west-2', 'ap-southeast-2', 'ca-central-1', 'eu-west-1', 'auto'],
  { default: undefined },
)

export const TranscribeMedicalContentIdentificationTypeSchema = t.Literal('PHI')

export const EngineTranscribeMedicalSettingsSchema = t.Object(
  {
    LanguageCode: t.Intersect([TranscribeMedicalLanguageCodeSchema, t.Unknown()]),
    Specialty: t.Intersect([TranscribeMedicalSpecialtySchema, t.Unknown()]),
    Type: t.Intersect([TranscribeMedicalTypeSchema, t.Unknown()]),
    VocabularyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([TranscribeMedicalRegionSchema, t.Unknown()])),
    ContentIdentificationType: t.Optional(
      t.Intersect([TranscribeMedicalContentIdentificationTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Settings specific to the Amazon Transcribe Medical engine.' },
)

export const StopMeetingTranscriptionResponseSchema = t.Object({})

export const UpdateAccountResponseSchema = t.Object({
  Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
})

export const UpdateAccountSettingsResponseSchema = t.Object({})

export const UpdateAppInstanceResponseSchema = t.Object({
  AppInstanceArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const UpdateAppInstanceUserResponseSchema = t.Object({
  AppInstanceUserArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const UpdateBotResponseSchema = t.Object({
  Bot: t.Optional(t.Intersect([BotSchema, t.Unknown()])),
})

export const UpdateChannelResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const UpdateChannelMessageResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
  MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
})

export const UpdateChannelReadMarkerResponseSchema = t.Object({
  ChannelArn: t.Optional(t.Intersect([ChimeArnSchema, t.Unknown()])),
})

export const UpdatePhoneNumberResponseSchema = t.Object({
  PhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
})

export const UpdateProxySessionResponseSchema = t.Object({
  ProxySession: t.Optional(t.Intersect([ProxySessionSchema, t.Unknown()])),
})

export const UpdateRoomResponseSchema = t.Object({
  Room: t.Optional(t.Intersect([RoomSchema, t.Unknown()])),
})

export const UpdateRoomMembershipResponseSchema = t.Object({
  RoomMembership: t.Optional(t.Intersect([RoomMembershipSchema, t.Unknown()])),
})

export const UpdateSipMediaApplicationResponseSchema = t.Object({
  SipMediaApplication: t.Optional(t.Intersect([SipMediaApplicationSchema, t.Unknown()])),
})

export const UpdateSipMediaApplicationCallResponseSchema = t.Object({
  SipMediaApplicationCall: t.Optional(t.Intersect([SipMediaApplicationCallSchema, t.Unknown()])),
})

export const UpdateSipRuleResponseSchema = t.Object({
  SipRule: t.Optional(t.Intersect([SipRuleSchema, t.Unknown()])),
})

export const UpdateUserResponseSchema = t.Object({
  User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
})

export const UpdateVoiceConnectorResponseSchema = t.Object({
  VoiceConnector: t.Optional(t.Intersect([VoiceConnectorSchema, t.Unknown()])),
})

export const UpdateVoiceConnectorGroupResponseSchema = t.Object({
  VoiceConnectorGroup: t.Optional(t.Intersect([VoiceConnectorGroupSchema, t.Unknown()])),
})

export const ValidationResultSchema = t.Integer({ minimum: 0, maximum: 2 })

export const SensitiveNonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const AddressSchema = t.Object(
  {
    streetName: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    streetSuffix: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    postDirectional: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    preDirectional: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    streetNumber: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    city: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    postalCode: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    postalCodePlus4: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    country: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A validated address.' },
)

export const CandidateAddressSchema = t.Object(
  {
    streetInfo: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    streetNumber: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    city: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    postalCode: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    postalCodePlus4: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    country: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A suggested address.' },
)

export const CandidateAddressListSchema = t.Array(CandidateAddressSchema)

export const ValidateE911AddressResponseSchema = t.Object({
  ValidationResult: t.Optional(t.Intersect([ValidationResultSchema, t.Unknown()])),
  AddressExternalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
  CandidateAddressList: t.Optional(t.Intersect([CandidateAddressListSchema, t.Unknown()])),
})

export const AccountNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })

export const AssociatePhoneNumberWithUserRequestSchema = t.Object(
  { E164PhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]) },
  { title: 'AssociatePhoneNumberWithUserRequest' },
)

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequestSchema = t.Object(
  {
    E164PhoneNumbers: t.Intersect([E164PhoneNumberListSchema, t.Unknown()]),
    ForceAssociate: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'AssociatePhoneNumbersWithVoiceConnectorGroupRequest' },
)

export const AssociatePhoneNumbersWithVoiceConnectorRequestSchema = t.Object(
  {
    E164PhoneNumbers: t.Intersect([E164PhoneNumberListSchema, t.Unknown()]),
    ForceAssociate: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'AssociatePhoneNumbersWithVoiceConnectorRequest' },
)

export const AssociateSigninDelegateGroupsWithAccountRequestSchema = t.Object(
  { SigninDelegateGroups: t.Intersect([SigninDelegateGroupListSchema, t.Unknown()]) },
  { title: 'AssociateSigninDelegateGroupsWithAccountRequest' },
)

export const AttendeeTagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 10 })

export const CreateAttendeeRequestItemListSchema = t.Array(CreateAttendeeRequestItemSchema)

export const BatchCreateAttendeeRequestSchema = t.Object(
  { Attendees: t.Intersect([CreateAttendeeRequestItemListSchema, t.Unknown()]) },
  { title: 'BatchCreateAttendeeRequest' },
)

export const MemberArnsSchema = t.Array(ChimeArnSchema, { minItems: 1, maxItems: 100 })

export const BatchCreateChannelMembershipRequestSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChannelMembershipTypeSchema, t.Unknown()])),
    MemberArns: t.Intersect([MemberArnsSchema, t.Unknown()]),
  },
  { title: 'BatchCreateChannelMembershipRequest' },
)

export const MembershipItemListSchema = t.Array(MembershipItemSchema, { maxItems: 50 })

export const BatchCreateRoomMembershipRequestSchema = t.Object(
  { MembershipItemList: t.Intersect([MembershipItemListSchema, t.Unknown()]) },
  { title: 'BatchCreateRoomMembershipRequest' },
)

export const NonEmptyStringListSchema = t.Array(StringSchema, { minItems: 1 })

export const BatchDeletePhoneNumberRequestSchema = t.Object(
  { PhoneNumberIds: t.Intersect([NonEmptyStringListSchema, t.Unknown()]) },
  { title: 'BatchDeletePhoneNumberRequest' },
)

export const UserIdListSchema = t.Array(NonEmptyStringSchema, { maxItems: 50 })

export const BatchSuspendUserRequestSchema = t.Object(
  { UserIdList: t.Intersect([UserIdListSchema, t.Unknown()]) },
  { title: 'BatchSuspendUserRequest' },
)

export const BatchUnsuspendUserRequestSchema = t.Object(
  { UserIdList: t.Intersect([UserIdListSchema, t.Unknown()]) },
  { title: 'BatchUnsuspendUserRequest' },
)

export const UpdatePhoneNumberRequestItemListSchema = t.Array(UpdatePhoneNumberRequestItemSchema)

export const BatchUpdatePhoneNumberRequestSchema = t.Object(
  {
    UpdatePhoneNumberRequestItems: t.Intersect([
      UpdatePhoneNumberRequestItemListSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchUpdatePhoneNumberRequest' },
)

export const UpdateUserRequestItemListSchema = t.Array(UpdateUserRequestItemSchema, {
  maxItems: 20,
})

export const BatchUpdateUserRequestSchema = t.Object(
  { UpdateUserRequestItems: t.Intersect([UpdateUserRequestItemListSchema, t.Unknown()]) },
  { title: 'BatchUpdateUserRequest' },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '[-_a-zA-Z0-9]*',
  minLength: 2,
  maxLength: 64,
})

export const CountryListSchema = t.Array(CountrySchema, { minItems: 1, maxItems: 100 })

export const CreateAccountRequestSchema = t.Object(
  { Name: t.Intersect([AccountNameSchema, t.Unknown()]) },
  { title: 'CreateAccountRequest' },
)

export const CreateAppInstanceAdminRequestSchema = t.Object(
  { AppInstanceAdminArn: t.Intersect([ChimeArnSchema, t.Unknown()]) },
  { title: 'CreateAppInstanceAdminRequest' },
)

export const CreateAppInstanceRequestSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyResourceNameSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAppInstanceRequest' },
)

export const UserIdSchema = t.String({
  pattern: '[A-Za-z0-9]([A-Za-z0-9\\:\\-\\_\\.\\@]{0,62}[A-Za-z0-9])?',
  minLength: 1,
  maxLength: 64,
})

export const CreateAppInstanceUserRequestSchema = t.Object(
  {
    AppInstanceArn: t.Intersect([ChimeArnSchema, t.Unknown()]),
    AppInstanceUserId: t.Intersect([UserIdSchema, t.Unknown()]),
    Name: t.Intersect([UserNameSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAppInstanceUserRequest' },
)

export const CreateAttendeeRequestSchema = t.Object(
  {
    ExternalUserId: t.Intersect([ExternalUserIdTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([AttendeeTagListSchema, t.Unknown()])),
  },
  { title: 'CreateAttendeeRequest' },
)

export const CreateBotRequestSchema = t.Object(
  {
    DisplayName: t.Intersect([SensitiveStringSchema, t.Unknown()]),
    Domain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'CreateBotRequest' },
)

export const CreateChannelBanRequestSchema = t.Object(
  { MemberArn: t.Intersect([ChimeArnSchema, t.Unknown()]) },
  { title: 'CreateChannelBanRequest' },
)

export const CreateChannelMembershipRequestSchema = t.Object(
  {
    MemberArn: t.Intersect([ChimeArnSchema, t.Unknown()]),
    Type: t.Intersect([ChannelMembershipTypeSchema, t.Unknown()]),
  },
  { title: 'CreateChannelMembershipRequest' },
)

export const CreateChannelModeratorRequestSchema = t.Object(
  { ChannelModeratorArn: t.Intersect([ChimeArnSchema, t.Unknown()]) },
  { title: 'CreateChannelModeratorRequest' },
)

export const CreateChannelRequestSchema = t.Object(
  {
    AppInstanceArn: t.Intersect([ChimeArnSchema, t.Unknown()]),
    Name: t.Intersect([NonEmptyResourceNameSchema, t.Unknown()]),
    Mode: t.Optional(t.Intersect([ChannelModeSchema, t.Unknown()])),
    Privacy: t.Optional(t.Intersect([ChannelPrivacySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest' },
)

export const CreateMediaCapturePipelineRequestSchema = t.Object(
  {
    SourceType: t.Intersect([MediaPipelineSourceTypeSchema, t.Unknown()]),
    SourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    SinkType: t.Intersect([MediaPipelineSinkTypeSchema, t.Unknown()]),
    SinkArn: t.Intersect([ArnSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    ChimeSdkMeetingConfiguration: t.Optional(
      t.Intersect([ChimeSdkMeetingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateMediaCapturePipelineRequest' },
)

export const CreateMeetingDialOutRequestSchema = t.Object(
  {
    FromPhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]),
    ToPhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]),
    JoinToken: t.Intersect([JoinTokenStringSchema, t.Unknown()]),
  },
  { title: 'CreateMeetingDialOutRequest' },
)

export const MeetingTagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const MeetingNotificationConfigurationSchema = t.Object(
  {
    SnsTopicArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SqsQueueArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
  },
)

export const CreateMeetingRequestSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    ExternalMeetingId: t.Optional(t.Intersect([ExternalMeetingIdTypeSchema, t.Unknown()])),
    MeetingHostId: t.Optional(t.Intersect([ExternalUserIdTypeSchema, t.Unknown()])),
    MediaRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MeetingTagListSchema, t.Unknown()])),
    NotificationsConfiguration: t.Optional(
      t.Intersect([MeetingNotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateMeetingRequest' },
)

export const CreateMeetingWithAttendeesRequestItemListSchema = t.Array(
  CreateAttendeeRequestItemSchema,
  { minItems: 1, maxItems: 10 },
)

export const CreateMeetingWithAttendeesRequestSchema = t.Object(
  {
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    ExternalMeetingId: t.Optional(t.Intersect([ExternalMeetingIdTypeSchema, t.Unknown()])),
    MeetingHostId: t.Optional(t.Intersect([ExternalUserIdTypeSchema, t.Unknown()])),
    MediaRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MeetingTagListSchema, t.Unknown()])),
    NotificationsConfiguration: t.Optional(
      t.Intersect([MeetingNotificationConfigurationSchema, t.Unknown()]),
    ),
    Attendees: t.Optional(
      t.Intersect([CreateMeetingWithAttendeesRequestItemListSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateMeetingWithAttendeesRequest' },
)

export const CreatePhoneNumberOrderRequestSchema = t.Object(
  {
    ProductType: t.Intersect([PhoneNumberProductTypeSchema, t.Unknown()]),
    E164PhoneNumbers: t.Intersect([E164PhoneNumberListSchema, t.Unknown()]),
  },
  { title: 'CreatePhoneNumberOrderRequest' },
)

export const ParticipantPhoneNumberListSchema = t.Array(E164PhoneNumberSchema, {
  minItems: 2,
  maxItems: 2,
})

export const ProxySessionNameStringSchema = t.String({ pattern: '^$|^[a-zA-Z0-9 ]{0,30}$' })

export const CreateProxySessionRequestSchema = t.Object(
  {
    ParticipantPhoneNumbers: t.Intersect([ParticipantPhoneNumberListSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ProxySessionNameStringSchema, t.Unknown()])),
    ExpiryMinutes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    Capabilities: t.Intersect([CapabilityListSchema, t.Unknown()]),
    NumberSelectionBehavior: t.Optional(t.Intersect([NumberSelectionBehaviorSchema, t.Unknown()])),
    GeoMatchLevel: t.Optional(t.Intersect([GeoMatchLevelSchema, t.Unknown()])),
    GeoMatchParams: t.Optional(t.Intersect([GeoMatchParamsSchema, t.Unknown()])),
  },
  { title: 'CreateProxySessionRequest' },
)

export const CreateRoomMembershipRequestSchema = t.Object(
  {
    MemberId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Role: t.Optional(t.Intersect([RoomMembershipRoleSchema, t.Unknown()])),
  },
  { title: 'CreateRoomMembershipRequest' },
)

export const CreateRoomRequestSchema = t.Object(
  {
    Name: t.Intersect([SensitiveStringSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateRoomRequest' },
)

export const SipHeadersMapSchema = t.Record(t.String(), SensitiveStringSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const CreateSipMediaApplicationCallRequestSchema = t.Object(
  {
    FromPhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]),
    ToPhoneNumber: t.Intersect([E164PhoneNumberSchema, t.Unknown()]),
    SipHeaders: t.Optional(t.Intersect([SipHeadersMapSchema, t.Unknown()])),
  },
  { title: 'CreateSipMediaApplicationCallRequest' },
)

export const CreateSipMediaApplicationRequestSchema = t.Object(
  {
    AwsRegion: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([SipMediaApplicationNameSchema, t.Unknown()]),
    Endpoints: t.Intersect([SipMediaApplicationEndpointListSchema, t.Unknown()]),
  },
  { title: 'CreateSipMediaApplicationRequest' },
)

export const CreateSipRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([SipRuleNameSchema, t.Unknown()]),
    TriggerType: t.Intersect([SipRuleTriggerTypeSchema, t.Unknown()]),
    TriggerValue: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Disabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    TargetApplications: t.Intersect([SipRuleTargetApplicationListSchema, t.Unknown()]),
  },
  { title: 'CreateSipRuleRequest' },
)

export const CreateUserRequestSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const CreateVoiceConnectorGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([VoiceConnectorGroupNameSchema, t.Unknown()]),
    VoiceConnectorItems: t.Optional(t.Intersect([VoiceConnectorItemListSchema, t.Unknown()])),
  },
  { title: 'CreateVoiceConnectorGroupRequest' },
)

export const CreateVoiceConnectorRequestSchema = t.Object(
  {
    Name: t.Intersect([VoiceConnectorNameSchema, t.Unknown()]),
    AwsRegion: t.Optional(t.Intersect([VoiceConnectorAwsRegionSchema, t.Unknown()])),
    RequireEncryption: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'CreateVoiceConnectorRequest' },
)

export const CredentialListSchema = t.Array(CredentialSchema)

export const DeleteAccountRequestSchema = t.Object({}, { title: 'DeleteAccountRequest' })

export const DeleteAppInstanceAdminRequestSchema = t.Object(
  {},
  { title: 'DeleteAppInstanceAdminRequest' },
)

export const DeleteAppInstanceRequestSchema = t.Object({}, { title: 'DeleteAppInstanceRequest' })

export const DeleteAppInstanceStreamingConfigurationsRequestSchema = t.Object(
  {},
  { title: 'DeleteAppInstanceStreamingConfigurationsRequest' },
)

export const DeleteAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'DeleteAppInstanceUserRequest' },
)

export const DeleteAttendeeRequestSchema = t.Object({}, { title: 'DeleteAttendeeRequest' })

export const DeleteChannelBanRequestSchema = t.Object({}, { title: 'DeleteChannelBanRequest' })

export const DeleteChannelMembershipRequestSchema = t.Object(
  {},
  { title: 'DeleteChannelMembershipRequest' },
)

export const DeleteChannelMessageRequestSchema = t.Object(
  {},
  { title: 'DeleteChannelMessageRequest' },
)

export const DeleteChannelModeratorRequestSchema = t.Object(
  {},
  { title: 'DeleteChannelModeratorRequest' },
)

export const DeleteChannelRequestSchema = t.Object({}, { title: 'DeleteChannelRequest' })

export const DeleteEventsConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteEventsConfigurationRequest' },
)

export const DeleteMediaCapturePipelineRequestSchema = t.Object(
  {},
  { title: 'DeleteMediaCapturePipelineRequest' },
)

export const DeleteMeetingRequestSchema = t.Object({}, { title: 'DeleteMeetingRequest' })

export const DeletePhoneNumberRequestSchema = t.Object({}, { title: 'DeletePhoneNumberRequest' })

export const DeleteProxySessionRequestSchema = t.Object({}, { title: 'DeleteProxySessionRequest' })

export const DeleteRoomMembershipRequestSchema = t.Object(
  {},
  { title: 'DeleteRoomMembershipRequest' },
)

export const DeleteRoomRequestSchema = t.Object({}, { title: 'DeleteRoomRequest' })

export const DeleteSipMediaApplicationRequestSchema = t.Object(
  {},
  { title: 'DeleteSipMediaApplicationRequest' },
)

export const DeleteSipRuleRequestSchema = t.Object({}, { title: 'DeleteSipRuleRequest' })

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export const DeleteVoiceConnectorGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorGroupRequest' },
)

export const DeleteVoiceConnectorOriginationRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorOriginationRequest' },
)

export const DeleteVoiceConnectorProxyRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorProxyRequest' },
)

export const DeleteVoiceConnectorRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorRequest' },
)

export const DeleteVoiceConnectorStreamingConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorStreamingConfigurationRequest' },
)

export const DeleteVoiceConnectorTerminationCredentialsRequestSchema = t.Object(
  { Usernames: t.Intersect([SensitiveStringListSchema, t.Unknown()]) },
  { title: 'DeleteVoiceConnectorTerminationCredentialsRequest' },
)

export const DeleteVoiceConnectorTerminationRequestSchema = t.Object(
  {},
  { title: 'DeleteVoiceConnectorTerminationRequest' },
)

export const DescribeAppInstanceAdminRequestSchema = t.Object(
  {},
  { title: 'DescribeAppInstanceAdminRequest' },
)

export const DescribeAppInstanceRequestSchema = t.Object(
  {},
  { title: 'DescribeAppInstanceRequest' },
)

export const DescribeAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'DescribeAppInstanceUserRequest' },
)

export const DescribeChannelBanRequestSchema = t.Object({}, { title: 'DescribeChannelBanRequest' })

export const DescribeChannelMembershipForAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'DescribeChannelMembershipForAppInstanceUserRequest' },
)

export const DescribeChannelMembershipRequestSchema = t.Object(
  {},
  { title: 'DescribeChannelMembershipRequest' },
)

export const DescribeChannelModeratedByAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'DescribeChannelModeratedByAppInstanceUserRequest' },
)

export const DescribeChannelModeratorRequestSchema = t.Object(
  {},
  { title: 'DescribeChannelModeratorRequest' },
)

export const DescribeChannelRequestSchema = t.Object({}, { title: 'DescribeChannelRequest' })

export const DisassociatePhoneNumberFromUserRequestSchema = t.Object(
  {},
  { title: 'DisassociatePhoneNumberFromUserRequest' },
)

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequestSchema = t.Object(
  { E164PhoneNumbers: t.Intersect([E164PhoneNumberListSchema, t.Unknown()]) },
  { title: 'DisassociatePhoneNumbersFromVoiceConnectorGroupRequest' },
)

export const DisassociatePhoneNumbersFromVoiceConnectorRequestSchema = t.Object(
  { E164PhoneNumbers: t.Intersect([E164PhoneNumberListSchema, t.Unknown()]) },
  { title: 'DisassociatePhoneNumbersFromVoiceConnectorRequest' },
)

export const DisassociateSigninDelegateGroupsFromAccountRequestSchema = t.Object(
  { GroupNames: t.Intersect([NonEmptyStringListSchema, t.Unknown()]) },
  { title: 'DisassociateSigninDelegateGroupsFromAccountRequest' },
)

export const GetAccountRequestSchema = t.Object({}, { title: 'GetAccountRequest' })

export const GetAccountSettingsRequestSchema = t.Object({}, { title: 'GetAccountSettingsRequest' })

export const GetAppInstanceRetentionSettingsRequestSchema = t.Object(
  {},
  { title: 'GetAppInstanceRetentionSettingsRequest' },
)

export const GetAppInstanceStreamingConfigurationsRequestSchema = t.Object(
  {},
  { title: 'GetAppInstanceStreamingConfigurationsRequest' },
)

export const GetAttendeeRequestSchema = t.Object({}, { title: 'GetAttendeeRequest' })

export const GetBotRequestSchema = t.Object({}, { title: 'GetBotRequest' })

export const GetChannelMessageRequestSchema = t.Object({}, { title: 'GetChannelMessageRequest' })

export const GetEventsConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetEventsConfigurationRequest' },
)

export const GetMediaCapturePipelineRequestSchema = t.Object(
  {},
  { title: 'GetMediaCapturePipelineRequest' },
)

export const GetMeetingRequestSchema = t.Object({}, { title: 'GetMeetingRequest' })

export const GetMessagingSessionEndpointRequestSchema = t.Object(
  {},
  { title: 'GetMessagingSessionEndpointRequest' },
)

export const GetPhoneNumberOrderRequestSchema = t.Object(
  {},
  { title: 'GetPhoneNumberOrderRequest' },
)

export const GetPhoneNumberRequestSchema = t.Object({}, { title: 'GetPhoneNumberRequest' })

export const GetProxySessionRequestSchema = t.Object({}, { title: 'GetProxySessionRequest' })

export const GetRetentionSettingsRequestSchema = t.Object(
  {},
  { title: 'GetRetentionSettingsRequest' },
)

export const GetRoomRequestSchema = t.Object({}, { title: 'GetRoomRequest' })

export const GetSipMediaApplicationLoggingConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetSipMediaApplicationLoggingConfigurationRequest' },
)

export const GetSipMediaApplicationRequestSchema = t.Object(
  {},
  { title: 'GetSipMediaApplicationRequest' },
)

export const GetSipRuleRequestSchema = t.Object({}, { title: 'GetSipRuleRequest' })

export const GetUserRequestSchema = t.Object({}, { title: 'GetUserRequest' })

export const GetUserSettingsRequestSchema = t.Object({}, { title: 'GetUserSettingsRequest' })

export const GetVoiceConnectorEmergencyCallingConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export const GetVoiceConnectorGroupRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorGroupRequest' },
)

export const GetVoiceConnectorLoggingConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorLoggingConfigurationRequest' },
)

export const GetVoiceConnectorOriginationRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorOriginationRequest' },
)

export const GetVoiceConnectorProxyRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorProxyRequest' },
)

export const GetVoiceConnectorRequestSchema = t.Object({}, { title: 'GetVoiceConnectorRequest' })

export const GetVoiceConnectorStreamingConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorStreamingConfigurationRequest' },
)

export const GetVoiceConnectorTerminationHealthRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorTerminationHealthRequest' },
)

export const GetVoiceConnectorTerminationRequestSchema = t.Object(
  {},
  { title: 'GetVoiceConnectorTerminationRequest' },
)

export const UserEmailListSchema = t.Array(EmailAddressSchema, { maxItems: 50 })

export const InviteUsersRequestSchema = t.Object(
  {
    UserEmailList: t.Intersect([UserEmailListSchema, t.Unknown()]),
    UserType: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
  },
  { title: 'InviteUsersRequest' },
)

export const ProfileServiceMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListAccountsRequestSchema = t.Object({}, { title: 'ListAccountsRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListAppInstanceAdminsRequestSchema = t.Object(
  {},
  { title: 'ListAppInstanceAdminsRequest' },
)

export const ListAppInstanceUsersRequestSchema = t.Object(
  {},
  { title: 'ListAppInstanceUsersRequest' },
)

export const ListAppInstancesRequestSchema = t.Object({}, { title: 'ListAppInstancesRequest' })

export const ListAttendeeTagsRequestSchema = t.Object({}, { title: 'ListAttendeeTagsRequest' })

export const ResultMaxSchema = t.Integer({ minimum: 1, maximum: 99 })

export const ListAttendeesRequestSchema = t.Object({}, { title: 'ListAttendeesRequest' })

export const ListBotsRequestSchema = t.Object({}, { title: 'ListBotsRequest' })

export const ListChannelBansRequestSchema = t.Object({}, { title: 'ListChannelBansRequest' })

export const ListChannelMembershipsForAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'ListChannelMembershipsForAppInstanceUserRequest' },
)

export const ListChannelMembershipsRequestSchema = t.Object(
  {},
  { title: 'ListChannelMembershipsRequest' },
)

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListChannelMessagesRequestSchema = t.Object(
  {},
  { title: 'ListChannelMessagesRequest' },
)

export const ListChannelModeratorsRequestSchema = t.Object(
  {},
  { title: 'ListChannelModeratorsRequest' },
)

export const ListChannelsModeratedByAppInstanceUserRequestSchema = t.Object(
  {},
  { title: 'ListChannelsModeratedByAppInstanceUserRequest' },
)

export const ListChannelsRequestSchema = t.Object({}, { title: 'ListChannelsRequest' })

export const ListMediaCapturePipelinesRequestSchema = t.Object(
  {},
  { title: 'ListMediaCapturePipelinesRequest' },
)

export const ListMeetingTagsRequestSchema = t.Object({}, { title: 'ListMeetingTagsRequest' })

export const ListMeetingsRequestSchema = t.Object({}, { title: 'ListMeetingsRequest' })

export const ListPhoneNumberOrdersRequestSchema = t.Object(
  {},
  { title: 'ListPhoneNumberOrdersRequest' },
)

export const ListPhoneNumbersRequestSchema = t.Object({}, { title: 'ListPhoneNumbersRequest' })

export const ListProxySessionsRequestSchema = t.Object({}, { title: 'ListProxySessionsRequest' })

export const ListRoomMembershipsRequestSchema = t.Object(
  {},
  { title: 'ListRoomMembershipsRequest' },
)

export const ListRoomsRequestSchema = t.Object({}, { title: 'ListRoomsRequest' })

export const ListSipMediaApplicationsRequestSchema = t.Object(
  {},
  { title: 'ListSipMediaApplicationsRequest' },
)

export const ListSipRulesRequestSchema = t.Object({}, { title: 'ListSipRulesRequest' })

export const ListSupportedPhoneNumberCountriesRequestSchema = t.Object(
  {},
  { title: 'ListSupportedPhoneNumberCountriesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListUsersRequestSchema = t.Object({}, { title: 'ListUsersRequest' })

export const ListVoiceConnectorGroupsRequestSchema = t.Object(
  {},
  { title: 'ListVoiceConnectorGroupsRequest' },
)

export const ListVoiceConnectorTerminationCredentialsRequestSchema = t.Object(
  {},
  { title: 'ListVoiceConnectorTerminationCredentialsRequest' },
)

export const ListVoiceConnectorsRequestSchema = t.Object(
  {},
  { title: 'ListVoiceConnectorsRequest' },
)

export const LogoutUserRequestSchema = t.Object({}, { title: 'LogoutUserRequest' })

export const MeetingTagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const NonEmptyContentSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1 })

export const PhoneNumberMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const PutAppInstanceRetentionSettingsRequestSchema = t.Object(
  { AppInstanceRetentionSettings: t.Intersect([AppInstanceRetentionSettingsSchema, t.Unknown()]) },
  { title: 'PutAppInstanceRetentionSettingsRequest' },
)

export const PutAppInstanceStreamingConfigurationsRequestSchema = t.Object(
  {
    AppInstanceStreamingConfigurations: t.Intersect([
      AppInstanceStreamingConfigurationListSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutAppInstanceStreamingConfigurationsRequest' },
)

export const PutEventsConfigurationRequestSchema = t.Object(
  {
    OutboundEventsHTTPSEndpoint: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    LambdaFunctionArn: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  { title: 'PutEventsConfigurationRequest' },
)

export const PutRetentionSettingsRequestSchema = t.Object(
  { RetentionSettings: t.Intersect([RetentionSettingsSchema, t.Unknown()]) },
  { title: 'PutRetentionSettingsRequest' },
)

export const PutSipMediaApplicationLoggingConfigurationRequestSchema = t.Object(
  {
    SipMediaApplicationLoggingConfiguration: t.Optional(
      t.Intersect([SipMediaApplicationLoggingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'PutSipMediaApplicationLoggingConfigurationRequest' },
)

export const PutVoiceConnectorEmergencyCallingConfigurationRequestSchema = t.Object(
  {
    EmergencyCallingConfiguration: t.Intersect([EmergencyCallingConfigurationSchema, t.Unknown()]),
  },
  { title: 'PutVoiceConnectorEmergencyCallingConfigurationRequest' },
)

export const PutVoiceConnectorLoggingConfigurationRequestSchema = t.Object(
  { LoggingConfiguration: t.Intersect([LoggingConfigurationSchema, t.Unknown()]) },
  { title: 'PutVoiceConnectorLoggingConfigurationRequest' },
)

export const PutVoiceConnectorOriginationRequestSchema = t.Object(
  { Origination: t.Intersect([OriginationSchema, t.Unknown()]) },
  { title: 'PutVoiceConnectorOriginationRequest' },
)

export const PutVoiceConnectorProxyRequestSchema = t.Object(
  {
    DefaultSessionExpiryMinutes: t.Intersect([IntegerSchema, t.Unknown()]),
    PhoneNumberPoolCountries: t.Intersect([CountryListSchema, t.Unknown()]),
    FallBackPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'PutVoiceConnectorProxyRequest' },
)

export const PutVoiceConnectorStreamingConfigurationRequestSchema = t.Object(
  { StreamingConfiguration: t.Intersect([StreamingConfigurationSchema, t.Unknown()]) },
  { title: 'PutVoiceConnectorStreamingConfigurationRequest' },
)

export const PutVoiceConnectorTerminationCredentialsRequestSchema = t.Object(
  { Credentials: t.Optional(t.Intersect([CredentialListSchema, t.Unknown()])) },
  { title: 'PutVoiceConnectorTerminationCredentialsRequest' },
)

export const PutVoiceConnectorTerminationRequestSchema = t.Object(
  { Termination: t.Intersect([TerminationSchema, t.Unknown()]) },
  { title: 'PutVoiceConnectorTerminationRequest' },
)

export const RedactChannelMessageRequestSchema = t.Object(
  {},
  { title: 'RedactChannelMessageRequest' },
)

export const RedactConversationMessageRequestSchema = t.Object(
  {},
  { title: 'RedactConversationMessageRequest' },
)

export const RedactRoomMessageRequestSchema = t.Object({}, { title: 'RedactRoomMessageRequest' })

export const RegenerateSecurityTokenRequestSchema = t.Object(
  {},
  { title: 'RegenerateSecurityTokenRequest' },
)

export const ResetPersonalPINRequestSchema = t.Object({}, { title: 'ResetPersonalPINRequest' })

export const RestorePhoneNumberRequestSchema = t.Object({}, { title: 'RestorePhoneNumberRequest' })

export const SMAUpdateCallArgumentsMapSchema = t.Record(t.String(), SensitiveStringSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const TollFreePrefixSchema = t.String({
  pattern: '^8(00|33|44|55|66|77|88)$',
  minLength: 3,
  maxLength: 3,
})

export const SearchAvailablePhoneNumbersRequestSchema = t.Object(
  {},
  { title: 'SearchAvailablePhoneNumbersRequest' },
)

export const SendChannelMessageRequestSchema = t.Object(
  {
    Content: t.Intersect([NonEmptyContentSchema, t.Unknown()]),
    Type: t.Intersect([ChannelMessageTypeSchema, t.Unknown()]),
    Persistence: t.Intersect([ChannelMessagePersistenceTypeSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'SendChannelMessageRequest' },
)

export const TranscriptionConfigurationSchema = t.Object(
  {
    EngineTranscribeSettings: t.Optional(
      t.Intersect([EngineTranscribeSettingsSchema, t.Unknown()]),
    ),
    EngineTranscribeMedicalSettings: t.Optional(
      t.Intersect([EngineTranscribeMedicalSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
  },
)

export const StartMeetingTranscriptionRequestSchema = t.Object(
  { TranscriptionConfiguration: t.Intersect([TranscriptionConfigurationSchema, t.Unknown()]) },
  { title: 'StartMeetingTranscriptionRequest' },
)

export const StopMeetingTranscriptionRequestSchema = t.Object(
  {},
  { title: 'StopMeetingTranscriptionRequest' },
)

export const TagAttendeeRequestSchema = t.Object(
  { Tags: t.Intersect([AttendeeTagListSchema, t.Unknown()]) },
  { title: 'TagAttendeeRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagMeetingRequestSchema = t.Object(
  { Tags: t.Intersect([MeetingTagListSchema, t.Unknown()]) },
  { title: 'TagMeetingRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagAttendeeRequestSchema = t.Object(
  { TagKeys: t.Intersect([AttendeeTagKeyListSchema, t.Unknown()]) },
  { title: 'UntagAttendeeRequest' },
)

export const UntagMeetingRequestSchema = t.Object(
  { TagKeys: t.Intersect([MeetingTagKeyListSchema, t.Unknown()]) },
  { title: 'UntagMeetingRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAccountRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AccountNameSchema, t.Unknown()])),
    DefaultLicense: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
  },
  { title: 'UpdateAccountRequest' },
)

export const UpdateAccountSettingsRequestSchema = t.Object(
  { AccountSettings: t.Intersect([AccountSettingsSchema, t.Unknown()]) },
  { title: 'UpdateAccountSettingsRequest' },
)

export const UpdateAppInstanceRequestSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyResourceNameSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateAppInstanceRequest' },
)

export const UpdateAppInstanceUserRequestSchema = t.Object(
  {
    Name: t.Intersect([UserNameSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateAppInstanceUserRequest' },
)

export const UpdateBotRequestSchema = t.Object(
  { Disabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])) },
  { title: 'UpdateBotRequest' },
)

export const UpdateChannelMessageRequestSchema = t.Object(
  {
    Content: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelMessageRequest' },
)

export const UpdateChannelReadMarkerRequestSchema = t.Object(
  {},
  { title: 'UpdateChannelReadMarkerRequest' },
)

export const UpdateChannelRequestSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyResourceNameSchema, t.Unknown()]),
    Mode: t.Intersect([ChannelModeSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelRequest' },
)

export const UpdateGlobalSettingsRequestSchema = t.Object(
  {
    BusinessCalling: t.Optional(t.Intersect([BusinessCallingSettingsSchema, t.Unknown()])),
    VoiceConnector: t.Optional(t.Intersect([VoiceConnectorSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdateGlobalSettingsRequest' },
)

export const UpdatePhoneNumberRequestSchema = t.Object(
  {
    ProductType: t.Optional(t.Intersect([PhoneNumberProductTypeSchema, t.Unknown()])),
    CallingName: t.Optional(t.Intersect([CallingNameSchema, t.Unknown()])),
  },
  { title: 'UpdatePhoneNumberRequest' },
)

export const UpdatePhoneNumberSettingsRequestSchema = t.Object(
  { CallingName: t.Intersect([CallingNameSchema, t.Unknown()]) },
  { title: 'UpdatePhoneNumberSettingsRequest' },
)

export const UpdateProxySessionRequestSchema = t.Object(
  {
    Capabilities: t.Intersect([CapabilityListSchema, t.Unknown()]),
    ExpiryMinutes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateProxySessionRequest' },
)

export const UpdateRoomMembershipRequestSchema = t.Object(
  { Role: t.Optional(t.Intersect([RoomMembershipRoleSchema, t.Unknown()])) },
  { title: 'UpdateRoomMembershipRequest' },
)

export const UpdateRoomRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])) },
  { title: 'UpdateRoomRequest' },
)

export const UpdateSipMediaApplicationCallRequestSchema = t.Object(
  { Arguments: t.Intersect([SMAUpdateCallArgumentsMapSchema, t.Unknown()]) },
  { title: 'UpdateSipMediaApplicationCallRequest' },
)

export const UpdateSipMediaApplicationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SipMediaApplicationNameSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([SipMediaApplicationEndpointListSchema, t.Unknown()])),
  },
  { title: 'UpdateSipMediaApplicationRequest' },
)

export const UpdateSipRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([SipRuleNameSchema, t.Unknown()]),
    Disabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    TargetApplications: t.Optional(t.Intersect([SipRuleTargetApplicationListSchema, t.Unknown()])),
  },
  { title: 'UpdateSipRuleRequest' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    LicenseType: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    AlexaForBusinessMetadata: t.Optional(
      t.Intersect([AlexaForBusinessMetadataSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateUserRequest' },
)

export const UpdateUserSettingsRequestSchema = t.Object(
  { UserSettings: t.Intersect([UserSettingsSchema, t.Unknown()]) },
  { title: 'UpdateUserSettingsRequest' },
)

export const UpdateVoiceConnectorGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([VoiceConnectorGroupNameSchema, t.Unknown()]),
    VoiceConnectorItems: t.Intersect([VoiceConnectorItemListSchema, t.Unknown()]),
  },
  { title: 'UpdateVoiceConnectorGroupRequest' },
)

export const UpdateVoiceConnectorRequestSchema = t.Object(
  {
    Name: t.Intersect([VoiceConnectorNameSchema, t.Unknown()]),
    RequireEncryption: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'UpdateVoiceConnectorRequest' },
)

export const ValidateE911AddressRequestSchema = t.Object(
  {
    AwsAccountId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    StreetNumber: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    StreetInfo: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    City: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    State: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    Country: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
    PostalCode: t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'ValidateE911AddressRequest' },
)
