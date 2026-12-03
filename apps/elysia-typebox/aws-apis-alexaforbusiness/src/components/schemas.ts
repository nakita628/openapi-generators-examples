import { t } from 'elysia'

export const ApproveSkillResponseSchema = t.Object({})

export const SkillIdSchema = t.String({
  pattern:
    '(^amzn1\\.ask\\.skill\\.[0-9a-f\\-]{1,200})|(^amzn1\\.echo-sdk-ams\\.app\\.[0-9a-f\\-]{1,200})',
})

export const ApproveSkillRequestSchema = t.Object(
  { SkillId: t.Intersect([SkillIdSchema, t.Unknown()]) },
  { title: 'ApproveSkillRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const AssociateContactWithAddressBookResponseSchema = t.Object({})

export const ArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
})

export const AssociateContactWithAddressBookRequestSchema = t.Object(
  {
    ContactArn: t.Intersect([ArnSchema, t.Unknown()]),
    AddressBookArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'AssociateContactWithAddressBookRequest' },
)

export const AssociateDeviceWithNetworkProfileResponseSchema = t.Object({})

export const AssociateDeviceWithNetworkProfileRequestSchema = t.Object(
  {
    DeviceArn: t.Intersect([ArnSchema, t.Unknown()]),
    NetworkProfileArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'AssociateDeviceWithNetworkProfileRequest' },
)

export const DeviceNotRegisteredExceptionSchema = t.Unknown()

export const AssociateDeviceWithRoomResponseSchema = t.Object({})

export const AssociateDeviceWithRoomRequestSchema = t.Object(
  {
    DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'AssociateDeviceWithRoomRequest' },
)

export const AssociateSkillGroupWithRoomResponseSchema = t.Object({})

export const AssociateSkillGroupWithRoomRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'AssociateSkillGroupWithRoomRequest' },
)

export const AssociateSkillWithSkillGroupResponseSchema = t.Object({})

export const AssociateSkillWithSkillGroupRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
  },
  { title: 'AssociateSkillWithSkillGroupRequest' },
)

export const SkillNotLinkedExceptionSchema = t.Unknown()

export const AssociateSkillWithUsersResponseSchema = t.Object({})

export const AssociateSkillWithUsersRequestSchema = t.Object(
  { SkillId: t.Intersect([SkillIdSchema, t.Unknown()]) },
  { title: 'AssociateSkillWithUsersRequest' },
)

export const CreateAddressBookResponseSchema = t.Object({
  AddressBookArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AddressBookNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const AddressBookDescriptionSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export const ClientRequestTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 10,
  maxLength: 150,
  description: 'A unique, user-specified identifier for the request that ensures idempotency.',
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A key-value pair that can be associated with a resource. ' },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateAddressBookRequestSchema = t.Object(
  {
    Name: t.Intersect([AddressBookNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([AddressBookDescriptionSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAddressBookRequest' },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const CreateBusinessReportScheduleResponseSchema = t.Object({
  ScheduleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const BusinessReportScheduleNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 64,
})

export const CustomerS3BucketNameSchema = t.String({ pattern: '[a-z0-9-\\.]{3,63}' })

export const S3KeyPrefixSchema = t.String({
  pattern: "[A-Za-z0-9!_\\-\\.\\*'()/]*",
  minLength: 0,
  maxLength: 100,
})

export const BusinessReportFormatSchema = t.UnionEnum(['CSV', 'CSV_ZIP'], { default: undefined })

export const BusinessReportIntervalSchema = t.UnionEnum(['ONE_DAY', 'ONE_WEEK', 'THIRTY_DAYS'], {
  default: undefined,
})

export const BusinessReportContentRangeSchema = t.Object(
  { Interval: t.Intersect([BusinessReportIntervalSchema, t.Unknown()]) },
  { description: 'The content range of the report.' },
)

export const DateSchema = t.String({
  pattern: '^\\d{4}\\-(0?[1-9]|1[012])\\-(0?[1-9]|[12][0-9]|3[01])$',
})

export const BusinessReportRecurrenceSchema = t.Object(
  { StartDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])) },
  { description: 'The recurrence of the reports.' },
)

export const CreateBusinessReportScheduleRequestSchema = t.Object(
  {
    ScheduleName: t.Optional(t.Intersect([BusinessReportScheduleNameSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([CustomerS3BucketNameSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    Format: t.Intersect([BusinessReportFormatSchema, t.Unknown()]),
    ContentRange: t.Intersect([BusinessReportContentRangeSchema, t.Unknown()]),
    Recurrence: t.Optional(t.Intersect([BusinessReportRecurrenceSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBusinessReportScheduleRequest' },
)

export const CreateConferenceProviderResponseSchema = t.Object({
  ConferenceProviderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ConferenceProviderNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 50,
})

export const ConferenceProviderTypeSchema = t.UnionEnum(
  [
    'CHIME',
    'BLUEJEANS',
    'FUZE',
    'GOOGLE_HANGOUTS',
    'POLYCOM',
    'RINGCENTRAL',
    'SKYPE_FOR_BUSINESS',
    'WEBEX',
    'ZOOM',
    'CUSTOM',
  ],
  { default: undefined },
)

export const EndpointSchema = t.String({ minLength: 1, maxLength: 256 })

export const CommsProtocolSchema = t.UnionEnum(['SIP', 'SIPS', 'H323'], { default: undefined })

export const IPDialInSchema = t.Object(
  {
    Endpoint: t.Intersect([EndpointSchema, t.Unknown()]),
    CommsProtocol: t.Intersect([CommsProtocolSchema, t.Unknown()]),
  },
  { description: 'The IP endpoint and protocol for calling.' },
)

export const CountryCodeSchema = t.String({ pattern: '\\d{1,3}' })

export const OutboundPhoneNumberSchema = t.String({ pattern: '\\d{10}' })

export const OneClickIdDelaySchema = t.String({ minLength: 1, maxLength: 2 })

export const OneClickPinDelaySchema = t.String({ minLength: 1, maxLength: 2 })

export const PSTNDialInSchema = t.Object(
  {
    CountryCode: t.Intersect([CountryCodeSchema, t.Unknown()]),
    PhoneNumber: t.Intersect([OutboundPhoneNumberSchema, t.Unknown()]),
    OneClickIdDelay: t.Intersect([OneClickIdDelaySchema, t.Unknown()]),
    OneClickPinDelay: t.Intersect([OneClickPinDelaySchema, t.Unknown()]),
  },
  { description: 'The information for public switched telephone network (PSTN) conferencing.' },
)

export const RequirePinSchema = t.UnionEnum(['YES', 'NO', 'OPTIONAL'], { default: undefined })

export const MeetingSettingSchema = t.Object(
  { RequirePin: t.Intersect([RequirePinSchema, t.Unknown()]) },
  {
    description:
      '<p>The values that indicate whether a pin is always required (YES), never required (NO), or OPTIONAL.</p> <ul> <li> <p>If YES, Alexa will always ask for a meeting pin.</p> </li> <li> <p>If NO, Alexa will never ask for a meeting pin.</p> </li> <li> <p>If OPTIONAL, Alexa will ask if you have a meeting pin and if the customer responds with yes, it will ask for the meeting pin.</p> </li> </ul>',
  },
)

export const CreateConferenceProviderRequestSchema = t.Object(
  {
    ConferenceProviderName: t.Intersect([ConferenceProviderNameSchema, t.Unknown()]),
    ConferenceProviderType: t.Intersect([ConferenceProviderTypeSchema, t.Unknown()]),
    IPDialIn: t.Optional(t.Intersect([IPDialInSchema, t.Unknown()])),
    PSTNDialIn: t.Optional(t.Intersect([PSTNDialInSchema, t.Unknown()])),
    MeetingSetting: t.Intersect([MeetingSettingSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateConferenceProviderRequest' },
)

export const CreateContactResponseSchema = t.Object({
  ContactArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ContactNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const RawPhoneNumberSchema = t.String({
  pattern: '^[\\+0-9\\#\\,\\(][\\+0-9\\-\\.\\/\\(\\)\\,\\#\\s]+$',
  minLength: 0,
  maxLength: 50,
})

export const PhoneNumberTypeSchema = t.UnionEnum(['MOBILE', 'WORK', 'HOME'], { default: undefined })

export const PhoneNumberSchema = t.Object(
  {
    Number: t.Intersect([RawPhoneNumberSchema, t.Unknown()]),
    Type: t.Intersect([PhoneNumberTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The phone number for the contact containing the raw number and phone number type.',
  },
)

export const PhoneNumberListSchema = t.Array(PhoneNumberSchema, { minItems: 0, maxItems: 3 })

export const SipUriSchema = t.String({
  pattern: '^sip[s]?:([^@:]+)\\@([^@]+)$',
  minLength: 1,
  maxLength: 256,
})

export const SipTypeSchema = t.Literal('WORK')

export const SipAddressSchema = t.Object(
  {
    Uri: t.Intersect([SipUriSchema, t.Unknown()]),
    Type: t.Intersect([SipTypeSchema, t.Unknown()]),
  },
  { description: 'The SIP address for the contact containing the URI and SIP address type.' },
)

export const SipAddressListSchema = t.Array(SipAddressSchema, { minItems: 0, maxItems: 1 })

export const CreateContactRequestSchema = t.Object(
  {
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    FirstName: t.Intersect([ContactNameSchema, t.Unknown()]),
    LastName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([RawPhoneNumberSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
    SipAddresses: t.Optional(t.Intersect([SipAddressListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateContactRequest' },
)

export const CreateGatewayGroupResponseSchema = t.Object({
  GatewayGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const GatewayGroupNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const GatewayGroupDescriptionSchema = t.String({ minLength: 0, maxLength: 200 })

export const CreateGatewayGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([GatewayGroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([GatewayGroupDescriptionSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGatewayGroupRequest' },
)

export const CreateNetworkProfileResponseSchema = t.Object({
  NetworkProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const NetworkProfileNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const NetworkProfileDescriptionSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 200,
})

export const NetworkSsidSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 32,
})

export const NetworkSecurityTypeSchema = t.UnionEnum(
  ['OPEN', 'WEP', 'WPA_PSK', 'WPA2_PSK', 'WPA2_ENTERPRISE'],
  { default: undefined },
)

export const NetworkEapMethodSchema = t.Literal('EAP_TLS')

export const CurrentWiFiPasswordSchema = t.String({
  pattern: '[\\x00-\\x7F]*',
  minLength: 5,
  maxLength: 128,
})

export const NextWiFiPasswordSchema = t.String({
  pattern: '(^$)|([\\x00-\\x7F]{5,})',
  minLength: 0,
  maxLength: 128,
})

export const TrustAnchorSchema = t.String({
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
})

export const TrustAnchorListSchema = t.Array(TrustAnchorSchema, { minItems: 1, maxItems: 5 })

export const CreateNetworkProfileRequestSchema = t.Object(
  {
    NetworkProfileName: t.Intersect([NetworkProfileNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NetworkProfileDescriptionSchema, t.Unknown()])),
    Ssid: t.Intersect([NetworkSsidSchema, t.Unknown()]),
    SecurityType: t.Intersect([NetworkSecurityTypeSchema, t.Unknown()]),
    EapMethod: t.Optional(t.Intersect([NetworkEapMethodSchema, t.Unknown()])),
    CurrentPassword: t.Optional(t.Intersect([CurrentWiFiPasswordSchema, t.Unknown()])),
    NextPassword: t.Optional(t.Intersect([NextWiFiPasswordSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TrustAnchors: t.Optional(t.Intersect([TrustAnchorListSchema, t.Unknown()])),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkProfileRequest' },
)

export const InvalidCertificateAuthorityExceptionSchema = t.Unknown()

export const InvalidServiceLinkedRoleStateExceptionSchema = t.Unknown()

export const CreateProfileResponseSchema = t.Object({
  ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ProfileNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const TimezoneSchema = t.String({ minLength: 1, maxLength: 100 })

export const AddressSchema = t.String({ minLength: 1, maxLength: 500 })

export const DistanceUnitSchema = t.UnionEnum(['METRIC', 'IMPERIAL'], { default: undefined })

export const TemperatureUnitSchema = t.UnionEnum(['FAHRENHEIT', 'CELSIUS'], { default: undefined })

export const WakeWordSchema = t.UnionEnum(['ALEXA', 'AMAZON', 'ECHO', 'COMPUTER'], {
  default: undefined,
})

export const DeviceLocaleSchema = t.String({ minLength: 1, maxLength: 256 })

export const BooleanSchema = t.Boolean()

export const MaxVolumeLimitSchema = t.Integer({ maximum: 9007199254740991 })

export const MinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const EndOfMeetingReminderMinutesListSchema = t.Array(MinutesSchema, {
  minItems: 1,
  maxItems: 1,
})

export const EndOfMeetingReminderTypeSchema = t.UnionEnum(
  ['ANNOUNCEMENT_TIME_CHECK', 'ANNOUNCEMENT_VARIABLE_TIME_LEFT', 'CHIME', 'KNOCK'],
  { default: undefined },
)

export const CreateEndOfMeetingReminderSchema = t.Object(
  {
    ReminderAtMinutes: t.Intersect([EndOfMeetingReminderMinutesListSchema, t.Unknown()]),
    ReminderType: t.Intersect([EndOfMeetingReminderTypeSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Creates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending.',
  },
)

export const CreateInstantBookingSchema = t.Object(
  {
    DurationInMinutes: t.Intersect([MinutesSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Creates settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  },
)

export const CreateRequireCheckInSchema = t.Object(
  {
    ReleaseAfterMinutes: t.Intersect([MinutesSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Creates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released.',
  },
)

export const CreateMeetingRoomConfigurationSchema = t.Object(
  {
    RoomUtilizationMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndOfMeetingReminder: t.Optional(CreateEndOfMeetingReminderSchema),
    InstantBooking: t.Optional(t.Intersect([CreateInstantBookingSchema, t.Unknown()])),
    RequireCheckIn: t.Optional(t.Intersect([CreateRequireCheckInSchema, t.Unknown()])),
  },
  { description: 'Creates meeting room settings of a room profile.' },
)

export const CreateProfileRequestSchema = t.Object(
  {
    ProfileName: t.Intersect([ProfileNameSchema, t.Unknown()]),
    Timezone: t.Intersect([TimezoneSchema, t.Unknown()]),
    Address: t.Intersect([AddressSchema, t.Unknown()]),
    DistanceUnit: t.Intersect([DistanceUnitSchema, t.Unknown()]),
    TemperatureUnit: t.Intersect([TemperatureUnitSchema, t.Unknown()]),
    WakeWord: t.Intersect([WakeWordSchema, t.Unknown()]),
    Locale: t.Optional(t.Intersect([DeviceLocaleSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    SetupModeDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxVolumeLimit: t.Optional(t.Intersect([MaxVolumeLimitSchema, t.Unknown()])),
    PSTNEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataRetentionOptIn: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MeetingRoomConfiguration: t.Optional(
      t.Intersect([CreateMeetingRoomConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateProfileRequest' },
)

export const CreateRoomResponseSchema = t.Object({
  RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const RoomNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const RoomDescriptionSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export const ProviderCalendarIdSchema = t.String({ minLength: 0, maxLength: 100 })

export const CreateRoomRequestSchema = t.Object(
  {
    RoomName: t.Intersect([RoomNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([RoomDescriptionSchema, t.Unknown()])),
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProviderCalendarId: t.Optional(t.Intersect([ProviderCalendarIdSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRoomRequest' },
)

export const CreateSkillGroupResponseSchema = t.Object({
  SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const SkillGroupNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const SkillGroupDescriptionSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export const CreateSkillGroupRequestSchema = t.Object(
  {
    SkillGroupName: t.Intersect([SkillGroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([SkillGroupDescriptionSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateSkillGroupRequest' },
)

export const CreateUserResponseSchema = t.Object({
  UserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UserUserIdSchema = t.String({
  pattern: '[a-zA-Z0-9@_+.-]*',
  minLength: 1,
  maxLength: 128,
})

export const UserFirstNameSchema = t.String({
  pattern: "([A-Za-z\\-' 0-9._]|\\p{IsLetter})*",
  minLength: 0,
  maxLength: 30,
})

export const UserLastNameSchema = t.String({
  pattern: "([A-Za-z\\-' 0-9._]|\\p{IsLetter})*",
  minLength: 0,
  maxLength: 30,
})

export const EmailSchema = t.String({
  pattern:
    '([0-9a-zA-Z]([+-.\\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\\w]*[0-9a-zA-Z]+)*\\.)+[a-zA-Z]{2,9})',
  minLength: 1,
  maxLength: 128,
})

export const CreateUserRequestSchema = t.Object(
  {
    UserId: t.Intersect([UserUserIdSchema, t.Unknown()]),
    FirstName: t.Optional(t.Intersect([UserFirstNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([UserLastNameSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteAddressBookResponseSchema = t.Object({})

export const DeleteAddressBookRequestSchema = t.Object(
  { AddressBookArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAddressBookRequest' },
)

export const DeleteBusinessReportScheduleResponseSchema = t.Object({})

export const DeleteBusinessReportScheduleRequestSchema = t.Object(
  { ScheduleArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteBusinessReportScheduleRequest' },
)

export const DeleteConferenceProviderResponseSchema = t.Object({})

export const DeleteConferenceProviderRequestSchema = t.Object(
  { ConferenceProviderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteConferenceProviderRequest' },
)

export const DeleteContactResponseSchema = t.Object({})

export const DeleteContactRequestSchema = t.Object(
  { ContactArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteContactRequest' },
)

export const DeleteDeviceResponseSchema = t.Object({})

export const DeleteDeviceRequestSchema = t.Object(
  { DeviceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDeviceRequest' },
)

export const DeleteDeviceUsageDataResponseSchema = t.Object({})

export const DeviceUsageTypeSchema = t.Literal('VOICE')

export const DeleteDeviceUsageDataRequestSchema = t.Object(
  {
    DeviceArn: t.Intersect([ArnSchema, t.Unknown()]),
    DeviceUsageType: t.Intersect([DeviceUsageTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteDeviceUsageDataRequest' },
)

export const DeleteGatewayGroupResponseSchema = t.Object({})

export const DeleteGatewayGroupRequestSchema = t.Object(
  { GatewayGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteGatewayGroupRequest' },
)

export const ResourceAssociatedExceptionSchema = t.Unknown()

export const DeleteNetworkProfileResponseSchema = t.Object({})

export const DeleteNetworkProfileRequestSchema = t.Object(
  { NetworkProfileArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteNetworkProfileRequest' },
)

export const DeleteProfileResponseSchema = t.Object({})

export const DeleteProfileRequestSchema = t.Object(
  { ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'DeleteProfileRequest' },
)

export const DeleteRoomResponseSchema = t.Object({})

export const DeleteRoomRequestSchema = t.Object(
  { RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'DeleteRoomRequest' },
)

export const DeleteRoomSkillParameterResponseSchema = t.Object({})

export const RoomSkillParameterKeySchema = t.String({ minLength: 1, maxLength: 256 })

export const DeleteRoomSkillParameterRequestSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
    ParameterKey: t.Intersect([RoomSkillParameterKeySchema, t.Unknown()]),
  },
  { title: 'DeleteRoomSkillParameterRequest' },
)

export const DeleteSkillAuthorizationResponseSchema = t.Object({})

export const DeleteSkillAuthorizationRequestSchema = t.Object(
  {
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'DeleteSkillAuthorizationRequest' },
)

export const DeleteSkillGroupResponseSchema = t.Object({})

export const DeleteSkillGroupRequestSchema = t.Object(
  { SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'DeleteSkillGroupRequest' },
)

export const DeleteUserResponseSchema = t.Object({})

export const EnrollmentIdSchema = t.String({ minLength: 0, maxLength: 128 })

export const DeleteUserRequestSchema = t.Object(
  {
    UserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EnrollmentId: t.Intersect([EnrollmentIdSchema, t.Unknown()]),
  },
  { title: 'DeleteUserRequest' },
)

export const DisassociateContactFromAddressBookResponseSchema = t.Object({})

export const DisassociateContactFromAddressBookRequestSchema = t.Object(
  {
    ContactArn: t.Intersect([ArnSchema, t.Unknown()]),
    AddressBookArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'DisassociateContactFromAddressBookRequest' },
)

export const DisassociateDeviceFromRoomResponseSchema = t.Object({})

export const DisassociateDeviceFromRoomRequestSchema = t.Object(
  { DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'DisassociateDeviceFromRoomRequest' },
)

export const DisassociateSkillFromSkillGroupResponseSchema = t.Object({})

export const DisassociateSkillFromSkillGroupRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateSkillFromSkillGroupRequest' },
)

export const DisassociateSkillFromUsersResponseSchema = t.Object({})

export const DisassociateSkillFromUsersRequestSchema = t.Object(
  { SkillId: t.Intersect([SkillIdSchema, t.Unknown()]) },
  { title: 'DisassociateSkillFromUsersRequest' },
)

export const DisassociateSkillGroupFromRoomResponseSchema = t.Object({})

export const DisassociateSkillGroupFromRoomRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'DisassociateSkillGroupFromRoomRequest' },
)

export const ForgetSmartHomeAppliancesResponseSchema = t.Object({})

export const ForgetSmartHomeAppliancesRequestSchema = t.Object(
  { RoomArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ForgetSmartHomeAppliancesRequest' },
)

export const AddressBookSchema = t.Object(
  {
    AddressBookArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AddressBookNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AddressBookDescriptionSchema, t.Unknown()])),
  },
  { description: 'An address book with attributes.' },
)

export const GetAddressBookResponseSchema = t.Object({
  AddressBook: t.Optional(t.Intersect([AddressBookSchema, t.Unknown()])),
})

export const GetAddressBookRequestSchema = t.Object(
  { AddressBookArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetAddressBookRequest' },
)

export const ConferencePreferenceSchema = t.Object(
  { DefaultConferenceProviderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  {
    description:
      'The default conference provider that is used if no other scheduled meetings are detected.',
  },
)

export const GetConferencePreferenceResponseSchema = t.Object({
  Preference: t.Optional(t.Intersect([ConferencePreferenceSchema, t.Unknown()])),
})

export const GetConferencePreferenceRequestSchema = t.Object(
  {},
  { title: 'GetConferencePreferenceRequest' },
)

export const ConferenceProviderSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ConferenceProviderNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConferenceProviderTypeSchema, t.Unknown()])),
    IPDialIn: t.Optional(t.Intersect([IPDialInSchema, t.Unknown()])),
    PSTNDialIn: t.Optional(t.Intersect([PSTNDialInSchema, t.Unknown()])),
    MeetingSetting: t.Optional(t.Intersect([MeetingSettingSchema, t.Unknown()])),
  },
  {
    description:
      'An entity that provides a conferencing solution. Alexa for Business acts as the voice interface and mediator that connects users to their preferred conference provider. Examples of conference providers include Amazon Chime, Zoom, Cisco, and Polycom. ',
  },
)

export const GetConferenceProviderResponseSchema = t.Object({
  ConferenceProvider: t.Optional(t.Intersect([ConferenceProviderSchema, t.Unknown()])),
})

export const GetConferenceProviderRequestSchema = t.Object(
  { ConferenceProviderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetConferenceProviderRequest' },
)

export const ContactSchema = t.Object(
  {
    ContactArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([RawPhoneNumberSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
    SipAddresses: t.Optional(t.Intersect([SipAddressListSchema, t.Unknown()])),
  },
  { description: 'A contact with attributes.' },
)

export const GetContactResponseSchema = t.Object({
  Contact: t.Optional(t.Intersect([ContactSchema, t.Unknown()])),
})

export const GetContactRequestSchema = t.Object(
  { ContactArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetContactRequest' },
)

export const DeviceSerialNumberSchema = t.String({ pattern: '[a-zA-Z0-9]{1,200}' })

export const DeviceTypeSchema = t.String({ pattern: '[a-zA-Z0-9]{1,200}' })

export const DeviceNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 2,
  maxLength: 100,
})

export const SoftwareVersionSchema = t.String()

export const MacAddressSchema = t.String()

export const DeviceStatusSchema = t.UnionEnum(
  ['READY', 'PENDING', 'WAS_OFFLINE', 'DEREGISTERED', 'FAILED'],
  { default: undefined },
)

export const FeatureSchema = t.UnionEnum(
  ['BLUETOOTH', 'VOLUME', 'NOTIFICATIONS', 'LISTS', 'SKILLS', 'NETWORK_PROFILE', 'SETTINGS', 'ALL'],
  { default: undefined },
)

export const DeviceStatusDetailCodeSchema = t.UnionEnum(
  [
    'DEVICE_SOFTWARE_UPDATE_NEEDED',
    'DEVICE_WAS_OFFLINE',
    'CREDENTIALS_ACCESS_FAILURE',
    'TLS_VERSION_MISMATCH',
    'ASSOCIATION_REJECTION',
    'AUTHENTICATION_FAILURE',
    'DHCP_FAILURE',
    'INTERNET_UNAVAILABLE',
    'DNS_FAILURE',
    'UNKNOWN_FAILURE',
    'CERTIFICATE_ISSUING_LIMIT_EXCEEDED',
    'INVALID_CERTIFICATE_AUTHORITY',
    'NETWORK_PROFILE_NOT_FOUND',
    'INVALID_PASSWORD_STATE',
    'PASSWORD_NOT_FOUND',
    'PASSWORD_MANAGER_ACCESS_DENIED',
    'CERTIFICATE_AUTHORITY_ACCESS_DENIED',
  ],
  { default: undefined },
)

export const DeviceStatusDetailSchema = t.Object(
  {
    Feature: t.Optional(t.Intersect([FeatureSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([DeviceStatusDetailCodeSchema, t.Unknown()])),
  },
  { description: 'Details of a device’s status.' },
)

export const DeviceStatusDetailsSchema = t.Array(DeviceStatusDetailSchema)

export const ConnectionStatusSchema = t.UnionEnum(['ONLINE', 'OFFLINE'], { default: undefined })

export const ConnectionStatusUpdatedTimeSchema = t.Date()

export const DeviceStatusInfoSchema = t.Object(
  {
    DeviceStatusDetails: t.Optional(t.Intersect([DeviceStatusDetailsSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    ConnectionStatusUpdatedTime: t.Optional(
      t.Intersect([ConnectionStatusUpdatedTimeSchema, t.Unknown()]),
    ),
  },
  { description: "Detailed information about a device's status." },
)

export const CertificateTimeSchema = t.Date()

export const DeviceNetworkProfileInfoSchema = t.Object(
  {
    NetworkProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CertificateExpirationTime: t.Optional(t.Intersect([CertificateTimeSchema, t.Unknown()])),
  },
  { description: "Detailed information about a device's network profile." },
)

export const DeviceSchema = t.Object(
  {
    DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DeviceSerialNumber: t.Optional(t.Intersect([DeviceSerialNumberSchema, t.Unknown()])),
    DeviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([SoftwareVersionSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([MacAddressSchema, t.Unknown()])),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DeviceStatus: t.Optional(t.Intersect([DeviceStatusSchema, t.Unknown()])),
    DeviceStatusInfo: t.Optional(t.Intersect([DeviceStatusInfoSchema, t.Unknown()])),
    NetworkProfileInfo: t.Optional(t.Intersect([DeviceNetworkProfileInfoSchema, t.Unknown()])),
  },
  { description: 'A device with attributes.' },
)

export const GetDeviceResponseSchema = t.Object({
  Device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
})

export const GetDeviceRequestSchema = t.Object(
  { DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'GetDeviceRequest' },
)

export const GatewayNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 253,
})

export const GatewayDescriptionSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 200,
})

export const GatewayVersionSchema = t.String({ minLength: 1, maxLength: 50 })

export const GatewaySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayDescriptionSchema, t.Unknown()])),
    GatewayGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([GatewayVersionSchema, t.Unknown()])),
  },
  { description: 'The details of the gateway. ' },
)

export const GetGatewayResponseSchema = t.Object({
  Gateway: t.Optional(t.Intersect([GatewaySchema, t.Unknown()])),
})

export const GetGatewayRequestSchema = t.Object(
  { GatewayArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetGatewayRequest' },
)

export const GatewayGroupSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GatewayGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayGroupDescriptionSchema, t.Unknown()])),
  },
  { description: 'The details of the gateway group.' },
)

export const GetGatewayGroupResponseSchema = t.Object({
  GatewayGroup: t.Optional(GatewayGroupSchema),
})

export const GetGatewayGroupRequestSchema = t.Object(
  { GatewayGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetGatewayGroupRequest' },
)

export const OrganizationNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const ShortSkillIdListSchema = t.Array(SkillIdSchema, { minItems: 0, maxItems: 3 })

export const GetInvitationConfigurationResponseSchema = t.Object({
  OrganizationName: t.Optional(t.Intersect([OrganizationNameSchema, t.Unknown()])),
  ContactEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  PrivateSkillIds: t.Optional(t.Intersect([ShortSkillIdListSchema, t.Unknown()])),
})

export const GetInvitationConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetInvitationConfigurationRequest' },
)

export const NetworkProfileSchema = t.Object(
  {
    NetworkProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NetworkProfileName: t.Optional(t.Intersect([NetworkProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NetworkProfileDescriptionSchema, t.Unknown()])),
    Ssid: t.Optional(t.Intersect([NetworkSsidSchema, t.Unknown()])),
    SecurityType: t.Optional(t.Intersect([NetworkSecurityTypeSchema, t.Unknown()])),
    EapMethod: t.Optional(t.Intersect([NetworkEapMethodSchema, t.Unknown()])),
    CurrentPassword: t.Optional(t.Intersect([CurrentWiFiPasswordSchema, t.Unknown()])),
    NextPassword: t.Optional(t.Intersect([NextWiFiPasswordSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TrustAnchors: t.Optional(t.Intersect([TrustAnchorListSchema, t.Unknown()])),
  },
  { description: 'The network profile associated with a device.' },
)

export const GetNetworkProfileResponseSchema = t.Object({
  NetworkProfile: t.Optional(t.Intersect([NetworkProfileSchema, t.Unknown()])),
})

export const GetNetworkProfileRequestSchema = t.Object(
  { NetworkProfileArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetNetworkProfileRequest' },
)

export const InvalidSecretsManagerResourceExceptionSchema = t.Unknown()

export const EndOfMeetingReminderSchema = t.Object(
  {
    ReminderAtMinutes: t.Optional(
      t.Intersect([EndOfMeetingReminderMinutesListSchema, t.Unknown()]),
    ),
    ReminderType: t.Optional(t.Intersect([EndOfMeetingReminderTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  },
)

export const InstantBookingSchema = t.Object(
  {
    DurationInMinutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  },
)

export const RequireCheckInSchema = t.Object(
  {
    ReleaseAfterMinutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  },
)

export const MeetingRoomConfigurationSchema = t.Object(
  {
    RoomUtilizationMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndOfMeetingReminder: t.Optional(t.Intersect([EndOfMeetingReminderSchema, t.Unknown()])),
    InstantBooking: t.Optional(t.Intersect([InstantBookingSchema, t.Unknown()])),
    RequireCheckIn: t.Optional(t.Intersect([RequireCheckInSchema, t.Unknown()])),
  },
  { description: 'Meeting room settings of a room profile.' },
)

export const ProfileSchema = t.Object(
  {
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProfileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    DistanceUnit: t.Optional(t.Intersect([DistanceUnitSchema, t.Unknown()])),
    TemperatureUnit: t.Optional(t.Intersect([TemperatureUnitSchema, t.Unknown()])),
    WakeWord: t.Optional(t.Intersect([WakeWordSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([DeviceLocaleSchema, t.Unknown()])),
    SetupModeDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxVolumeLimit: t.Optional(t.Intersect([MaxVolumeLimitSchema, t.Unknown()])),
    PSTNEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataRetentionOptIn: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AddressBookArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MeetingRoomConfiguration: t.Optional(
      t.Intersect([MeetingRoomConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'A room profile with attributes.' },
)

export const GetProfileResponseSchema = t.Object({
  Profile: t.Optional(t.Intersect([ProfileSchema, t.Unknown()])),
})

export const GetProfileRequestSchema = t.Object(
  { ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'GetProfileRequest' },
)

export const RoomSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomName: t.Optional(t.Intersect([RoomNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoomDescriptionSchema, t.Unknown()])),
    ProviderCalendarId: t.Optional(t.Intersect([ProviderCalendarIdSchema, t.Unknown()])),
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'A room with attributes.' },
)

export const GetRoomResponseSchema = t.Object({
  Room: t.Optional(t.Intersect([RoomSchema, t.Unknown()])),
})

export const GetRoomRequestSchema = t.Object(
  { RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'GetRoomRequest' },
)

export const RoomSkillParameterValueSchema = t.String({ minLength: 1, maxLength: 512 })

export const RoomSkillParameterSchema = t.Object(
  {
    ParameterKey: t.Intersect([RoomSkillParameterKeySchema, t.Unknown()]),
    ParameterValue: t.Intersect([RoomSkillParameterValueSchema, t.Unknown()]),
  },
  { description: 'A skill parameter associated with a room.' },
)

export const GetRoomSkillParameterResponseSchema = t.Object({
  RoomSkillParameter: t.Optional(t.Intersect([RoomSkillParameterSchema, t.Unknown()])),
})

export const GetRoomSkillParameterRequestSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
    ParameterKey: t.Intersect([RoomSkillParameterKeySchema, t.Unknown()]),
  },
  { title: 'GetRoomSkillParameterRequest' },
)

export const SkillGroupSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillGroupName: t.Optional(t.Intersect([SkillGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SkillGroupDescriptionSchema, t.Unknown()])),
  },
  { description: 'A skill group with attributes.' },
)

export const GetSkillGroupResponseSchema = t.Object({
  SkillGroup: t.Optional(t.Intersect([SkillGroupSchema, t.Unknown()])),
})

export const GetSkillGroupRequestSchema = t.Object(
  { SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'GetSkillGroupRequest' },
)

export const BusinessReportStatusSchema = t.UnionEnum(['RUNNING', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const BusinessReportFailureCodeSchema = t.UnionEnum(
  ['ACCESS_DENIED', 'NO_SUCH_BUCKET', 'INTERNAL_FAILURE'],
  { default: undefined },
)

export const BusinessReportS3PathSchema = t.String()

export const BusinessReportS3LocationSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([BusinessReportS3PathSchema, t.Unknown()])),
    BucketName: t.Optional(t.Intersect([CustomerS3BucketNameSchema, t.Unknown()])),
  },
  { description: 'The S3 location of the output reports.' },
)

export const BusinessReportDeliveryTimeSchema = t.Date()

export const BusinessReportDownloadUrlSchema = t.String()

export const BusinessReportSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([BusinessReportStatusSchema, t.Unknown()])),
    FailureCode: t.Optional(t.Intersect([BusinessReportFailureCodeSchema, t.Unknown()])),
    S3Location: t.Optional(t.Intersect([BusinessReportS3LocationSchema, t.Unknown()])),
    DeliveryTime: t.Optional(t.Intersect([BusinessReportDeliveryTimeSchema, t.Unknown()])),
    DownloadUrl: t.Optional(t.Intersect([BusinessReportDownloadUrlSchema, t.Unknown()])),
  },
  { description: 'Usage report with specified parameters.' },
)

export const BusinessReportScheduleSchema = t.Object(
  {
    ScheduleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ScheduleName: t.Optional(t.Intersect([BusinessReportScheduleNameSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([CustomerS3BucketNameSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([BusinessReportFormatSchema, t.Unknown()])),
    ContentRange: t.Optional(t.Intersect([BusinessReportContentRangeSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([BusinessReportRecurrenceSchema, t.Unknown()])),
    LastBusinessReport: t.Optional(t.Intersect([BusinessReportSchema, t.Unknown()])),
  },
  { description: 'The schedule of the usage report.' },
)

export const BusinessReportScheduleListSchema = t.Array(BusinessReportScheduleSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 1100 })

export const ListBusinessReportSchedulesResponseSchema = t.Object({
  BusinessReportSchedules: t.Optional(t.Intersect([BusinessReportScheduleListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListBusinessReportSchedulesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListBusinessReportSchedulesRequest' },
)

export const ConferenceProvidersListSchema = t.Array(ConferenceProviderSchema)

export const ListConferenceProvidersResponseSchema = t.Object({
  ConferenceProviders: t.Optional(t.Intersect([ConferenceProvidersListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListConferenceProvidersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListConferenceProvidersRequest' },
)

export const DeviceEventTypeSchema = t.UnionEnum(['CONNECTION_STATUS', 'DEVICE_STATUS'], {
  default: undefined,
})

export const DeviceEventValueSchema = t.String()

export const DeviceEventTimeSchema = t.Date()

export const DeviceEventSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([DeviceEventTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DeviceEventValueSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([DeviceEventTimeSchema, t.Unknown()])),
  },
  { description: 'The list of device events.' },
)

export const DeviceEventListSchema = t.Array(DeviceEventSchema)

export const ListDeviceEventsResponseSchema = t.Object({
  DeviceEvents: t.Optional(t.Intersect([DeviceEventListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDeviceEventsRequestSchema = t.Object(
  {
    DeviceArn: t.Intersect([ArnSchema, t.Unknown()]),
    EventType: t.Optional(t.Intersect([DeviceEventTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDeviceEventsRequest' },
)

export const GatewayGroupSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GatewayGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayGroupDescriptionSchema, t.Unknown()])),
  },
  { description: 'The summary of a gateway group.' },
)

export const GatewayGroupSummariesSchema = t.Array(GatewayGroupSummarySchema)

export const ListGatewayGroupsResponseSchema = t.Object({
  GatewayGroups: t.Optional(t.Intersect([GatewayGroupSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListGatewayGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListGatewayGroupsRequest' },
)

export const GatewaySummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayDescriptionSchema, t.Unknown()])),
    GatewayGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([GatewayVersionSchema, t.Unknown()])),
  },
  { description: 'The summary of a gateway.' },
)

export const GatewaySummariesSchema = t.Array(GatewaySummarySchema)

export const ListGatewaysResponseSchema = t.Object({
  Gateways: t.Optional(t.Intersect([GatewaySummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListGatewaysRequestSchema = t.Object(
  {
    GatewayGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListGatewaysRequest' },
)

export const SkillNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const Boolean2Schema = t.Boolean()

export const EnablementTypeSchema = t.UnionEnum(['ENABLED', 'PENDING'], { default: undefined })

export const SkillTypeSchema = t.UnionEnum(['PUBLIC', 'PRIVATE'], { default: undefined })

export const SkillSummarySchema = t.Object(
  {
    SkillId: t.Optional(t.Intersect([SkillIdSchema, t.Unknown()])),
    SkillName: t.Optional(t.Intersect([SkillNameSchema, t.Unknown()])),
    SupportsLinking: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    EnablementType: t.Optional(t.Intersect([EnablementTypeSchema, t.Unknown()])),
    SkillType: t.Optional(t.Intersect([SkillTypeSchema, t.Unknown()])),
  },
  { description: 'The summary of skills.' },
)

export const SkillSummaryListSchema = t.Array(SkillSummarySchema)

export const ListSkillsResponseSchema = t.Object({
  SkillSummaries: t.Optional(t.Intersect([SkillSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EnablementTypeFilterSchema = t.UnionEnum(['ENABLED', 'PENDING'], {
  default: undefined,
})

export const SkillTypeFilterSchema = t.UnionEnum(['PUBLIC', 'PRIVATE', 'ALL'], {
  default: undefined,
})

export const SkillListMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ListSkillsRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EnablementType: t.Optional(t.Intersect([EnablementTypeFilterSchema, t.Unknown()])),
    SkillType: t.Optional(t.Intersect([SkillTypeFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SkillListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSkillsRequest' },
)

export const CategoryIdSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CategoryNameSchema = t.String()

export const CategorySchema = t.Object(
  {
    CategoryId: t.Optional(t.Intersect([CategoryIdSchema, t.Unknown()])),
    CategoryName: t.Optional(t.Intersect([CategoryNameSchema, t.Unknown()])),
  },
  {
    description:
      'The skill store category that is shown. Alexa skills are assigned a specific skill category during creation, such as News, Social, and Sports.',
  },
)

export const CategoryListSchema = t.Array(CategorySchema)

export const ListSkillsStoreCategoriesResponseSchema = t.Object({
  CategoryList: t.Optional(t.Intersect([CategoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSkillsStoreCategoriesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSkillsStoreCategoriesRequest' },
)

export const ShortDescriptionSchema = t.String()

export const IconUrlSchema = t.String()

export const UtteranceSchema = t.String()

export const SampleUtterancesSchema = t.Array(UtteranceSchema)

export const ProductDescriptionSchema = t.String()

export const InvocationPhraseSchema = t.String()

export const ReleaseDateSchema = t.String()

export const EndUserLicenseAgreementSchema = t.String()

export const GenericKeywordSchema = t.String()

export const GenericKeywordsSchema = t.Array(GenericKeywordSchema)

export const BulletPointSchema = t.String()

export const BulletPointsSchema = t.Array(BulletPointSchema)

export const NewInThisVersionBulletPointsSchema = t.Array(BulletPointSchema)

export const SkillStoreTypeSchema = t.String()

export const SkillTypesSchema = t.Array(SkillStoreTypeSchema)

export const ReviewValueSchema = t.String()

export const ReviewsSchema = t.Record(t.String(), ReviewValueSchema)

export const DeveloperNameSchema = t.String()

export const PrivacyPolicySchema = t.String()

export const UrlSchema = t.String()

export const DeveloperInfoSchema = t.Object(
  {
    DeveloperName: t.Optional(t.Intersect([DeveloperNameSchema, t.Unknown()])),
    PrivacyPolicy: t.Optional(t.Intersect([PrivacyPolicySchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'The details about the developer that published the skill.' },
)

export const SkillDetailsSchema = t.Object(
  {
    ProductDescription: t.Optional(t.Intersect([ProductDescriptionSchema, t.Unknown()])),
    InvocationPhrase: t.Optional(t.Intersect([InvocationPhraseSchema, t.Unknown()])),
    ReleaseDate: t.Optional(t.Intersect([ReleaseDateSchema, t.Unknown()])),
    EndUserLicenseAgreement: t.Optional(t.Intersect([EndUserLicenseAgreementSchema, t.Unknown()])),
    GenericKeywords: t.Optional(t.Intersect([GenericKeywordsSchema, t.Unknown()])),
    BulletPoints: t.Optional(t.Intersect([BulletPointsSchema, t.Unknown()])),
    NewInThisVersionBulletPoints: t.Optional(
      t.Intersect([NewInThisVersionBulletPointsSchema, t.Unknown()]),
    ),
    SkillTypes: t.Optional(t.Intersect([SkillTypesSchema, t.Unknown()])),
    Reviews: t.Optional(t.Intersect([ReviewsSchema, t.Unknown()])),
    DeveloperInfo: t.Optional(t.Intersect([DeveloperInfoSchema, t.Unknown()])),
  },
  { description: 'Granular information about the skill.' },
)

export const SkillsStoreSkillSchema = t.Object(
  {
    SkillId: t.Optional(t.Intersect([SkillIdSchema, t.Unknown()])),
    SkillName: t.Optional(t.Intersect([SkillNameSchema, t.Unknown()])),
    ShortDescription: t.Optional(t.Intersect([ShortDescriptionSchema, t.Unknown()])),
    IconUrl: t.Optional(t.Intersect([IconUrlSchema, t.Unknown()])),
    SampleUtterances: t.Optional(t.Intersect([SampleUtterancesSchema, t.Unknown()])),
    SkillDetails: t.Optional(t.Intersect([SkillDetailsSchema, t.Unknown()])),
    SupportsLinking: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { description: 'The detailed information about an Alexa skill.' },
)

export const SkillsStoreSkillListSchema = t.Array(SkillsStoreSkillSchema)

export const ListSkillsStoreSkillsByCategoryResponseSchema = t.Object({
  SkillsStoreSkills: t.Optional(t.Intersect([SkillsStoreSkillListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSkillsStoreSkillsByCategoryRequestSchema = t.Object(
  {
    CategoryId: t.Intersect([CategoryIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SkillListMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSkillsStoreSkillsByCategoryRequest' },
)

export const ApplianceFriendlyNameSchema = t.String()

export const ApplianceDescriptionSchema = t.String()

export const ApplianceManufacturerNameSchema = t.String()

export const SmartHomeApplianceSchema = t.Object(
  {
    FriendlyName: t.Optional(t.Intersect([ApplianceFriendlyNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ApplianceDescriptionSchema, t.Unknown()])),
    ManufacturerName: t.Optional(t.Intersect([ApplianceManufacturerNameSchema, t.Unknown()])),
  },
  {
    description:
      'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
  },
)

export const SmartHomeApplianceListSchema = t.Array(SmartHomeApplianceSchema)

export const ListSmartHomeAppliancesResponseSchema = t.Object({
  SmartHomeAppliances: t.Optional(t.Intersect([SmartHomeApplianceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSmartHomeAppliancesRequestSchema = t.Object(
  {
    RoomArn: t.Intersect([ArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListSmartHomeAppliancesRequest' },
)

export const ListTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest' },
)

export const PutConferencePreferenceResponseSchema = t.Object({})

export const PutConferencePreferenceRequestSchema = t.Object(
  { ConferencePreference: t.Intersect([ConferencePreferenceSchema, t.Unknown()]) },
  { title: 'PutConferencePreferenceRequest' },
)

export const PutInvitationConfigurationResponseSchema = t.Object({})

export const PutInvitationConfigurationRequestSchema = t.Object(
  {
    OrganizationName: t.Intersect([OrganizationNameSchema, t.Unknown()]),
    ContactEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    PrivateSkillIds: t.Optional(t.Intersect([ShortSkillIdListSchema, t.Unknown()])),
  },
  { title: 'PutInvitationConfigurationRequest' },
)

export const PutRoomSkillParameterResponseSchema = t.Object({})

export const PutRoomSkillParameterRequestSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
    RoomSkillParameter: t.Intersect([RoomSkillParameterSchema, t.Unknown()]),
  },
  { title: 'PutRoomSkillParameterRequest' },
)

export const PutSkillAuthorizationResponseSchema = t.Object({})

export const ValueSchema = t.String({ minLength: 1 })

export const AuthorizationResultSchema = t.Record(t.String(), ValueSchema)

export const PutSkillAuthorizationRequestSchema = t.Object(
  {
    AuthorizationResult: t.Intersect([AuthorizationResultSchema, t.Unknown()]),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'PutSkillAuthorizationRequest' },
)

export const UnauthorizedExceptionSchema = t.Unknown()

export const RegisterAVSDeviceResponseSchema = t.Object({
  DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ClientIdSchema = t.String({ pattern: '^\\S\\+\\{1,256\\}$' })

export const UserCodeSchema = t.String({ minLength: 1, maxLength: 128 })

export const ProductIdSchema = t.String({ pattern: '^[a-zA-Z0-9_]{1,256}$' })

export const DeviceSerialNumberForAVSSchema = t.String({ pattern: '^[a-zA-Z0-9]{1,50}$' })

export const AmazonIdSchema = t.String({ pattern: '[a-zA-Z0-9]{1,18}' })

export const RegisterAVSDeviceRequestSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    UserCode: t.Intersect([UserCodeSchema, t.Unknown()]),
    ProductId: t.Intersect([ProductIdSchema, t.Unknown()]),
    DeviceSerialNumber: t.Optional(t.Intersect([DeviceSerialNumberForAVSSchema, t.Unknown()])),
    AmazonId: t.Intersect([AmazonIdSchema, t.Unknown()]),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'RegisterAVSDeviceRequest' },
)

export const InvalidDeviceExceptionSchema = t.Unknown()

export const RejectSkillResponseSchema = t.Object({})

export const RejectSkillRequestSchema = t.Object(
  { SkillId: t.Intersect([SkillIdSchema, t.Unknown()]) },
  { title: 'RejectSkillRequest' },
)

export const RoomSkillParametersSchema = t.Array(RoomSkillParameterSchema)

export const ResolveRoomResponseSchema = t.Object({
  RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RoomName: t.Optional(t.Intersect([RoomNameSchema, t.Unknown()])),
  RoomSkillParameters: t.Optional(t.Intersect([RoomSkillParametersSchema, t.Unknown()])),
})

export const UserIdSchema = t.String({ pattern: 'amzn1\\.[A-Za-z0-9+-\\/=.]{1,300}' })

export const ResolveRoomRequestSchema = t.Object(
  {
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    SkillId: t.Intersect([SkillIdSchema, t.Unknown()]),
  },
  { title: 'ResolveRoomRequest' },
)

export const RevokeInvitationResponseSchema = t.Object({})

export const RevokeInvitationRequestSchema = t.Object(
  {
    UserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EnrollmentId: t.Optional(t.Intersect([EnrollmentIdSchema, t.Unknown()])),
  },
  { title: 'RevokeInvitationRequest' },
)

export const AddressBookDataSchema = t.Object(
  {
    AddressBookArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AddressBookNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AddressBookDescriptionSchema, t.Unknown()])),
  },
  { description: 'Information related to an address book.' },
)

export const AddressBookDataListSchema = t.Array(AddressBookDataSchema)

export const TotalCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SearchAddressBooksResponseSchema = t.Object({
  AddressBooks: t.Optional(t.Intersect([AddressBookDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const FilterKeySchema = t.String({ minLength: 1, maxLength: 500 })

export const FilterValueSchema = t.String({ minLength: 1, maxLength: 500 })

export const FilterValueListSchema = t.Array(FilterValueSchema, { maxItems: 50 })

export const FilterSchema = t.Object(
  {
    Key: t.Intersect([FilterKeySchema, t.Unknown()]),
    Values: t.Intersect([FilterValueListSchema, t.Unknown()]),
  },
  {
    description:
      'A filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria.',
  },
)

export const FilterListSchema = t.Array(FilterSchema, { maxItems: 25 })

export const SortKeySchema = t.String({ minLength: 1, maxLength: 500 })

export const SortValueSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const SortSchema = t.Object(
  {
    Key: t.Intersect([SortKeySchema, t.Unknown()]),
    Value: t.Intersect([SortValueSchema, t.Unknown()]),
  },
  { description: 'An object representing a sort criteria. ' },
)

export const SortListSchema = t.Array(SortSchema, { maxItems: 25 })

export const SearchAddressBooksRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchAddressBooksRequest' },
)

export const ContactDataSchema = t.Object(
  {
    ContactArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([RawPhoneNumberSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
    SipAddresses: t.Optional(t.Intersect([SipAddressListSchema, t.Unknown()])),
  },
  { description: 'Information related to a contact.' },
)

export const ContactDataListSchema = t.Array(ContactDataSchema)

export const SearchContactsResponseSchema = t.Object({
  Contacts: t.Optional(t.Intersect([ContactDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchContactsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchContactsRequest' },
)

export const DeviceRoomNameSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export const DeviceDataCreatedTimeSchema = t.Date()

export const DeviceDataSchema = t.Object(
  {
    DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DeviceSerialNumber: t.Optional(t.Intersect([DeviceSerialNumberSchema, t.Unknown()])),
    DeviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([SoftwareVersionSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([MacAddressSchema, t.Unknown()])),
    DeviceStatus: t.Optional(t.Intersect([DeviceStatusSchema, t.Unknown()])),
    NetworkProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NetworkProfileName: t.Optional(t.Intersect([NetworkProfileNameSchema, t.Unknown()])),
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomName: t.Optional(t.Intersect([DeviceRoomNameSchema, t.Unknown()])),
    DeviceStatusInfo: t.Optional(t.Intersect([DeviceStatusInfoSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DeviceDataCreatedTimeSchema, t.Unknown()])),
  },
  { description: 'Device attributes.' },
)

export const DeviceDataListSchema = t.Array(DeviceDataSchema)

export const SearchDevicesResponseSchema = t.Object({
  Devices: t.Optional(t.Intersect([DeviceDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchDevicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchDevicesRequest' },
)

export const NetworkProfileDataSchema = t.Object(
  {
    NetworkProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NetworkProfileName: t.Optional(t.Intersect([NetworkProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NetworkProfileDescriptionSchema, t.Unknown()])),
    Ssid: t.Optional(t.Intersect([NetworkSsidSchema, t.Unknown()])),
    SecurityType: t.Optional(t.Intersect([NetworkSecurityTypeSchema, t.Unknown()])),
    EapMethod: t.Optional(t.Intersect([NetworkEapMethodSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The data associated with a network profile.' },
)

export const NetworkProfileDataListSchema = t.Array(NetworkProfileDataSchema)

export const SearchNetworkProfilesResponseSchema = t.Object({
  NetworkProfiles: t.Optional(t.Intersect([NetworkProfileDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchNetworkProfilesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchNetworkProfilesRequest' },
)

export const ProfileDataSchema = t.Object(
  {
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProfileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    DistanceUnit: t.Optional(t.Intersect([DistanceUnitSchema, t.Unknown()])),
    TemperatureUnit: t.Optional(t.Intersect([TemperatureUnitSchema, t.Unknown()])),
    WakeWord: t.Optional(t.Intersect([WakeWordSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([DeviceLocaleSchema, t.Unknown()])),
  },
  { description: 'The data of a room profile.' },
)

export const ProfileDataListSchema = t.Array(ProfileDataSchema)

export const SearchProfilesResponseSchema = t.Object({
  Profiles: t.Optional(t.Intersect([ProfileDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchProfilesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchProfilesRequest' },
)

export const RoomDataSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomName: t.Optional(t.Intersect([RoomNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoomDescriptionSchema, t.Unknown()])),
    ProviderCalendarId: t.Optional(t.Intersect([ProviderCalendarIdSchema, t.Unknown()])),
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProfileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
  },
  { description: 'The data of a room.' },
)

export const RoomDataListSchema = t.Array(RoomDataSchema)

export const SearchRoomsResponseSchema = t.Object({
  Rooms: t.Optional(t.Intersect([RoomDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchRoomsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchRoomsRequest' },
)

export const SkillGroupDataSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillGroupName: t.Optional(t.Intersect([SkillGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SkillGroupDescriptionSchema, t.Unknown()])),
  },
  { description: 'The attributes of a skill group.' },
)

export const SkillGroupDataListSchema = t.Array(SkillGroupDataSchema)

export const SearchSkillGroupsResponseSchema = t.Object({
  SkillGroups: t.Optional(t.Intersect([SkillGroupDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchSkillGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchSkillGroupsRequest' },
)

export const EnrollmentStatusSchema = t.UnionEnum(
  ['INITIALIZED', 'PENDING', 'REGISTERED', 'DISASSOCIATING', 'DEREGISTERING'],
  { default: undefined },
)

export const UserDataSchema = t.Object(
  {
    UserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([UserFirstNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([UserLastNameSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    EnrollmentStatus: t.Optional(t.Intersect([EnrollmentStatusSchema, t.Unknown()])),
    EnrollmentId: t.Optional(t.Intersect([EnrollmentIdSchema, t.Unknown()])),
  },
  { description: 'Information related to a user.' },
)

export const UserDataListSchema = t.Array(UserDataSchema)

export const SearchUsersResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([UserDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
})

export const SearchUsersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortListSchema, t.Unknown()])),
  },
  { title: 'SearchUsersRequest' },
)

export const SendAnnouncementResponseSchema = t.Object({
  AnnouncementArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const LocaleSchema = t.Literal('en-US')

export const TextValueSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 4096,
})

export const TextSchema = t.Object(
  {
    Locale: t.Intersect([LocaleSchema, t.Unknown()]),
    Value: t.Intersect([TextValueSchema, t.Unknown()]),
  },
  { description: 'The text message.' },
)

export const TextListSchema = t.Array(TextSchema, { maxItems: 1 })

export const SsmlValueSchema = t.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 4096,
})

export const SsmlSchema = t.Object(
  {
    Locale: t.Intersect([LocaleSchema, t.Unknown()]),
    Value: t.Intersect([SsmlValueSchema, t.Unknown()]),
  },
  {
    description:
      'The SSML message. For more information, see <a href="https://developer.amazon.com/docs/custom-skills/speech-synthesis-markup-language-ssml-reference.html">SSML Reference</a>.',
  },
)

export const SsmlListSchema = t.Array(SsmlSchema, { maxItems: 1 })

export const AudioLocationSchema = t.String({
  pattern:
    'https://([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\\.([A-Za-z0-9-])+|s3|s3.dualstack\\.([A-Za-z0-9-])+)+.amazonaws.com/.*',
  minLength: 0,
  maxLength: 1200,
})

export const AudioSchema = t.Object(
  {
    Locale: t.Intersect([LocaleSchema, t.Unknown()]),
    Location: t.Intersect([AudioLocationSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The audio message. There is a 1 MB limit on the audio file input and the only supported format is MP3. To convert your MP3 audio files to an Alexa-friendly, </p> <p>required codec version (MPEG version 2) and bit rate (48 kbps), you might use converter software. One option for this is a command-line tool, FFmpeg. For more information, see <a href="https://www.ffmpeg.org/">FFmpeg</a>. The following command converts the provided &lt;input-file&gt; to an MP3 file that is played in the announcement:</p> <p> <code>ffmpeg -i &lt;input-file&gt; -ac 2 -codec:a libmp3lame -b:a 48k -ar 16000 &lt;output-file.mp3&gt;</code> </p>',
  },
)

export const AudioListSchema = t.Array(AudioSchema, { maxItems: 1 })

export const ContentSchema = t.Object(
  {
    TextList: t.Optional(t.Intersect([TextListSchema, t.Unknown()])),
    SsmlList: t.Optional(t.Intersect([SsmlListSchema, t.Unknown()])),
    AudioList: t.Optional(t.Intersect([AudioListSchema, t.Unknown()])),
  },
  {
    description:
      'The content definition. This can contain only one text, SSML, or audio list object.',
  },
)

export const TimeToLiveInSecondsSchema = t.Integer({ minimum: 1, maximum: 3600 })

export const SendAnnouncementRequestSchema = t.Object(
  {
    RoomFilters: t.Intersect([FilterListSchema, t.Unknown()]),
    Content: t.Intersect([ContentSchema, t.Unknown()]),
    TimeToLiveInSeconds: t.Optional(t.Intersect([TimeToLiveInSecondsSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'SendAnnouncementRequest' },
)

export const SendInvitationResponseSchema = t.Object({})

export const SendInvitationRequestSchema = t.Object(
  { UserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { title: 'SendInvitationRequest' },
)

export const InvalidUserStatusExceptionSchema = t.Unknown()

export const StartDeviceSyncResponseSchema = t.Object({})

export const FeaturesSchema = t.Array(FeatureSchema)

export const StartDeviceSyncRequestSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Features: t.Intersect([FeaturesSchema, t.Unknown()]),
  },
  { title: 'StartDeviceSyncRequest' },
)

export const StartSmartHomeApplianceDiscoveryResponseSchema = t.Object({})

export const StartSmartHomeApplianceDiscoveryRequestSchema = t.Object(
  { RoomArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'StartSmartHomeApplianceDiscoveryRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]), Tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAddressBookResponseSchema = t.Object({})

export const UpdateAddressBookRequestSchema = t.Object(
  {
    AddressBookArn: t.Intersect([ArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([AddressBookNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AddressBookDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateAddressBookRequest' },
)

export const NameInUseExceptionSchema = t.Unknown()

export const UpdateBusinessReportScheduleResponseSchema = t.Object({})

export const UpdateBusinessReportScheduleRequestSchema = t.Object(
  {
    ScheduleArn: t.Intersect([ArnSchema, t.Unknown()]),
    S3BucketName: t.Optional(t.Intersect([CustomerS3BucketNameSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([BusinessReportFormatSchema, t.Unknown()])),
    ScheduleName: t.Optional(t.Intersect([BusinessReportScheduleNameSchema, t.Unknown()])),
    Recurrence: t.Optional(t.Intersect([BusinessReportRecurrenceSchema, t.Unknown()])),
  },
  { title: 'UpdateBusinessReportScheduleRequest' },
)

export const UpdateConferenceProviderResponseSchema = t.Object({})

export const UpdateConferenceProviderRequestSchema = t.Object(
  {
    ConferenceProviderArn: t.Intersect([ArnSchema, t.Unknown()]),
    ConferenceProviderType: t.Intersect([ConferenceProviderTypeSchema, t.Unknown()]),
    IPDialIn: t.Optional(t.Intersect([IPDialInSchema, t.Unknown()])),
    PSTNDialIn: t.Optional(t.Intersect([PSTNDialInSchema, t.Unknown()])),
    MeetingSetting: t.Intersect([MeetingSettingSchema, t.Unknown()]),
  },
  { title: 'UpdateConferenceProviderRequest' },
)

export const UpdateContactResponseSchema = t.Object({})

export const UpdateContactRequestSchema = t.Object(
  {
    ContactArn: t.Intersect([ArnSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([RawPhoneNumberSchema, t.Unknown()])),
    PhoneNumbers: t.Optional(t.Intersect([PhoneNumberListSchema, t.Unknown()])),
    SipAddresses: t.Optional(t.Intersect([SipAddressListSchema, t.Unknown()])),
  },
  { title: 'UpdateContactRequest' },
)

export const UpdateDeviceResponseSchema = t.Object({})

export const UpdateDeviceRequestSchema = t.Object(
  {
    DeviceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
  },
  { title: 'UpdateDeviceRequest' },
)

export const UpdateGatewayResponseSchema = t.Object({})

export const UpdateGatewayRequestSchema = t.Object(
  {
    GatewayArn: t.Intersect([ArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([GatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayDescriptionSchema, t.Unknown()])),
    SoftwareVersion: t.Optional(t.Intersect([GatewayVersionSchema, t.Unknown()])),
  },
  { title: 'UpdateGatewayRequest' },
)

export const UpdateGatewayGroupResponseSchema = t.Object({})

export const UpdateGatewayGroupRequestSchema = t.Object(
  {
    GatewayGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([GatewayGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GatewayGroupDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateGatewayGroupRequest' },
)

export const UpdateNetworkProfileResponseSchema = t.Object({})

export const UpdateNetworkProfileRequestSchema = t.Object(
  {
    NetworkProfileArn: t.Intersect([ArnSchema, t.Unknown()]),
    NetworkProfileName: t.Optional(t.Intersect([NetworkProfileNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NetworkProfileDescriptionSchema, t.Unknown()])),
    CurrentPassword: t.Optional(t.Intersect([CurrentWiFiPasswordSchema, t.Unknown()])),
    NextPassword: t.Optional(t.Intersect([NextWiFiPasswordSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TrustAnchors: t.Optional(t.Intersect([TrustAnchorListSchema, t.Unknown()])),
  },
  { title: 'UpdateNetworkProfileRequest' },
)

export const UpdateProfileResponseSchema = t.Object({})

export const UpdateEndOfMeetingReminderSchema = t.Object(
  {
    ReminderAtMinutes: t.Optional(
      t.Intersect([EndOfMeetingReminderMinutesListSchema, t.Unknown()]),
    ),
    ReminderType: t.Optional(t.Intersect([EndOfMeetingReminderTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  },
)

export const UpdateInstantBookingSchema = t.Object(
  {
    DurationInMinutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Updates settings for the instant booking feature that are applied to a room profile. If instant booking is enabled, Alexa automatically reserves a room if it is free when a user joins a meeting with Alexa.',
  },
)

export const UpdateRequireCheckInSchema = t.Object(
  {
    ReleaseAfterMinutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Updates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  },
)

export const UpdateMeetingRoomConfigurationSchema = t.Object(
  {
    RoomUtilizationMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EndOfMeetingReminder: t.Optional(t.Intersect([UpdateEndOfMeetingReminderSchema, t.Unknown()])),
    InstantBooking: t.Optional(t.Intersect([UpdateInstantBookingSchema, t.Unknown()])),
    RequireCheckIn: t.Optional(t.Intersect([UpdateRequireCheckInSchema, t.Unknown()])),
  },
  { description: 'Updates meeting room settings of a room profile.' },
)

export const UpdateProfileRequestSchema = t.Object(
  {
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProfileName: t.Optional(t.Intersect([ProfileNameSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    DistanceUnit: t.Optional(t.Intersect([DistanceUnitSchema, t.Unknown()])),
    TemperatureUnit: t.Optional(t.Intersect([TemperatureUnitSchema, t.Unknown()])),
    WakeWord: t.Optional(t.Intersect([WakeWordSchema, t.Unknown()])),
    Locale: t.Optional(t.Intersect([DeviceLocaleSchema, t.Unknown()])),
    SetupModeDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxVolumeLimit: t.Optional(t.Intersect([MaxVolumeLimitSchema, t.Unknown()])),
    PSTNEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataRetentionOptIn: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MeetingRoomConfiguration: t.Optional(
      t.Intersect([UpdateMeetingRoomConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateProfileRequest' },
)

export const UpdateRoomResponseSchema = t.Object({})

export const UpdateRoomRequestSchema = t.Object(
  {
    RoomArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoomName: t.Optional(t.Intersect([RoomNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoomDescriptionSchema, t.Unknown()])),
    ProviderCalendarId: t.Optional(t.Intersect([ProviderCalendarIdSchema, t.Unknown()])),
    ProfileArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'UpdateRoomRequest' },
)

export const UpdateSkillGroupResponseSchema = t.Object({})

export const UpdateSkillGroupRequestSchema = t.Object(
  {
    SkillGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SkillGroupName: t.Optional(t.Intersect([SkillGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([SkillGroupDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateSkillGroupRequest' },
)

export const KeySchema = t.String({ minLength: 1 })

export const ReviewKeySchema = t.String()
