import { Type, type Static } from 'typebox'

export const ApproveSkillResponseSchema = Type.Object({})

export type ApproveSkillResponse = Static<typeof ApproveSkillResponseSchema>

export const SkillIdSchema = Type.String({
  pattern:
    '(^amzn1\\.ask\\.skill\\.[0-9a-f\\-]{1,200})|(^amzn1\\.echo-sdk-ams\\.app\\.[0-9a-f\\-]{1,200})',
})

export type SkillId = Static<typeof SkillIdSchema>

export const ApproveSkillRequestSchema = Type.Object({
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The unique identifier of the skill.' }),
  ]),
})

export type ApproveSkillRequest = Static<typeof ApproveSkillRequestSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = Type.Any()

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any()

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const AssociateContactWithAddressBookResponseSchema = Type.Object({})

export type AssociateContactWithAddressBookResponse = Static<
  typeof AssociateContactWithAddressBookResponseSchema
>

export const ArnSchema = Type.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
})

export type Arn = Static<typeof ArnSchema>

export const AssociateContactWithAddressBookRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the contact to associate with an address book.' }),
  ]),
  AddressBookArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the address book with which to associate the contact.' }),
  ]),
})

export type AssociateContactWithAddressBookRequest = Static<
  typeof AssociateContactWithAddressBookRequestSchema
>

export const AssociateDeviceWithNetworkProfileResponseSchema = Type.Object({})

export type AssociateDeviceWithNetworkProfileResponse = Static<
  typeof AssociateDeviceWithNetworkProfileResponseSchema
>

export const AssociateDeviceWithNetworkProfileRequestSchema = Type.Object({
  DeviceArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The device ARN.' })]),
  NetworkProfileArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the network profile to associate with a device.' }),
  ]),
})

export type AssociateDeviceWithNetworkProfileRequest = Static<
  typeof AssociateDeviceWithNetworkProfileRequestSchema
>

export const DeviceNotRegisteredExceptionSchema = Type.Any()

export type DeviceNotRegisteredException = Static<typeof DeviceNotRegisteredExceptionSchema>

export const AssociateDeviceWithRoomResponseSchema = Type.Object({})

export type AssociateDeviceWithRoomResponse = Static<typeof AssociateDeviceWithRoomResponseSchema>

export const AssociateDeviceWithRoomRequestSchema = Type.Object({
  DeviceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the device to associate to a room. Required.' }),
    ]),
  ),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room with which to associate the device. Required.',
      }),
    ]),
  ),
})

export type AssociateDeviceWithRoomRequest = Static<typeof AssociateDeviceWithRoomRequestSchema>

export const AssociateSkillGroupWithRoomResponseSchema = Type.Object({})

export type AssociateSkillGroupWithRoomResponse = Static<
  typeof AssociateSkillGroupWithRoomResponseSchema
>

export const AssociateSkillGroupWithRoomRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group to associate with a room. Required.' }),
    ]),
  ),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room with which to associate the skill group. Required.',
      }),
    ]),
  ),
})

export type AssociateSkillGroupWithRoomRequest = Static<
  typeof AssociateSkillGroupWithRoomRequestSchema
>

export const AssociateSkillWithSkillGroupResponseSchema = Type.Object({})

export type AssociateSkillWithSkillGroupResponse = Static<
  typeof AssociateSkillWithSkillGroupResponseSchema
>

export const AssociateSkillWithSkillGroupRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group to associate the skill to. Required.' }),
    ]),
  ),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The unique identifier of the skill.' }),
  ]),
})

export type AssociateSkillWithSkillGroupRequest = Static<
  typeof AssociateSkillWithSkillGroupRequestSchema
>

export const SkillNotLinkedExceptionSchema = Type.Any()

export type SkillNotLinkedException = Static<typeof SkillNotLinkedExceptionSchema>

export const AssociateSkillWithUsersResponseSchema = Type.Object({})

export type AssociateSkillWithUsersResponse = Static<typeof AssociateSkillWithUsersResponseSchema>

export const AssociateSkillWithUsersRequestSchema = Type.Object({
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The private skill ID you want to make available to enrolled users.' }),
  ]),
})

export type AssociateSkillWithUsersRequest = Static<typeof AssociateSkillWithUsersRequestSchema>

export const CreateAddressBookResponseSchema = Type.Object({
  AddressBookArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created address book.' }),
    ]),
  ),
})

export type CreateAddressBookResponse = Static<typeof CreateAddressBookResponseSchema>

export const AddressBookNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type AddressBookName = Static<typeof AddressBookNameSchema>

export const AddressBookDescriptionSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export type AddressBookDescription = Static<typeof AddressBookDescriptionSchema>

export const ClientRequestTokenSchema = Type.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 10,
  maxLength: 150,
  description: 'A unique, user-specified identifier for the request that ensures idempotency.',
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key of a tag. Tag keys are case-sensitive. ' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description: 'The value of a tag. Tag values are case sensitive and can be null.',
      }),
    ]),
  },
  { description: 'A key-value pair that can be associated with a resource. ' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema)

export type TagList = Static<typeof TagListSchema>

export const CreateAddressBookRequestSchema = Type.Object({
  Name: Type.Intersect([
    AddressBookNameSchema,
    Type.Any({ description: 'The name of the address book.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      AddressBookDescriptionSchema,
      Type.Any({ description: 'The description of the address book.' }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, user-specified identifier for the request that ensures idempotency.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags.',
      }),
    ]),
  ),
})

export type CreateAddressBookRequest = Static<typeof CreateAddressBookRequestSchema>

export const AlreadyExistsExceptionSchema = Type.Any()

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const CreateBusinessReportScheduleResponseSchema = Type.Object({
  ScheduleArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the business report schedule.' }),
    ]),
  ),
})

export type CreateBusinessReportScheduleResponse = Static<
  typeof CreateBusinessReportScheduleResponseSchema
>

export const BusinessReportScheduleNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 64,
})

export type BusinessReportScheduleName = Static<typeof BusinessReportScheduleNameSchema>

export const CustomerS3BucketNameSchema = Type.String({ pattern: '[a-z0-9-\\.]{3,63}' })

export type CustomerS3BucketName = Static<typeof CustomerS3BucketNameSchema>

export const S3KeyPrefixSchema = Type.String({
  pattern: "[A-Za-z0-9!_\\-\\.\\*'()/]*",
  minLength: 0,
  maxLength: 100,
})

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const BusinessReportFormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('CSV_ZIP')])

export type BusinessReportFormat = Static<typeof BusinessReportFormatSchema>

export const BusinessReportIntervalSchema = Type.Union([
  Type.Literal('ONE_DAY'),
  Type.Literal('ONE_WEEK'),
  Type.Literal('THIRTY_DAYS'),
])

export type BusinessReportInterval = Static<typeof BusinessReportIntervalSchema>

export const BusinessReportContentRangeSchema = Type.Object(
  {
    Interval: Type.Intersect([
      BusinessReportIntervalSchema,
      Type.Any({ description: 'The interval of the content range.' }),
    ]),
  },
  { description: 'The content range of the report.' },
)

export type BusinessReportContentRange = Static<typeof BusinessReportContentRangeSchema>

export const DateSchema = Type.String({
  pattern: '^\\d{4}\\-(0?[1-9]|1[012])\\-(0?[1-9]|[12][0-9]|3[01])$',
})

export type Date = Static<typeof DateSchema>

export const BusinessReportRecurrenceSchema = Type.Object(
  {
    StartDate: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: 'The start date.' })]),
    ),
  },
  { description: 'The recurrence of the reports.' },
)

export type BusinessReportRecurrence = Static<typeof BusinessReportRecurrenceSchema>

export const CreateBusinessReportScheduleRequestSchema = Type.Object({
  ScheduleName: Type.Optional(
    Type.Intersect([
      BusinessReportScheduleNameSchema,
      Type.Any({ description: 'The name identifier of the schedule.' }),
    ]),
  ),
  S3BucketName: Type.Optional(
    Type.Intersect([
      CustomerS3BucketNameSchema,
      Type.Any({
        description:
          "The S3 bucket name of the output reports. If this isn't specified, the report can be retrieved from a download link by calling ListBusinessReportSchedule. ",
      }),
    ]),
  ),
  S3KeyPrefix: Type.Optional(
    Type.Intersect([
      S3KeyPrefixSchema,
      Type.Any({ description: 'The S3 key where the report is delivered.' }),
    ]),
  ),
  Format: Type.Intersect([
    BusinessReportFormatSchema,
    Type.Any({
      description:
        'The format of the generated report (individual CSV files or zipped files of individual files).',
    }),
  ]),
  ContentRange: Type.Intersect([
    BusinessReportContentRangeSchema,
    Type.Any({ description: 'The content range of the reports.' }),
  ]),
  Recurrence: Type.Optional(
    Type.Intersect([
      BusinessReportRecurrenceSchema,
      Type.Any({
        description:
          "The recurrence of the reports. If this isn't specified, the report will only be delivered one time when the API is called. ",
      }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The client request token.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags for the business report schedule.' }),
    ]),
  ),
})

export type CreateBusinessReportScheduleRequest = Static<
  typeof CreateBusinessReportScheduleRequestSchema
>

export const CreateConferenceProviderResponseSchema = Type.Object({
  ConferenceProviderArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly-created conference provider.' }),
    ]),
  ),
})

export type CreateConferenceProviderResponse = Static<typeof CreateConferenceProviderResponseSchema>

export const ConferenceProviderNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 50,
})

export type ConferenceProviderName = Static<typeof ConferenceProviderNameSchema>

export const ConferenceProviderTypeSchema = Type.Union([
  Type.Literal('CHIME'),
  Type.Literal('BLUEJEANS'),
  Type.Literal('FUZE'),
  Type.Literal('GOOGLE_HANGOUTS'),
  Type.Literal('POLYCOM'),
  Type.Literal('RINGCENTRAL'),
  Type.Literal('SKYPE_FOR_BUSINESS'),
  Type.Literal('WEBEX'),
  Type.Literal('ZOOM'),
  Type.Literal('CUSTOM'),
])

export type ConferenceProviderType = Static<typeof ConferenceProviderTypeSchema>

export const EndpointSchema = Type.String({ minLength: 1, maxLength: 256 })

export type Endpoint = Static<typeof EndpointSchema>

export const CommsProtocolSchema = Type.Union([
  Type.Literal('SIP'),
  Type.Literal('SIPS'),
  Type.Literal('H323'),
])

export type CommsProtocol = Static<typeof CommsProtocolSchema>

export const IPDialInSchema = Type.Object(
  {
    Endpoint: Type.Intersect([EndpointSchema, Type.Any({ description: 'The IP address.' })]),
    CommsProtocol: Type.Intersect([
      CommsProtocolSchema,
      Type.Any({ description: 'The protocol, including SIP, SIPS, and H323.' }),
    ]),
  },
  { description: 'The IP endpoint and protocol for calling.' },
)

export type IPDialIn = Static<typeof IPDialInSchema>

export const CountryCodeSchema = Type.String({ pattern: '\\d{1,3}' })

export type CountryCode = Static<typeof CountryCodeSchema>

export const OutboundPhoneNumberSchema = Type.String({ pattern: '\\d{10}' })

export type OutboundPhoneNumber = Static<typeof OutboundPhoneNumberSchema>

export const OneClickIdDelaySchema = Type.String({ minLength: 1, maxLength: 2 })

export type OneClickIdDelay = Static<typeof OneClickIdDelaySchema>

export const OneClickPinDelaySchema = Type.String({ minLength: 1, maxLength: 2 })

export type OneClickPinDelay = Static<typeof OneClickPinDelaySchema>

export const PSTNDialInSchema = Type.Object(
  {
    CountryCode: Type.Intersect([CountryCodeSchema, Type.Any({ description: 'The zip code.' })]),
    PhoneNumber: Type.Intersect([
      OutboundPhoneNumberSchema,
      Type.Any({ description: 'The phone number to call to join the conference.' }),
    ]),
    OneClickIdDelay: Type.Intersect([
      OneClickIdDelaySchema,
      Type.Any({
        description:
          'The delay duration before Alexa enters the conference ID with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
      }),
    ]),
    OneClickPinDelay: Type.Intersect([
      OneClickPinDelaySchema,
      Type.Any({
        description:
          'The delay duration before Alexa enters the conference pin with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
      }),
    ]),
  },
  { description: 'The information for public switched telephone network (PSTN) conferencing.' },
)

export type PSTNDialIn = Static<typeof PSTNDialInSchema>

export const RequirePinSchema = Type.Union([
  Type.Literal('YES'),
  Type.Literal('NO'),
  Type.Literal('OPTIONAL'),
])

export type RequirePin = Static<typeof RequirePinSchema>

export const MeetingSettingSchema = Type.Object(
  {
    RequirePin: Type.Intersect([
      RequirePinSchema,
      Type.Any({ description: 'The values that indicate whether the pin is always required.' }),
    ]),
  },
  {
    description:
      '<p>The values that indicate whether a pin is always required (YES), never required (NO), or OPTIONAL.</p> <ul> <li> <p>If YES, Alexa will always ask for a meeting pin.</p> </li> <li> <p>If NO, Alexa will never ask for a meeting pin.</p> </li> <li> <p>If OPTIONAL, Alexa will ask if you have a meeting pin and if the customer responds with yes, it will ask for the meeting pin.</p> </li> </ul>',
  },
)

export type MeetingSetting = Static<typeof MeetingSettingSchema>

export const CreateConferenceProviderRequestSchema = Type.Object({
  ConferenceProviderName: Type.Intersect([
    ConferenceProviderNameSchema,
    Type.Any({ description: 'The name of the conference provider.' }),
  ]),
  ConferenceProviderType: Type.Intersect([
    ConferenceProviderTypeSchema,
    Type.Any({ description: 'Represents a type within a list of predefined types.' }),
  ]),
  IPDialIn: Type.Optional(
    Type.Intersect([
      IPDialInSchema,
      Type.Any({ description: 'The IP endpoint and protocol for calling.' }),
    ]),
  ),
  PSTNDialIn: Type.Optional(
    Type.Intersect([
      PSTNDialInSchema,
      Type.Any({ description: 'The information for PSTN conferencing.' }),
    ]),
  ),
  MeetingSetting: Type.Intersect([
    MeetingSettingSchema,
    Type.Any({ description: 'The meeting settings for the conference provider.' }),
  ]),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The request token of the client.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags.',
      }),
    ]),
  ),
})

export type CreateConferenceProviderRequest = Static<typeof CreateConferenceProviderRequestSchema>

export const CreateContactResponseSchema = Type.Object({
  ContactArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created address book.' }),
    ]),
  ),
})

export type CreateContactResponse = Static<typeof CreateContactResponseSchema>

export const ContactNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type ContactName = Static<typeof ContactNameSchema>

export const RawPhoneNumberSchema = Type.String({
  pattern: '^[\\+0-9\\#\\,\\(][\\+0-9\\-\\.\\/\\(\\)\\,\\#\\s]+$',
  minLength: 0,
  maxLength: 50,
})

export type RawPhoneNumber = Static<typeof RawPhoneNumberSchema>

export const PhoneNumberTypeSchema = Type.Union([
  Type.Literal('MOBILE'),
  Type.Literal('WORK'),
  Type.Literal('HOME'),
])

export type PhoneNumberType = Static<typeof PhoneNumberTypeSchema>

export const PhoneNumberSchema = Type.Object(
  {
    Number: Type.Intersect([
      RawPhoneNumberSchema,
      Type.Any({ description: 'The raw value of the phone number.' }),
    ]),
    Type: Type.Intersect([
      PhoneNumberTypeSchema,
      Type.Any({ description: 'The type of the phone number.' }),
    ]),
  },
  {
    description:
      'The phone number for the contact containing the raw number and phone number type.',
  },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = Type.Array(PhoneNumberSchema, { minItems: 0, maxItems: 3 })

export type PhoneNumberList = Static<typeof PhoneNumberListSchema>

export const SipUriSchema = Type.String({
  pattern: '^sip[s]?:([^@:]+)\\@([^@]+)$',
  minLength: 1,
  maxLength: 256,
})

export type SipUri = Static<typeof SipUriSchema>

export const SipTypeSchema = Type.Literal('WORK')

export type SipType = Static<typeof SipTypeSchema>

export const SipAddressSchema = Type.Object(
  {
    Uri: Type.Intersect([SipUriSchema, Type.Any({ description: 'The URI for the SIP address.' })]),
    Type: Type.Intersect([
      SipTypeSchema,
      Type.Any({ description: 'The type of the SIP address.' }),
    ]),
  },
  { description: 'The SIP address for the contact containing the URI and SIP address type.' },
)

export type SipAddress = Static<typeof SipAddressSchema>

export const SipAddressListSchema = Type.Array(SipAddressSchema, { minItems: 0, maxItems: 1 })

export type SipAddressList = Static<typeof SipAddressListSchema>

export const CreateContactRequestSchema = Type.Object({
  DisplayName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The name of the contact to display on the console.' }),
    ]),
  ),
  FirstName: Type.Intersect([
    ContactNameSchema,
    Type.Any({
      description: 'The first name of the contact that is used to call the contact on the device.',
    }),
  ]),
  LastName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({
        description: 'The last name of the contact that is used to call the contact on the device.',
      }),
    ]),
  ),
  PhoneNumber: Type.Optional(
    Type.Intersect([
      RawPhoneNumberSchema,
      Type.Any({
        description:
          'The phone number of the contact in E.164 format. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
      }),
    ]),
  ),
  PhoneNumbers: Type.Optional(
    Type.Intersect([
      PhoneNumberListSchema,
      Type.Any({ description: 'The list of phone numbers for the contact.' }),
    ]),
  ),
  SipAddresses: Type.Optional(
    Type.Intersect([
      SipAddressListSchema,
      Type.Any({ description: 'The list of SIP addresses for the contact.' }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, user-specified identifier for this request that ensures idempotency.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags.',
      }),
    ]),
  ),
})

export type CreateContactRequest = Static<typeof CreateContactRequestSchema>

export const CreateGatewayGroupResponseSchema = Type.Object({
  GatewayGroupArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the created gateway group.' })]),
  ),
})

export type CreateGatewayGroupResponse = Static<typeof CreateGatewayGroupResponseSchema>

export const GatewayGroupNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type GatewayGroupName = Static<typeof GatewayGroupNameSchema>

export const GatewayGroupDescriptionSchema = Type.String({ minLength: 0, maxLength: 200 })

export type GatewayGroupDescription = Static<typeof GatewayGroupDescriptionSchema>

export const CreateGatewayGroupRequestSchema = Type.Object({
  Name: Type.Intersect([
    GatewayGroupNameSchema,
    Type.Any({ description: 'The name of the gateway group.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      GatewayGroupDescriptionSchema,
      Type.Any({ description: 'The description of the gateway group.' }),
    ]),
  ),
  ClientRequestToken: Type.Intersect([
    ClientRequestTokenSchema,
    Type.Any({
      description: ' A unique, user-specified identifier for the request that ensures idempotency.',
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags.',
      }),
    ]),
  ),
})

export type CreateGatewayGroupRequest = Static<typeof CreateGatewayGroupRequestSchema>

export const CreateNetworkProfileResponseSchema = Type.Object({
  NetworkProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
    ]),
  ),
})

export type CreateNetworkProfileResponse = Static<typeof CreateNetworkProfileResponseSchema>

export const NetworkProfileNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type NetworkProfileName = Static<typeof NetworkProfileNameSchema>

export const NetworkProfileDescriptionSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 200,
})

export type NetworkProfileDescription = Static<typeof NetworkProfileDescriptionSchema>

export const NetworkSsidSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 32,
})

export type NetworkSsid = Static<typeof NetworkSsidSchema>

export const NetworkSecurityTypeSchema = Type.Union([
  Type.Literal('OPEN'),
  Type.Literal('WEP'),
  Type.Literal('WPA_PSK'),
  Type.Literal('WPA2_PSK'),
  Type.Literal('WPA2_ENTERPRISE'),
])

export type NetworkSecurityType = Static<typeof NetworkSecurityTypeSchema>

export const NetworkEapMethodSchema = Type.Literal('EAP_TLS')

export type NetworkEapMethod = Static<typeof NetworkEapMethodSchema>

export const CurrentWiFiPasswordSchema = Type.String({
  pattern: '[\\x00-\\x7F]*',
  minLength: 5,
  maxLength: 128,
})

export type CurrentWiFiPassword = Static<typeof CurrentWiFiPasswordSchema>

export const NextWiFiPasswordSchema = Type.String({
  pattern: '(^$)|([\\x00-\\x7F]{5,})',
  minLength: 0,
  maxLength: 128,
})

export type NextWiFiPassword = Static<typeof NextWiFiPasswordSchema>

export const TrustAnchorSchema = Type.String({
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
})

export type TrustAnchor = Static<typeof TrustAnchorSchema>

export const TrustAnchorListSchema = Type.Array(TrustAnchorSchema, { minItems: 1, maxItems: 5 })

export type TrustAnchorList = Static<typeof TrustAnchorListSchema>

export const CreateNetworkProfileRequestSchema = Type.Object({
  NetworkProfileName: Type.Intersect([
    NetworkProfileNameSchema,
    Type.Any({ description: 'The name of the network profile associated with a device.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      NetworkProfileDescriptionSchema,
      Type.Any({ description: "Detailed information about a device's network profile." }),
    ]),
  ),
  Ssid: Type.Intersect([
    NetworkSsidSchema,
    Type.Any({ description: 'The SSID of the Wi-Fi network.' }),
  ]),
  SecurityType: Type.Intersect([
    NetworkSecurityTypeSchema,
    Type.Any({
      description:
        'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
    }),
  ]),
  EapMethod: Type.Optional(
    Type.Intersect([
      NetworkEapMethodSchema,
      Type.Any({
        description:
          'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
      }),
    ]),
  ),
  CurrentPassword: Type.Optional(
    Type.Intersect([
      CurrentWiFiPasswordSchema,
      Type.Any({ description: 'The current password of the Wi-Fi network.' }),
    ]),
  ),
  NextPassword: Type.Optional(
    Type.Intersect([
      NextWiFiPasswordSchema,
      Type.Any({
        description:
          'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
      }),
    ]),
  ),
  CertificateAuthorityArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
      }),
    ]),
  ),
  TrustAnchors: Type.Optional(
    Type.Intersect([
      TrustAnchorListSchema,
      Type.Any({
        description:
          'The root certificates of your authentication server that is installed on your devices and used to trust your authentication server during EAP negotiation. ',
      }),
    ]),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags. ',
      }),
    ]),
  ),
})

export type CreateNetworkProfileRequest = Static<typeof CreateNetworkProfileRequestSchema>

export const InvalidCertificateAuthorityExceptionSchema = Type.Any()

export type InvalidCertificateAuthorityException = Static<
  typeof InvalidCertificateAuthorityExceptionSchema
>

export const InvalidServiceLinkedRoleStateExceptionSchema = Type.Any()

export type InvalidServiceLinkedRoleStateException = Static<
  typeof InvalidServiceLinkedRoleStateExceptionSchema
>

export const CreateProfileResponseSchema = Type.Object({
  ProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created room profile in the response.' }),
    ]),
  ),
})

export type CreateProfileResponse = Static<typeof CreateProfileResponseSchema>

export const ProfileNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type ProfileName = Static<typeof ProfileNameSchema>

export const TimezoneSchema = Type.String({ minLength: 1, maxLength: 100 })

export type Timezone = Static<typeof TimezoneSchema>

export const AddressSchema = Type.String({ minLength: 1, maxLength: 500 })

export type Address = Static<typeof AddressSchema>

export const DistanceUnitSchema = Type.Union([Type.Literal('METRIC'), Type.Literal('IMPERIAL')])

export type DistanceUnit = Static<typeof DistanceUnitSchema>

export const TemperatureUnitSchema = Type.Union([
  Type.Literal('FAHRENHEIT'),
  Type.Literal('CELSIUS'),
])

export type TemperatureUnit = Static<typeof TemperatureUnitSchema>

export const WakeWordSchema = Type.Union([
  Type.Literal('ALEXA'),
  Type.Literal('AMAZON'),
  Type.Literal('ECHO'),
  Type.Literal('COMPUTER'),
])

export type WakeWord = Static<typeof WakeWordSchema>

export const DeviceLocaleSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DeviceLocale = Static<typeof DeviceLocaleSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const MaxVolumeLimitSchema = Type.Integer()

export type MaxVolumeLimit = Static<typeof MaxVolumeLimitSchema>

export const MinutesSchema = Type.Integer()

export type Minutes = Static<typeof MinutesSchema>

export const EndOfMeetingReminderMinutesListSchema = Type.Array(MinutesSchema, {
  minItems: 1,
  maxItems: 1,
})

export type EndOfMeetingReminderMinutesList = Static<typeof EndOfMeetingReminderMinutesListSchema>

export const EndOfMeetingReminderTypeSchema = Type.Union([
  Type.Literal('ANNOUNCEMENT_TIME_CHECK'),
  Type.Literal('ANNOUNCEMENT_VARIABLE_TIME_LEFT'),
  Type.Literal('CHIME'),
  Type.Literal('KNOCK'),
])

export type EndOfMeetingReminderType = Static<typeof EndOfMeetingReminderTypeSchema>

export const CreateEndOfMeetingReminderSchema = Type.Object(
  {
    ReminderAtMinutes: Type.Intersect([
      EndOfMeetingReminderMinutesListSchema,
      Type.Any({
        description: ' A range of 3 to 15 minutes that determines when the reminder begins.',
      }),
    ]),
    ReminderType: Type.Intersect([
      EndOfMeetingReminderTypeSchema,
      Type.Any({
        description: 'The type of sound that users hear during the end of meeting reminder. ',
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether an end of meeting reminder is enabled or not.' }),
    ]),
  },
  {
    description:
      'Creates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending.',
  },
)

export type CreateEndOfMeetingReminder = Static<typeof CreateEndOfMeetingReminderSchema>

export const CreateInstantBookingSchema = Type.Object(
  {
    DurationInMinutes: Type.Intersect([
      MinutesSchema,
      Type.Any({
        description:
          'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether instant booking is enabled or not.' }),
    ]),
  },
  {
    description:
      'Creates settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  },
)

export type CreateInstantBooking = Static<typeof CreateInstantBookingSchema>

export const CreateRequireCheckInSchema = Type.Object(
  {
    ReleaseAfterMinutes: Type.Intersect([
      MinutesSchema,
      Type.Any({
        description:
          "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into.",
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether require check in is enabled or not.' }),
    ]),
  },
  {
    description:
      'Creates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released.',
  },
)

export type CreateRequireCheckIn = Static<typeof CreateRequireCheckInSchema>

export const CreateMeetingRoomConfigurationSchema = Type.Object(
  {
    RoomUtilizationMetricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether room utilization metrics are enabled or not.' }),
      ]),
    ),
    EndOfMeetingReminder: Type.Optional(CreateEndOfMeetingReminderSchema),
    InstantBooking: Type.Optional(
      Type.Intersect([
        CreateInstantBookingSchema,
        Type.Any({
          description:
            "Settings to automatically book a room for a configured duration if it's free when joining a meeting with Alexa.",
        }),
      ]),
    ),
    RequireCheckIn: Type.Optional(
      Type.Intersect([
        CreateRequireCheckInSchema,
        Type.Any({
          description:
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.”",
        }),
      ]),
    ),
  },
  { description: 'Creates meeting room settings of a room profile.' },
)

export type CreateMeetingRoomConfiguration = Static<typeof CreateMeetingRoomConfigurationSchema>

export const CreateProfileRequestSchema = Type.Object({
  ProfileName: Type.Intersect([
    ProfileNameSchema,
    Type.Any({ description: 'The name of a room profile.' }),
  ]),
  Timezone: Type.Intersect([
    TimezoneSchema,
    Type.Any({ description: 'The time zone used by a room profile.' }),
  ]),
  Address: Type.Intersect([
    AddressSchema,
    Type.Any({ description: 'The valid address for the room.' }),
  ]),
  DistanceUnit: Type.Intersect([
    DistanceUnitSchema,
    Type.Any({ description: 'The distance unit to be used by devices in the profile.' }),
  ]),
  TemperatureUnit: Type.Intersect([
    TemperatureUnitSchema,
    Type.Any({ description: 'The temperature unit to be used by devices in the profile.' }),
  ]),
  WakeWord: Type.Intersect([
    WakeWordSchema,
    Type.Any({ description: 'A wake word for Alexa, Echo, Amazon, or a computer.' }),
  ]),
  Locale: Type.Optional(
    Type.Intersect([
      DeviceLocaleSchema,
      Type.Any({
        description:
          'The locale of the room profile. (This is currently only available to a limited preview audience.)',
      }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description: 'The user-specified token that is used during the creation of a profile.',
      }),
    ]),
  ),
  SetupModeDisabled: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether room profile setup is enabled.' }),
    ]),
  ),
  MaxVolumeLimit: Type.Optional(
    Type.Intersect([
      MaxVolumeLimitSchema,
      Type.Any({ description: 'The maximum volume limit for a room profile.' }),
    ]),
  ),
  PSTNEnabled: Type.Optional(
    Type.Intersect([BooleanSchema, Type.Any({ description: 'Whether PSTN calling is enabled.' })]),
  ),
  DataRetentionOptIn: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether data retention of the profile is enabled.' }),
    ]),
  ),
  MeetingRoomConfiguration: Type.Optional(
    Type.Intersect([
      CreateMeetingRoomConfigurationSchema,
      Type.Any({ description: 'The meeting room settings of a room profile.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the profile.' })]),
  ),
})

export type CreateProfileRequest = Static<typeof CreateProfileRequestSchema>

export const CreateRoomResponseSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created room in the response.' }),
    ]),
  ),
})

export type CreateRoomResponse = Static<typeof CreateRoomResponseSchema>

export const RoomNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type RoomName = Static<typeof RoomNameSchema>

export const RoomDescriptionSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export type RoomDescription = Static<typeof RoomDescriptionSchema>

export const ProviderCalendarIdSchema = Type.String({ minLength: 0, maxLength: 100 })

export type ProviderCalendarId = Static<typeof ProviderCalendarIdSchema>

export const CreateRoomRequestSchema = Type.Object({
  RoomName: Type.Intersect([RoomNameSchema, Type.Any({ description: 'The name for the room.' })]),
  Description: Type.Optional(
    Type.Intersect([
      RoomDescriptionSchema,
      Type.Any({ description: 'The description for the room.' }),
    ]),
  ),
  ProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The profile ARN for the room. This is required.' }),
    ]),
  ),
  ProviderCalendarId: Type.Optional(
    Type.Intersect([
      ProviderCalendarIdSchema,
      Type.Any({ description: 'The calendar ARN for the room.' }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, user-specified identifier for this request that ensures idempotency. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the room.' })]),
  ),
})

export type CreateRoomRequest = Static<typeof CreateRoomRequestSchema>

export const CreateSkillGroupResponseSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created skill group in the response.' }),
    ]),
  ),
})

export type CreateSkillGroupResponse = Static<typeof CreateSkillGroupResponseSchema>

export const SkillGroupNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type SkillGroupName = Static<typeof SkillGroupNameSchema>

export const SkillGroupDescriptionSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 200,
})

export type SkillGroupDescription = Static<typeof SkillGroupDescriptionSchema>

export const CreateSkillGroupRequestSchema = Type.Object({
  SkillGroupName: Type.Intersect([
    SkillGroupNameSchema,
    Type.Any({ description: 'The name for the skill group.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      SkillGroupDescriptionSchema,
      Type.Any({ description: 'The description for the skill group.' }),
    ]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, user-specified identifier for this request that ensures idempotency. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the skill group.' })]),
  ),
})

export type CreateSkillGroupRequest = Static<typeof CreateSkillGroupRequestSchema>

export const CreateUserResponseSchema = Type.Object({
  UserArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the newly created user in the response.' }),
    ]),
  ),
})

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const UserUserIdSchema = Type.String({
  pattern: '[a-zA-Z0-9@_+.-]*',
  minLength: 1,
  maxLength: 128,
})

export type UserUserId = Static<typeof UserUserIdSchema>

export const UserFirstNameSchema = Type.String({
  pattern: "([A-Za-z\\-' 0-9._]|\\p{IsLetter})*",
  minLength: 0,
  maxLength: 30,
})

export type UserFirstName = Static<typeof UserFirstNameSchema>

export const UserLastNameSchema = Type.String({
  pattern: "([A-Za-z\\-' 0-9._]|\\p{IsLetter})*",
  minLength: 0,
  maxLength: 30,
})

export type UserLastName = Static<typeof UserLastNameSchema>

export const EmailSchema = Type.String({
  pattern:
    '([0-9a-zA-Z]([+-.\\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\\w]*[0-9a-zA-Z]+)*\\.)+[a-zA-Z]{2,9})',
  minLength: 1,
  maxLength: 128,
})

export type Email = Static<typeof EmailSchema>

export const CreateUserRequestSchema = Type.Object({
  UserId: Type.Intersect([UserUserIdSchema, Type.Any({ description: 'The ARN for the user.' })]),
  FirstName: Type.Optional(
    Type.Intersect([
      UserFirstNameSchema,
      Type.Any({ description: 'The first name for the user.' }),
    ]),
  ),
  LastName: Type.Optional(
    Type.Intersect([UserLastNameSchema, Type.Any({ description: 'The last name for the user.' })]),
  ),
  Email: Type.Optional(
    Type.Intersect([EmailSchema, Type.Any({ description: 'The email address for the user.' })]),
  ),
  ClientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, user-specified identifier for this request that ensures idempotency. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([TagListSchema, Type.Any({ description: 'The tags for the user.' })]),
  ),
})

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any()

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteAddressBookResponseSchema = Type.Object({})

export type DeleteAddressBookResponse = Static<typeof DeleteAddressBookResponseSchema>

export const DeleteAddressBookRequestSchema = Type.Object({
  AddressBookArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the address book to delete.' }),
  ]),
})

export type DeleteAddressBookRequest = Static<typeof DeleteAddressBookRequestSchema>

export const DeleteBusinessReportScheduleResponseSchema = Type.Object({})

export type DeleteBusinessReportScheduleResponse = Static<
  typeof DeleteBusinessReportScheduleResponseSchema
>

export const DeleteBusinessReportScheduleRequestSchema = Type.Object({
  ScheduleArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the business report schedule.' }),
  ]),
})

export type DeleteBusinessReportScheduleRequest = Static<
  typeof DeleteBusinessReportScheduleRequestSchema
>

export const DeleteConferenceProviderResponseSchema = Type.Object({})

export type DeleteConferenceProviderResponse = Static<typeof DeleteConferenceProviderResponseSchema>

export const DeleteConferenceProviderRequestSchema = Type.Object({
  ConferenceProviderArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the conference provider.' }),
  ]),
})

export type DeleteConferenceProviderRequest = Static<typeof DeleteConferenceProviderRequestSchema>

export const DeleteContactResponseSchema = Type.Object({})

export type DeleteContactResponse = Static<typeof DeleteContactResponseSchema>

export const DeleteContactRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the contact to delete.' }),
  ]),
})

export type DeleteContactRequest = Static<typeof DeleteContactRequestSchema>

export const DeleteDeviceResponseSchema = Type.Object({})

export type DeleteDeviceResponse = Static<typeof DeleteDeviceResponseSchema>

export const DeleteDeviceRequestSchema = Type.Object({
  DeviceArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the device for which to request details.' }),
  ]),
})

export type DeleteDeviceRequest = Static<typeof DeleteDeviceRequestSchema>

export const DeleteDeviceUsageDataResponseSchema = Type.Object({})

export type DeleteDeviceUsageDataResponse = Static<typeof DeleteDeviceUsageDataResponseSchema>

export const DeviceUsageTypeSchema = Type.Literal('VOICE')

export type DeviceUsageType = Static<typeof DeviceUsageTypeSchema>

export const DeleteDeviceUsageDataRequestSchema = Type.Object({
  DeviceArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the device.' })]),
  DeviceUsageType: Type.Intersect([
    DeviceUsageTypeSchema,
    Type.Any({ description: 'The type of usage data to delete.' }),
  ]),
})

export type DeleteDeviceUsageDataRequest = Static<typeof DeleteDeviceUsageDataRequestSchema>

export const DeleteGatewayGroupResponseSchema = Type.Object({})

export type DeleteGatewayGroupResponse = Static<typeof DeleteGatewayGroupResponseSchema>

export const DeleteGatewayGroupRequestSchema = Type.Object({
  GatewayGroupArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the gateway group to delete.' }),
  ]),
})

export type DeleteGatewayGroupRequest = Static<typeof DeleteGatewayGroupRequestSchema>

export const ResourceAssociatedExceptionSchema = Type.Any()

export type ResourceAssociatedException = Static<typeof ResourceAssociatedExceptionSchema>

export const DeleteNetworkProfileResponseSchema = Type.Object({})

export type DeleteNetworkProfileResponse = Static<typeof DeleteNetworkProfileResponseSchema>

export const DeleteNetworkProfileRequestSchema = Type.Object({
  NetworkProfileArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
  ]),
})

export type DeleteNetworkProfileRequest = Static<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProfileResponseSchema = Type.Object({})

export type DeleteProfileResponse = Static<typeof DeleteProfileResponseSchema>

export const DeleteProfileRequestSchema = Type.Object({
  ProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the room profile to delete. Required.' }),
    ]),
  ),
})

export type DeleteProfileRequest = Static<typeof DeleteProfileRequestSchema>

export const DeleteRoomResponseSchema = Type.Object({})

export type DeleteRoomResponse = Static<typeof DeleteRoomResponseSchema>

export const DeleteRoomRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the room to delete. Required.' }),
    ]),
  ),
})

export type DeleteRoomRequest = Static<typeof DeleteRoomRequestSchema>

export const DeleteRoomSkillParameterResponseSchema = Type.Object({})

export type DeleteRoomSkillParameterResponse = Static<typeof DeleteRoomSkillParameterResponseSchema>

export const RoomSkillParameterKeySchema = Type.String({ minLength: 1, maxLength: 256 })

export type RoomSkillParameterKey = Static<typeof RoomSkillParameterKeySchema>

export const DeleteRoomSkillParameterRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room from which to remove the room skill parameter details.',
      }),
    ]),
  ),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({
      description: 'The ID of the skill from which to remove the room skill parameter details.',
    }),
  ]),
  ParameterKey: Type.Intersect([
    RoomSkillParameterKeySchema,
    Type.Any({ description: 'The room skill parameter key for which to remove details.' }),
  ]),
})

export type DeleteRoomSkillParameterRequest = Static<typeof DeleteRoomSkillParameterRequestSchema>

export const DeleteSkillAuthorizationResponseSchema = Type.Object({})

export type DeleteSkillAuthorizationResponse = Static<typeof DeleteSkillAuthorizationResponseSchema>

export const DeleteSkillAuthorizationRequestSchema = Type.Object({
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The unique identifier of a skill.' }),
  ]),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The room that the skill is authorized for.' }),
    ]),
  ),
})

export type DeleteSkillAuthorizationRequest = Static<typeof DeleteSkillAuthorizationRequestSchema>

export const DeleteSkillGroupResponseSchema = Type.Object({})

export type DeleteSkillGroupResponse = Static<typeof DeleteSkillGroupResponseSchema>

export const DeleteSkillGroupRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group to delete. Required.' }),
    ]),
  ),
})

export type DeleteSkillGroupRequest = Static<typeof DeleteSkillGroupRequestSchema>

export const DeleteUserResponseSchema = Type.Object({})

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const EnrollmentIdSchema = Type.String({ minLength: 0, maxLength: 128 })

export type EnrollmentId = Static<typeof EnrollmentIdSchema>

export const DeleteUserRequestSchema = Type.Object({
  UserArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the user to delete in the organization. Required.' }),
    ]),
  ),
  EnrollmentId: Type.Intersect([
    EnrollmentIdSchema,
    Type.Any({ description: "The ARN of the user's enrollment in the organization. Required." }),
  ]),
})

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DisassociateContactFromAddressBookResponseSchema = Type.Object({})

export type DisassociateContactFromAddressBookResponse = Static<
  typeof DisassociateContactFromAddressBookResponseSchema
>

export const DisassociateContactFromAddressBookRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the contact to disassociate from an address book.' }),
  ]),
  AddressBookArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the address from which to disassociate the contact.' }),
  ]),
})

export type DisassociateContactFromAddressBookRequest = Static<
  typeof DisassociateContactFromAddressBookRequestSchema
>

export const DisassociateDeviceFromRoomResponseSchema = Type.Object({})

export type DisassociateDeviceFromRoomResponse = Static<
  typeof DisassociateDeviceFromRoomResponseSchema
>

export const DisassociateDeviceFromRoomRequestSchema = Type.Object({
  DeviceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the device to disassociate from a room. Required.' }),
    ]),
  ),
})

export type DisassociateDeviceFromRoomRequest = Static<
  typeof DisassociateDeviceFromRoomRequestSchema
>

export const DisassociateSkillFromSkillGroupResponseSchema = Type.Object({})

export type DisassociateSkillFromSkillGroupResponse = Static<
  typeof DisassociateSkillFromSkillGroupResponseSchema
>

export const DisassociateSkillFromSkillGroupRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique identifier of a skill. Required.' }),
    ]),
  ),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The ARN of a skill group to associate to a skill.' }),
  ]),
})

export type DisassociateSkillFromSkillGroupRequest = Static<
  typeof DisassociateSkillFromSkillGroupRequestSchema
>

export const DisassociateSkillFromUsersResponseSchema = Type.Object({})

export type DisassociateSkillFromUsersResponse = Static<
  typeof DisassociateSkillFromUsersResponseSchema
>

export const DisassociateSkillFromUsersRequestSchema = Type.Object({
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({
      description: ' The private skill ID you want to make unavailable for enrolled users.',
    }),
  ]),
})

export type DisassociateSkillFromUsersRequest = Static<
  typeof DisassociateSkillFromUsersRequestSchema
>

export const DisassociateSkillGroupFromRoomResponseSchema = Type.Object({})

export type DisassociateSkillGroupFromRoomResponse = Static<
  typeof DisassociateSkillGroupFromRoomResponseSchema
>

export const DisassociateSkillGroupFromRoomRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the skill group to disassociate from a room. Required.',
      }),
    ]),
  ),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the room from which the skill group is to be disassociated. Required.',
      }),
    ]),
  ),
})

export type DisassociateSkillGroupFromRoomRequest = Static<
  typeof DisassociateSkillGroupFromRoomRequestSchema
>

export const ForgetSmartHomeAppliancesResponseSchema = Type.Object({})

export type ForgetSmartHomeAppliancesResponse = Static<
  typeof ForgetSmartHomeAppliancesResponseSchema
>

export const ForgetSmartHomeAppliancesRequestSchema = Type.Object({
  RoomArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The room that the appliances are associated with.' }),
  ]),
})

export type ForgetSmartHomeAppliancesRequest = Static<typeof ForgetSmartHomeAppliancesRequestSchema>

export const AddressBookSchema = Type.Object(
  {
    AddressBookArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the address book.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AddressBookNameSchema,
        Type.Any({ description: 'The name of the address book.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AddressBookDescriptionSchema,
        Type.Any({ description: 'The description of the address book.' }),
      ]),
    ),
  },
  { description: 'An address book with attributes.' },
)

export type AddressBook = Static<typeof AddressBookSchema>

export const GetAddressBookResponseSchema = Type.Object({
  AddressBook: Type.Optional(
    Type.Intersect([
      AddressBookSchema,
      Type.Any({ description: 'The details of the requested address book.' }),
    ]),
  ),
})

export type GetAddressBookResponse = Static<typeof GetAddressBookResponseSchema>

export const GetAddressBookRequestSchema = Type.Object({
  AddressBookArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the address book for which to request details.' }),
  ]),
})

export type GetAddressBookRequest = Static<typeof GetAddressBookRequestSchema>

export const ConferencePreferenceSchema = Type.Object(
  {
    DefaultConferenceProviderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the default conference provider.' }),
      ]),
    ),
  },
  {
    description:
      'The default conference provider that is used if no other scheduled meetings are detected.',
  },
)

export type ConferencePreference = Static<typeof ConferencePreferenceSchema>

export const GetConferencePreferenceResponseSchema = Type.Object({
  Preference: Type.Optional(
    Type.Intersect([
      ConferencePreferenceSchema,
      Type.Any({ description: 'The conference preference.' }),
    ]),
  ),
})

export type GetConferencePreferenceResponse = Static<typeof GetConferencePreferenceResponseSchema>

export const GetConferencePreferenceRequestSchema = Type.Object({})

export type GetConferencePreferenceRequest = Static<typeof GetConferencePreferenceRequestSchema>

export const ConferenceProviderSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the newly created conference provider.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ConferenceProviderNameSchema,
        Type.Any({ description: 'The name of the conference provider.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConferenceProviderTypeSchema,
        Type.Any({ description: 'The type of conference providers.' }),
      ]),
    ),
    IPDialIn: Type.Optional(
      Type.Intersect([
        IPDialInSchema,
        Type.Any({ description: 'The IP endpoint and protocol for calling.' }),
      ]),
    ),
    PSTNDialIn: Type.Optional(
      Type.Intersect([
        PSTNDialInSchema,
        Type.Any({ description: 'The information for PSTN conferencing.' }),
      ]),
    ),
    MeetingSetting: Type.Optional(
      Type.Intersect([
        MeetingSettingSchema,
        Type.Any({ description: 'The meeting settings for the conference provider.' }),
      ]),
    ),
  },
  {
    description:
      'An entity that provides a conferencing solution. Alexa for Business acts as the voice interface and mediator that connects users to their preferred conference provider. Examples of conference providers include Amazon Chime, Zoom, Cisco, and Polycom. ',
  },
)

export type ConferenceProvider = Static<typeof ConferenceProviderSchema>

export const GetConferenceProviderResponseSchema = Type.Object({
  ConferenceProvider: Type.Optional(
    Type.Intersect([
      ConferenceProviderSchema,
      Type.Any({ description: 'The conference provider.' }),
    ]),
  ),
})

export type GetConferenceProviderResponse = Static<typeof GetConferenceProviderResponseSchema>

export const GetConferenceProviderRequestSchema = Type.Object({
  ConferenceProviderArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the newly created conference provider.' }),
  ]),
})

export type GetConferenceProviderRequest = Static<typeof GetConferenceProviderRequestSchema>

export const ContactSchema = Type.Object(
  {
    ContactArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the contact.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({ description: 'The name of the contact to display on the console.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({
          description: 'The first name of the contact, used to call the contact on the device.',
        }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({
          description: 'The last name of the contact, used to call the contact on the device.',
        }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        RawPhoneNumberSchema,
        Type.Any({
          description:
            'The phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        }),
      ]),
    ),
    PhoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumberListSchema,
        Type.Any({ description: 'The list of phone numbers for the contact.' }),
      ]),
    ),
    SipAddresses: Type.Optional(
      Type.Intersect([
        SipAddressListSchema,
        Type.Any({ description: 'The list of SIP addresses for the contact.' }),
      ]),
    ),
  },
  { description: 'A contact with attributes.' },
)

export type Contact = Static<typeof ContactSchema>

export const GetContactResponseSchema = Type.Object({
  Contact: Type.Optional(
    Type.Intersect([
      ContactSchema,
      Type.Any({ description: 'The details of the requested contact.' }),
    ]),
  ),
})

export type GetContactResponse = Static<typeof GetContactResponseSchema>

export const GetContactRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the contact for which to request details.' }),
  ]),
})

export type GetContactRequest = Static<typeof GetContactRequestSchema>

export const DeviceSerialNumberSchema = Type.String({ pattern: '[a-zA-Z0-9]{1,200}' })

export type DeviceSerialNumber = Static<typeof DeviceSerialNumberSchema>

export const DeviceTypeSchema = Type.String({ pattern: '[a-zA-Z0-9]{1,200}' })

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 2,
  maxLength: 100,
})

export type DeviceName = Static<typeof DeviceNameSchema>

export const SoftwareVersionSchema = Type.String()

export type SoftwareVersion = Static<typeof SoftwareVersionSchema>

export const MacAddressSchema = Type.String()

export type MacAddress = Static<typeof MacAddressSchema>

export const DeviceStatusSchema = Type.Union([
  Type.Literal('READY'),
  Type.Literal('PENDING'),
  Type.Literal('WAS_OFFLINE'),
  Type.Literal('DEREGISTERED'),
  Type.Literal('FAILED'),
])

export type DeviceStatus = Static<typeof DeviceStatusSchema>

export const FeatureSchema = Type.Union([
  Type.Literal('BLUETOOTH'),
  Type.Literal('VOLUME'),
  Type.Literal('NOTIFICATIONS'),
  Type.Literal('LISTS'),
  Type.Literal('SKILLS'),
  Type.Literal('NETWORK_PROFILE'),
  Type.Literal('SETTINGS'),
  Type.Literal('ALL'),
])

export type Feature = Static<typeof FeatureSchema>

export const DeviceStatusDetailCodeSchema = Type.Union([
  Type.Literal('DEVICE_SOFTWARE_UPDATE_NEEDED'),
  Type.Literal('DEVICE_WAS_OFFLINE'),
  Type.Literal('CREDENTIALS_ACCESS_FAILURE'),
  Type.Literal('TLS_VERSION_MISMATCH'),
  Type.Literal('ASSOCIATION_REJECTION'),
  Type.Literal('AUTHENTICATION_FAILURE'),
  Type.Literal('DHCP_FAILURE'),
  Type.Literal('INTERNET_UNAVAILABLE'),
  Type.Literal('DNS_FAILURE'),
  Type.Literal('UNKNOWN_FAILURE'),
  Type.Literal('CERTIFICATE_ISSUING_LIMIT_EXCEEDED'),
  Type.Literal('INVALID_CERTIFICATE_AUTHORITY'),
  Type.Literal('NETWORK_PROFILE_NOT_FOUND'),
  Type.Literal('INVALID_PASSWORD_STATE'),
  Type.Literal('PASSWORD_NOT_FOUND'),
  Type.Literal('PASSWORD_MANAGER_ACCESS_DENIED'),
  Type.Literal('CERTIFICATE_AUTHORITY_ACCESS_DENIED'),
])

export type DeviceStatusDetailCode = Static<typeof DeviceStatusDetailCodeSchema>

export const DeviceStatusDetailSchema = Type.Object(
  {
    Feature: Type.Optional(
      Type.Intersect([
        FeatureSchema,
        Type.Any({ description: 'The list of available features on the device.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        DeviceStatusDetailCodeSchema,
        Type.Any({ description: 'The device status detail code.' }),
      ]),
    ),
  },
  { description: 'Details of a device’s status.' },
)

export type DeviceStatusDetail = Static<typeof DeviceStatusDetailSchema>

export const DeviceStatusDetailsSchema = Type.Array(DeviceStatusDetailSchema)

export type DeviceStatusDetails = Static<typeof DeviceStatusDetailsSchema>

export const ConnectionStatusSchema = Type.Union([Type.Literal('ONLINE'), Type.Literal('OFFLINE')])

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ConnectionStatusUpdatedTimeSchema = Type.String({ format: 'date-time' })

export type ConnectionStatusUpdatedTime = Static<typeof ConnectionStatusUpdatedTimeSchema>

export const DeviceStatusInfoSchema = Type.Object(
  {
    DeviceStatusDetails: Type.Optional(
      Type.Intersect([
        DeviceStatusDetailsSchema,
        Type.Any({ description: 'One or more device status detail descriptions.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({
          description: 'The latest available information about the connection status of a device. ',
        }),
      ]),
    ),
    ConnectionStatusUpdatedTime: Type.Optional(
      Type.Intersect([
        ConnectionStatusUpdatedTimeSchema,
        Type.Any({ description: 'The time (in epoch) when the device connection status changed.' }),
      ]),
    ),
  },
  { description: "Detailed information about a device's status." },
)

export type DeviceStatusInfo = Static<typeof DeviceStatusInfoSchema>

export const CertificateTimeSchema = Type.String({ format: 'date-time' })

export type CertificateTime = Static<typeof CertificateTimeSchema>

export const DeviceNetworkProfileInfoSchema = Type.Object(
  {
    NetworkProfileArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the certificate associated with a device.' }),
      ]),
    ),
    CertificateExpirationTime: Type.Optional(
      Type.Intersect([
        CertificateTimeSchema,
        Type.Any({ description: 'The time (in epoch) when the certificate expires.' }),
      ]),
    ),
  },
  { description: "Detailed information about a device's network profile." },
)

export type DeviceNetworkProfileInfo = Static<typeof DeviceNetworkProfileInfoSchema>

export const DeviceSchema = Type.Object(
  {
    DeviceArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a device.' })]),
    ),
    DeviceSerialNumber: Type.Optional(
      Type.Intersect([
        DeviceSerialNumberSchema,
        Type.Any({ description: 'The serial number of a device.' }),
      ]),
    ),
    DeviceType: Type.Optional(
      Type.Intersect([DeviceTypeSchema, Type.Any({ description: 'The type of a device.' })]),
    ),
    DeviceName: Type.Optional(
      Type.Intersect([DeviceNameSchema, Type.Any({ description: 'The name of a device.' })]),
    ),
    SoftwareVersion: Type.Optional(
      Type.Intersect([
        SoftwareVersionSchema,
        Type.Any({ description: 'The software version of a device.' }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([MacAddressSchema, Type.Any({ description: 'The MAC address of a device.' })]),
    ),
    RoomArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The room ARN of a device.' })]),
    ),
    DeviceStatus: Type.Optional(
      Type.Intersect([
        DeviceStatusSchema,
        Type.Any({
          description:
            'The status of a device. If the status is not READY, check the DeviceStatusInfo value for details.',
        }),
      ]),
    ),
    DeviceStatusInfo: Type.Optional(
      Type.Intersect([
        DeviceStatusInfoSchema,
        Type.Any({ description: "Detailed information about a device's status." }),
      ]),
    ),
    NetworkProfileInfo: Type.Optional(
      Type.Intersect([
        DeviceNetworkProfileInfoSchema,
        Type.Any({ description: "Detailed information about a device's network profile." }),
      ]),
    ),
  },
  { description: 'A device with attributes.' },
)

export type Device = Static<typeof DeviceSchema>

export const GetDeviceResponseSchema = Type.Object({
  Device: Type.Optional(
    Type.Intersect([
      DeviceSchema,
      Type.Any({ description: 'The details of the device requested. Required.' }),
    ]),
  ),
})

export type GetDeviceResponse = Static<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = Type.Object({
  DeviceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the device for which to request details. Required.' }),
    ]),
  ),
})

export type GetDeviceRequest = Static<typeof GetDeviceRequestSchema>

export const GatewayNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 253,
})

export type GatewayName = Static<typeof GatewayNameSchema>

export const GatewayDescriptionSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 200,
})

export type GatewayDescription = Static<typeof GatewayDescriptionSchema>

export const GatewayVersionSchema = Type.String({ minLength: 1, maxLength: 50 })

export type GatewayVersion = Static<typeof GatewayVersionSchema>

export const GatewaySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the gateway.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GatewayNameSchema, Type.Any({ description: 'The name of the gateway.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        GatewayDescriptionSchema,
        Type.Any({ description: 'The description of the gateway.' }),
      ]),
    ),
    GatewayGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the gateway group that the gateway is associated to.',
        }),
      ]),
    ),
    SoftwareVersion: Type.Optional(
      Type.Intersect([
        GatewayVersionSchema,
        Type.Any({
          description:
            'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
        }),
      ]),
    ),
  },
  { description: 'The details of the gateway. ' },
)

export type Gateway = Static<typeof GatewaySchema>

export const GetGatewayResponseSchema = Type.Object({
  Gateway: Type.Optional(
    Type.Intersect([GatewaySchema, Type.Any({ description: 'The details of the gateway.' })]),
  ),
})

export type GetGatewayResponse = Static<typeof GetGatewayResponseSchema>

export const GetGatewayRequestSchema = Type.Object({
  GatewayArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the gateway to get.' }),
  ]),
})

export type GetGatewayRequest = Static<typeof GetGatewayRequestSchema>

export const GatewayGroupSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the gateway group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        GatewayGroupNameSchema,
        Type.Any({ description: 'The name of the gateway group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        GatewayGroupDescriptionSchema,
        Type.Any({ description: 'The description of the gateway group.' }),
      ]),
    ),
  },
  { description: 'The details of the gateway group.' },
)

export type GatewayGroup = Static<typeof GatewayGroupSchema>

export const GetGatewayGroupResponseSchema = Type.Object({
  GatewayGroup: Type.Optional(GatewayGroupSchema),
})

export type GetGatewayGroupResponse = Static<typeof GetGatewayGroupResponseSchema>

export const GetGatewayGroupRequestSchema = Type.Object({
  GatewayGroupArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the gateway group to get.' }),
  ]),
})

export type GetGatewayGroupRequest = Static<typeof GetGatewayGroupRequestSchema>

export const OrganizationNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type OrganizationName = Static<typeof OrganizationNameSchema>

export const ShortSkillIdListSchema = Type.Array(SkillIdSchema, { minItems: 0, maxItems: 3 })

export type ShortSkillIdList = Static<typeof ShortSkillIdListSchema>

export const GetInvitationConfigurationResponseSchema = Type.Object({
  OrganizationName: Type.Optional(
    Type.Intersect([
      OrganizationNameSchema,
      Type.Any({
        description: 'The name of the organization sending the enrollment invite to a user.',
      }),
    ]),
  ),
  ContactEmail: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email ID of the organization or individual contact that the enrolled user can use. ',
      }),
    ]),
  ),
  PrivateSkillIds: Type.Optional(
    Type.Intersect([
      ShortSkillIdListSchema,
      Type.Any({
        description:
          'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
      }),
    ]),
  ),
})

export type GetInvitationConfigurationResponse = Static<
  typeof GetInvitationConfigurationResponseSchema
>

export const GetInvitationConfigurationRequestSchema = Type.Object({})

export type GetInvitationConfigurationRequest = Static<
  typeof GetInvitationConfigurationRequestSchema
>

export const NetworkProfileSchema = Type.Object(
  {
    NetworkProfileArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
      ]),
    ),
    NetworkProfileName: Type.Optional(
      Type.Intersect([
        NetworkProfileNameSchema,
        Type.Any({ description: 'The name of the network profile associated with a device.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NetworkProfileDescriptionSchema,
        Type.Any({ description: "Detailed information about a device's network profile." }),
      ]),
    ),
    Ssid: Type.Optional(
      Type.Intersect([
        NetworkSsidSchema,
        Type.Any({ description: 'The SSID of the Wi-Fi network.' }),
      ]),
    ),
    SecurityType: Type.Optional(
      Type.Intersect([
        NetworkSecurityTypeSchema,
        Type.Any({
          description:
            'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
        }),
      ]),
    ),
    EapMethod: Type.Optional(
      Type.Intersect([
        NetworkEapMethodSchema,
        Type.Any({
          description:
            'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported. ',
        }),
      ]),
    ),
    CurrentPassword: Type.Optional(
      Type.Intersect([
        CurrentWiFiPasswordSchema,
        Type.Any({ description: 'The current password of the Wi-Fi network.' }),
      ]),
    ),
    NextPassword: Type.Optional(
      Type.Intersect([
        NextWiFiPasswordSchema,
        Type.Any({
          description:
            'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
        }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
        }),
      ]),
    ),
    TrustAnchors: Type.Optional(
      Type.Intersect([
        TrustAnchorListSchema,
        Type.Any({
          description:
            'The root certificates of your authentication server, which is installed on your devices and used to trust your authentication server during EAP negotiation.',
        }),
      ]),
    ),
  },
  { description: 'The network profile associated with a device.' },
)

export type NetworkProfile = Static<typeof NetworkProfileSchema>

export const GetNetworkProfileResponseSchema = Type.Object({
  NetworkProfile: Type.Optional(
    Type.Intersect([
      NetworkProfileSchema,
      Type.Any({ description: 'The network profile associated with a device.' }),
    ]),
  ),
})

export type GetNetworkProfileResponse = Static<typeof GetNetworkProfileResponseSchema>

export const GetNetworkProfileRequestSchema = Type.Object({
  NetworkProfileArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
  ]),
})

export type GetNetworkProfileRequest = Static<typeof GetNetworkProfileRequestSchema>

export const InvalidSecretsManagerResourceExceptionSchema = Type.Any()

export type InvalidSecretsManagerResourceException = Static<
  typeof InvalidSecretsManagerResourceExceptionSchema
>

export const EndOfMeetingReminderSchema = Type.Object(
  {
    ReminderAtMinutes: Type.Optional(
      Type.Intersect([
        EndOfMeetingReminderMinutesListSchema,
        Type.Any({
          description: 'A range of 3 to 15 minutes that determines when the reminder begins.',
        }),
      ]),
    ),
    ReminderType: Type.Optional(
      Type.Intersect([
        EndOfMeetingReminderTypeSchema,
        Type.Any({
          description: 'The type of sound that users hear during the end of meeting reminder. ',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether an end of meeting reminder is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  },
)

export type EndOfMeetingReminder = Static<typeof EndOfMeetingReminderSchema>

export const InstantBookingSchema = Type.Object(
  {
    DurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa. ',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether instant booking is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  },
)

export type InstantBooking = Static<typeof InstantBookingSchema>

export const RequireCheckInSchema = Type.Object(
  {
    ReleaseAfterMinutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether require check in is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  },
)

export type RequireCheckIn = Static<typeof RequireCheckInSchema>

export const MeetingRoomConfigurationSchema = Type.Object(
  {
    RoomUtilizationMetricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether room utilization metrics are enabled or not.' }),
      ]),
    ),
    EndOfMeetingReminder: Type.Optional(
      Type.Intersect([
        EndOfMeetingReminderSchema,
        Type.Any({
          description:
            'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
        }),
      ]),
    ),
    InstantBooking: Type.Optional(
      Type.Intersect([
        InstantBookingSchema,
        Type.Any({
          description:
            'Settings to automatically book the room if available for a configured duration when joining a meeting with Alexa. ',
        }),
      ]),
    ),
    RequireCheckIn: Type.Optional(
      Type.Intersect([
        RequireCheckInSchema,
        Type.Any({
          description:
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into. This makes the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
        }),
      ]),
    ),
  },
  { description: 'Meeting room settings of a room profile.' },
)

export type MeetingRoomConfiguration = Static<typeof MeetingRoomConfigurationSchema>

export const ProfileSchema = Type.Object(
  {
    ProfileArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a room profile.' })]),
    ),
    ProfileName: Type.Optional(
      Type.Intersect([ProfileNameSchema, Type.Any({ description: 'The name of a room profile.' })]),
    ),
    IsDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Retrieves if the profile is default or not.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The address of a room profile.' })]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({ description: 'The time zone of a room profile.' }),
      ]),
    ),
    DistanceUnit: Type.Optional(
      Type.Intersect([
        DistanceUnitSchema,
        Type.Any({ description: 'The distance unit of a room profile.' }),
      ]),
    ),
    TemperatureUnit: Type.Optional(
      Type.Intersect([
        TemperatureUnitSchema,
        Type.Any({ description: 'The temperature unit of a room profile.' }),
      ]),
    ),
    WakeWord: Type.Optional(
      Type.Intersect([
        WakeWordSchema,
        Type.Any({ description: 'The wake word of a room profile.' }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([
        DeviceLocaleSchema,
        Type.Any({
          description:
            'The locale of a room profile. (This is currently available only to a limited preview audience.)',
        }),
      ]),
    ),
    SetupModeDisabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The setup mode of a room profile.' }),
      ]),
    ),
    MaxVolumeLimit: Type.Optional(
      Type.Intersect([
        MaxVolumeLimitSchema,
        Type.Any({ description: 'The max volume limit of a room profile.' }),
      ]),
    ),
    PSTNEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The PSTN setting of a room profile.' }),
      ]),
    ),
    DataRetentionOptIn: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether data retention of the profile is enabled.' }),
      ]),
    ),
    AddressBookArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the address book.' })]),
    ),
    MeetingRoomConfiguration: Type.Optional(
      Type.Intersect([
        MeetingRoomConfigurationSchema,
        Type.Any({ description: 'Meeting room settings of a room profile.' }),
      ]),
    ),
  },
  { description: 'A room profile with attributes.' },
)

export type Profile = Static<typeof ProfileSchema>

export const GetProfileResponseSchema = Type.Object({
  Profile: Type.Optional(
    Type.Intersect([
      ProfileSchema,
      Type.Any({ description: 'The details of the room profile requested. Required.' }),
    ]),
  ),
})

export type GetProfileResponse = Static<typeof GetProfileResponseSchema>

export const GetProfileRequestSchema = Type.Object({
  ProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room profile for which to request details. Required.',
      }),
    ]),
  ),
})

export type GetProfileRequest = Static<typeof GetProfileRequestSchema>

export const RoomSchema = Type.Object(
  {
    RoomArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a room.' })]),
    ),
    RoomName: Type.Optional(
      Type.Intersect([RoomNameSchema, Type.Any({ description: 'The name of a room.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RoomDescriptionSchema,
        Type.Any({ description: 'The description of a room.' }),
      ]),
    ),
    ProviderCalendarId: Type.Optional(
      Type.Intersect([
        ProviderCalendarIdSchema,
        Type.Any({ description: 'The provider calendar ARN of a room.' }),
      ]),
    ),
    ProfileArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The profile ARN of a room.' })]),
    ),
  },
  { description: 'A room with attributes.' },
)

export type Room = Static<typeof RoomSchema>

export const GetRoomResponseSchema = Type.Object({
  Room: Type.Optional(
    Type.Intersect([RoomSchema, Type.Any({ description: 'The details of the room requested.' })]),
  ),
})

export type GetRoomResponse = Static<typeof GetRoomResponseSchema>

export const GetRoomRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the room for which to request details. Required.' }),
    ]),
  ),
})

export type GetRoomRequest = Static<typeof GetRoomRequestSchema>

export const RoomSkillParameterValueSchema = Type.String({ minLength: 1, maxLength: 512 })

export type RoomSkillParameterValue = Static<typeof RoomSkillParameterValueSchema>

export const RoomSkillParameterSchema = Type.Object(
  {
    ParameterKey: Type.Intersect([
      RoomSkillParameterKeySchema,
      Type.Any({
        description:
          'The parameter key of a room skill parameter. ParameterKey is an enumerated type that only takes “DEFAULT” or “SCOPE” as valid values.',
      }),
    ]),
    ParameterValue: Type.Intersect([
      RoomSkillParameterValueSchema,
      Type.Any({ description: 'The parameter value of a room skill parameter.' }),
    ]),
  },
  { description: 'A skill parameter associated with a room.' },
)

export type RoomSkillParameter = Static<typeof RoomSkillParameterSchema>

export const GetRoomSkillParameterResponseSchema = Type.Object({
  RoomSkillParameter: Type.Optional(
    Type.Intersect([
      RoomSkillParameterSchema,
      Type.Any({ description: 'The details of the room skill parameter requested. Required.' }),
    ]),
  ),
})

export type GetRoomSkillParameterResponse = Static<typeof GetRoomSkillParameterResponseSchema>

export const GetRoomSkillParameterRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room from which to get the room skill parameter details. ',
      }),
    ]),
  ),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({
      description:
        'The ARN of the skill from which to get the room skill parameter details. Required.',
    }),
  ]),
  ParameterKey: Type.Intersect([
    RoomSkillParameterKeySchema,
    Type.Any({ description: 'The room skill parameter key for which to get details. Required.' }),
  ]),
})

export type GetRoomSkillParameterRequest = Static<typeof GetRoomSkillParameterRequestSchema>

export const SkillGroupSchema = Type.Object(
  {
    SkillGroupArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a skill group.' })]),
    ),
    SkillGroupName: Type.Optional(
      Type.Intersect([
        SkillGroupNameSchema,
        Type.Any({ description: 'The name of a skill group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SkillGroupDescriptionSchema,
        Type.Any({ description: 'The description of a skill group.' }),
      ]),
    ),
  },
  { description: 'A skill group with attributes.' },
)

export type SkillGroup = Static<typeof SkillGroupSchema>

export const GetSkillGroupResponseSchema = Type.Object({
  SkillGroup: Type.Optional(
    Type.Intersect([
      SkillGroupSchema,
      Type.Any({ description: 'The details of the skill group requested. Required.' }),
    ]),
  ),
})

export type GetSkillGroupResponse = Static<typeof GetSkillGroupResponseSchema>

export const GetSkillGroupRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group for which to get details. Required.' }),
    ]),
  ),
})

export type GetSkillGroupRequest = Static<typeof GetSkillGroupRequestSchema>

export const BusinessReportStatusSchema = Type.Union([
  Type.Literal('RUNNING'),
  Type.Literal('SUCCEEDED'),
  Type.Literal('FAILED'),
])

export type BusinessReportStatus = Static<typeof BusinessReportStatusSchema>

export const BusinessReportFailureCodeSchema = Type.Union([
  Type.Literal('ACCESS_DENIED'),
  Type.Literal('NO_SUCH_BUCKET'),
  Type.Literal('INTERNAL_FAILURE'),
])

export type BusinessReportFailureCode = Static<typeof BusinessReportFailureCodeSchema>

export const BusinessReportS3PathSchema = Type.String()

export type BusinessReportS3Path = Static<typeof BusinessReportS3PathSchema>

export const BusinessReportS3LocationSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        BusinessReportS3PathSchema,
        Type.Any({ description: 'The path of the business report.' }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([
        CustomerS3BucketNameSchema,
        Type.Any({ description: 'The S3 bucket name of the output reports.' }),
      ]),
    ),
  },
  { description: 'The S3 location of the output reports.' },
)

export type BusinessReportS3Location = Static<typeof BusinessReportS3LocationSchema>

export const BusinessReportDeliveryTimeSchema = Type.String({ format: 'date-time' })

export type BusinessReportDeliveryTime = Static<typeof BusinessReportDeliveryTimeSchema>

export const BusinessReportDownloadUrlSchema = Type.String()

export type BusinessReportDownloadUrl = Static<typeof BusinessReportDownloadUrlSchema>

export const BusinessReportSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BusinessReportStatusSchema,
        Type.Any({
          description:
            'The status of the report generation execution (RUNNING, SUCCEEDED, or FAILED).',
        }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([
        BusinessReportFailureCodeSchema,
        Type.Any({ description: 'The failure code.' }),
      ]),
    ),
    S3Location: Type.Optional(
      Type.Intersect([
        BusinessReportS3LocationSchema,
        Type.Any({ description: 'The S3 location of the output reports.' }),
      ]),
    ),
    DeliveryTime: Type.Optional(
      Type.Intersect([
        BusinessReportDeliveryTimeSchema,
        Type.Any({ description: 'The time of report delivery.' }),
      ]),
    ),
    DownloadUrl: Type.Optional(
      Type.Intersect([
        BusinessReportDownloadUrlSchema,
        Type.Any({ description: 'The download link where a user can download the report.' }),
      ]),
    ),
  },
  { description: 'Usage report with specified parameters.' },
)

export type BusinessReport = Static<typeof BusinessReportSchema>

export const BusinessReportScheduleSchema = Type.Object(
  {
    ScheduleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the business report schedule.' }),
      ]),
    ),
    ScheduleName: Type.Optional(
      Type.Intersect([
        BusinessReportScheduleNameSchema,
        Type.Any({ description: 'The name identifier of the schedule.' }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        CustomerS3BucketNameSchema,
        Type.Any({ description: 'The S3 bucket name of the output reports.' }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({ description: 'The S3 key where the report is delivered.' }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        BusinessReportFormatSchema,
        Type.Any({
          description:
            'The format of the generated report (individual CSV files or zipped files of individual files).',
        }),
      ]),
    ),
    ContentRange: Type.Optional(
      Type.Intersect([
        BusinessReportContentRangeSchema,
        Type.Any({ description: 'The content range of the reports.' }),
      ]),
    ),
    Recurrence: Type.Optional(
      Type.Intersect([
        BusinessReportRecurrenceSchema,
        Type.Any({ description: 'The recurrence of the reports.' }),
      ]),
    ),
    LastBusinessReport: Type.Optional(
      Type.Intersect([
        BusinessReportSchema,
        Type.Any({
          description:
            'The details of the last business report delivery for a specified time interval.',
        }),
      ]),
    ),
  },
  { description: 'The schedule of the usage report.' },
)

export type BusinessReportSchedule = Static<typeof BusinessReportScheduleSchema>

export const BusinessReportScheduleListSchema = Type.Array(BusinessReportScheduleSchema)

export type BusinessReportScheduleList = Static<typeof BusinessReportScheduleListSchema>

export const NextTokenSchema = Type.String({ minLength: 1, maxLength: 1100 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListBusinessReportSchedulesResponseSchema = Type.Object({
  BusinessReportSchedules: Type.Optional(
    Type.Intersect([
      BusinessReportScheduleListSchema,
      Type.Any({ description: 'The schedule of the reports.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to list the remaining schedules from the previous API call.',
      }),
    ]),
  ),
})

export type ListBusinessReportSchedulesResponse = Static<
  typeof ListBusinessReportSchedulesResponseSchema
>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListBusinessReportSchedulesRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to list the remaining schedules from the previous API call.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of schedules listed in the call.' }),
    ]),
  ),
})

export type ListBusinessReportSchedulesRequest = Static<
  typeof ListBusinessReportSchedulesRequestSchema
>

export const ConferenceProvidersListSchema = Type.Array(ConferenceProviderSchema)

export type ConferenceProvidersList = Static<typeof ConferenceProvidersListSchema>

export const ListConferenceProvidersResponseSchema = Type.Object({
  ConferenceProviders: Type.Optional(
    Type.Intersect([
      ConferenceProvidersListSchema,
      Type.Any({ description: 'The conference providers.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
})

export type ListConferenceProvidersResponse = Static<typeof ListConferenceProvidersResponseSchema>

export const ListConferenceProvidersRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of conference providers to be returned, per paginated calls.',
      }),
    ]),
  ),
})

export type ListConferenceProvidersRequest = Static<typeof ListConferenceProvidersRequestSchema>

export const DeviceEventTypeSchema = Type.Union([
  Type.Literal('CONNECTION_STATUS'),
  Type.Literal('DEVICE_STATUS'),
])

export type DeviceEventType = Static<typeof DeviceEventTypeSchema>

export const DeviceEventValueSchema = Type.String()

export type DeviceEventValue = Static<typeof DeviceEventValueSchema>

export const DeviceEventTimeSchema = Type.String({ format: 'date-time' })

export type DeviceEventTime = Static<typeof DeviceEventTimeSchema>

export const DeviceEventSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        DeviceEventTypeSchema,
        Type.Any({ description: 'The type of device event.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        DeviceEventValueSchema,
        Type.Any({ description: 'The value of the event.' }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        DeviceEventTimeSchema,
        Type.Any({ description: 'The time (in epoch) when the event occurred. ' }),
      ]),
    ),
  },
  { description: 'The list of device events.' },
)

export type DeviceEvent = Static<typeof DeviceEventSchema>

export const DeviceEventListSchema = Type.Array(DeviceEventSchema)

export type DeviceEventList = Static<typeof DeviceEventListSchema>

export const ListDeviceEventsResponseSchema = Type.Object({
  DeviceEvents: Type.Optional(
    Type.Intersect([
      DeviceEventListSchema,
      Type.Any({ description: 'The device events requested for the device ARN.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
})

export type ListDeviceEventsResponse = Static<typeof ListDeviceEventsResponseSchema>

export const ListDeviceEventsRequestSchema = Type.Object({
  DeviceArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a device.' })]),
  EventType: Type.Optional(
    Type.Intersect([
      DeviceEventTypeSchema,
      Type.Any({
        description:
          "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults. When the end of results is reached, the response has a value of null.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. The default value is 50. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
      }),
    ]),
  ),
})

export type ListDeviceEventsRequest = Static<typeof ListDeviceEventsRequestSchema>

export const GatewayGroupSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the gateway group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        GatewayGroupNameSchema,
        Type.Any({ description: 'The name of the gateway group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        GatewayGroupDescriptionSchema,
        Type.Any({ description: 'The description of the gateway group.' }),
      ]),
    ),
  },
  { description: 'The summary of a gateway group.' },
)

export type GatewayGroupSummary = Static<typeof GatewayGroupSummarySchema>

export const GatewayGroupSummariesSchema = Type.Array(GatewayGroupSummarySchema)

export type GatewayGroupSummaries = Static<typeof GatewayGroupSummariesSchema>

export const ListGatewayGroupsResponseSchema = Type.Object({
  GatewayGroups: Type.Optional(
    Type.Intersect([
      GatewayGroupSummariesSchema,
      Type.Any({ description: 'The gateway groups in the list.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to paginate though multiple pages of gateway group summaries.',
      }),
    ]),
  ),
})

export type ListGatewayGroupsResponse = Static<typeof ListGatewayGroupsResponseSchema>

export const ListGatewayGroupsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to paginate though multiple pages of gateway group summaries.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of gateway group summaries to return. The default is 50.',
      }),
    ]),
  ),
})

export type ListGatewayGroupsRequest = Static<typeof ListGatewayGroupsRequestSchema>

export const GatewaySummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the gateway.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GatewayNameSchema, Type.Any({ description: 'The name of the gateway.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        GatewayDescriptionSchema,
        Type.Any({ description: 'The description of the gateway.' }),
      ]),
    ),
    GatewayGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the gateway group that the gateway is associated to.',
        }),
      ]),
    ),
    SoftwareVersion: Type.Optional(
      Type.Intersect([
        GatewayVersionSchema,
        Type.Any({
          description:
            'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
        }),
      ]),
    ),
  },
  { description: 'The summary of a gateway.' },
)

export type GatewaySummary = Static<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = Type.Array(GatewaySummarySchema)

export type GatewaySummaries = Static<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = Type.Object({
  Gateways: Type.Optional(
    Type.Intersect([
      GatewaySummariesSchema,
      Type.Any({ description: 'The gateways in the list.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to paginate though multiple pages of gateway summaries.',
      }),
    ]),
  ),
})

export type ListGatewaysResponse = Static<typeof ListGatewaysResponseSchema>

export const ListGatewaysRequestSchema = Type.Object({
  GatewayGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The gateway group ARN for which to list gateways.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token used to paginate though multiple pages of gateway summaries.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of gateway summaries to return. The default is 50.',
      }),
    ]),
  ),
})

export type ListGatewaysRequest = Static<typeof ListGatewaysRequestSchema>

export const SkillNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type SkillName = Static<typeof SkillNameSchema>

export const Boolean2Schema = Type.Boolean()

export type Boolean2 = Static<typeof Boolean2Schema>

export const EnablementTypeSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('PENDING')])

export type EnablementType = Static<typeof EnablementTypeSchema>

export const SkillTypeSchema = Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')])

export type SkillType = Static<typeof SkillTypeSchema>

export const SkillSummarySchema = Type.Object(
  {
    SkillId: Type.Optional(
      Type.Intersect([SkillIdSchema, Type.Any({ description: 'The ARN of the skill summary.' })]),
    ),
    SkillName: Type.Optional(
      Type.Intersect([SkillNameSchema, Type.Any({ description: 'The name of the skill.' })]),
    ),
    SupportsLinking: Type.Optional(
      Type.Intersect([Boolean2Schema, Type.Any({ description: 'Linking support for a skill.' })]),
    ),
    EnablementType: Type.Optional(
      Type.Intersect([
        EnablementTypeSchema,
        Type.Any({
          description:
            "Whether the skill is enabled under the user's account, or if it requires linking to be used.",
        }),
      ]),
    ),
    SkillType: Type.Optional(
      Type.Intersect([
        SkillTypeSchema,
        Type.Any({ description: 'Whether the skill is publicly available or is a private skill.' }),
      ]),
    ),
  },
  { description: 'The summary of skills.' },
)

export type SkillSummary = Static<typeof SkillSummarySchema>

export const SkillSummaryListSchema = Type.Array(SkillSummarySchema)

export type SkillSummaryList = Static<typeof SkillSummaryListSchema>

export const ListSkillsResponseSchema = Type.Object({
  SkillSummaries: Type.Optional(
    Type.Intersect([
      SkillSummaryListSchema,
      Type.Any({ description: 'The list of enabled skills requested. Required.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
})

export type ListSkillsResponse = Static<typeof ListSkillsResponseSchema>

export const EnablementTypeFilterSchema = Type.Union([
  Type.Literal('ENABLED'),
  Type.Literal('PENDING'),
])

export type EnablementTypeFilter = Static<typeof EnablementTypeFilterSchema>

export const SkillTypeFilterSchema = Type.Union([
  Type.Literal('PUBLIC'),
  Type.Literal('PRIVATE'),
  Type.Literal('ALL'),
])

export type SkillTypeFilter = Static<typeof SkillTypeFilterSchema>

export const SkillListMaxResultsSchema = Type.Integer({ minimum: 1, maximum: 10 })

export type SkillListMaxResults = Static<typeof SkillListMaxResultsSchema>

export const ListSkillsRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group for which to list enabled skills.' }),
    ]),
  ),
  EnablementType: Type.Optional(
    Type.Intersect([
      EnablementTypeFilterSchema,
      Type.Any({ description: "Whether the skill is enabled under the user's account." }),
    ]),
  ),
  SkillType: Type.Optional(
    Type.Intersect([
      SkillTypeFilterSchema,
      Type.Any({ description: 'Whether the skill is publicly available or is a private skill.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      SkillListMaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
})

export type ListSkillsRequest = Static<typeof ListSkillsRequestSchema>

export const CategoryIdSchema = Type.Integer({ minimum: 1 })

export type CategoryId = Static<typeof CategoryIdSchema>

export const CategoryNameSchema = Type.String()

export type CategoryName = Static<typeof CategoryNameSchema>

export const CategorySchema = Type.Object(
  {
    CategoryId: Type.Optional(
      Type.Intersect([
        CategoryIdSchema,
        Type.Any({ description: 'The ID of the skill store category.' }),
      ]),
    ),
    CategoryName: Type.Optional(
      Type.Intersect([
        CategoryNameSchema,
        Type.Any({ description: 'The name of the skill store category.' }),
      ]),
    ),
  },
  {
    description:
      'The skill store category that is shown. Alexa skills are assigned a specific skill category during creation, such as News, Social, and Sports.',
  },
)

export type Category = Static<typeof CategorySchema>

export const CategoryListSchema = Type.Array(CategorySchema)

export type CategoryList = Static<typeof CategoryListSchema>

export const ListSkillsStoreCategoriesResponseSchema = Type.Object({
  CategoryList: Type.Optional(
    Type.Intersect([CategoryListSchema, Type.Any({ description: 'The list of categories.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
})

export type ListSkillsStoreCategoriesResponse = Static<
  typeof ListSkillsStoreCategoriesResponseSchema
>

export const ListSkillsStoreCategoriesRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of categories returned, per paginated calls.' }),
    ]),
  ),
})

export type ListSkillsStoreCategoriesRequest = Static<typeof ListSkillsStoreCategoriesRequestSchema>

export const ShortDescriptionSchema = Type.String()

export type ShortDescription = Static<typeof ShortDescriptionSchema>

export const IconUrlSchema = Type.String()

export type IconUrl = Static<typeof IconUrlSchema>

export const UtteranceSchema = Type.String()

export type Utterance = Static<typeof UtteranceSchema>

export const SampleUtterancesSchema = Type.Array(UtteranceSchema)

export type SampleUtterances = Static<typeof SampleUtterancesSchema>

export const ProductDescriptionSchema = Type.String()

export type ProductDescription = Static<typeof ProductDescriptionSchema>

export const InvocationPhraseSchema = Type.String()

export type InvocationPhrase = Static<typeof InvocationPhraseSchema>

export const ReleaseDateSchema = Type.String()

export type ReleaseDate = Static<typeof ReleaseDateSchema>

export const EndUserLicenseAgreementSchema = Type.String()

export type EndUserLicenseAgreement = Static<typeof EndUserLicenseAgreementSchema>

export const GenericKeywordSchema = Type.String()

export type GenericKeyword = Static<typeof GenericKeywordSchema>

export const GenericKeywordsSchema = Type.Array(GenericKeywordSchema)

export type GenericKeywords = Static<typeof GenericKeywordsSchema>

export const BulletPointSchema = Type.String()

export type BulletPoint = Static<typeof BulletPointSchema>

export const BulletPointsSchema = Type.Array(BulletPointSchema)

export type BulletPoints = Static<typeof BulletPointsSchema>

export const NewInThisVersionBulletPointsSchema = Type.Array(BulletPointSchema)

export type NewInThisVersionBulletPoints = Static<typeof NewInThisVersionBulletPointsSchema>

export const SkillStoreTypeSchema = Type.String()

export type SkillStoreType = Static<typeof SkillStoreTypeSchema>

export const SkillTypesSchema = Type.Array(SkillStoreTypeSchema)

export type SkillTypes = Static<typeof SkillTypesSchema>

export const ReviewValueSchema = Type.String()

export type ReviewValue = Static<typeof ReviewValueSchema>

export const ReviewsSchema = Type.Record(Type.String(), ReviewValueSchema)

export type Reviews = Static<typeof ReviewsSchema>

export const DeveloperNameSchema = Type.String()

export type DeveloperName = Static<typeof DeveloperNameSchema>

export const PrivacyPolicySchema = Type.String()

export type PrivacyPolicy = Static<typeof PrivacyPolicySchema>

export const UrlSchema = Type.String()

export type Url = Static<typeof UrlSchema>

export const DeveloperInfoSchema = Type.Object(
  {
    DeveloperName: Type.Optional(
      Type.Intersect([
        DeveloperNameSchema,
        Type.Any({ description: 'The name of the developer.' }),
      ]),
    ),
    PrivacyPolicy: Type.Optional(
      Type.Intersect([
        PrivacyPolicySchema,
        Type.Any({ description: 'The URL of the privacy policy.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email of the developer.' })]),
    ),
    Url: Type.Optional(
      Type.Intersect([UrlSchema, Type.Any({ description: 'The website of the developer.' })]),
    ),
  },
  { description: 'The details about the developer that published the skill.' },
)

export type DeveloperInfo = Static<typeof DeveloperInfoSchema>

export const SkillDetailsSchema = Type.Object(
  {
    ProductDescription: Type.Optional(
      Type.Intersect([
        ProductDescriptionSchema,
        Type.Any({ description: 'The description of the product.' }),
      ]),
    ),
    InvocationPhrase: Type.Optional(
      Type.Intersect([
        InvocationPhraseSchema,
        Type.Any({ description: 'The phrase used to trigger the skill.' }),
      ]),
    ),
    ReleaseDate: Type.Optional(
      Type.Intersect([
        ReleaseDateSchema,
        Type.Any({ description: 'The date when the skill was released.' }),
      ]),
    ),
    EndUserLicenseAgreement: Type.Optional(
      Type.Intersect([
        EndUserLicenseAgreementSchema,
        Type.Any({ description: 'The URL of the end user license agreement.' }),
      ]),
    ),
    GenericKeywords: Type.Optional(
      Type.Intersect([
        GenericKeywordsSchema,
        Type.Any({
          description:
            'The generic keywords associated with the skill that can be used to find a skill.',
        }),
      ]),
    ),
    BulletPoints: Type.Optional(
      Type.Intersect([
        BulletPointsSchema,
        Type.Any({
          description: 'The details about what the skill supports organized as bullet points.',
        }),
      ]),
    ),
    NewInThisVersionBulletPoints: Type.Optional(
      Type.Intersect([
        NewInThisVersionBulletPointsSchema,
        Type.Any({ description: 'The updates added in bullet points.' }),
      ]),
    ),
    SkillTypes: Type.Optional(
      Type.Intersect([SkillTypesSchema, Type.Any({ description: 'The types of skills.' })]),
    ),
    Reviews: Type.Optional(
      Type.Intersect([
        ReviewsSchema,
        Type.Any({
          description:
            '<p> <i>This member has been deprecated.</i> </p> <p>The list of reviews for the skill, including Key and Value pair.</p>',
        }),
      ]),
    ),
    DeveloperInfo: Type.Optional(
      Type.Intersect([
        DeveloperInfoSchema,
        Type.Any({ description: 'The details about the developer that published the skill.' }),
      ]),
    ),
  },
  { description: 'Granular information about the skill.' },
)

export type SkillDetails = Static<typeof SkillDetailsSchema>

export const SkillsStoreSkillSchema = Type.Object(
  {
    SkillId: Type.Optional(
      Type.Intersect([SkillIdSchema, Type.Any({ description: 'The ARN of the skill.' })]),
    ),
    SkillName: Type.Optional(
      Type.Intersect([SkillNameSchema, Type.Any({ description: 'The name of the skill.' })]),
    ),
    ShortDescription: Type.Optional(
      Type.Intersect([
        ShortDescriptionSchema,
        Type.Any({ description: 'Short description about the skill.' }),
      ]),
    ),
    IconUrl: Type.Optional(
      Type.Intersect([
        IconUrlSchema,
        Type.Any({ description: 'The URL where the skill icon resides.' }),
      ]),
    ),
    SampleUtterances: Type.Optional(
      Type.Intersect([
        SampleUtterancesSchema,
        Type.Any({ description: 'Sample utterances that interact with the skill.' }),
      ]),
    ),
    SkillDetails: Type.Optional(
      Type.Intersect([
        SkillDetailsSchema,
        Type.Any({ description: 'Information about the skill.' }),
      ]),
    ),
    SupportsLinking: Type.Optional(
      Type.Intersect([Boolean2Schema, Type.Any({ description: 'Linking support for a skill.' })]),
    ),
  },
  { description: 'The detailed information about an Alexa skill.' },
)

export type SkillsStoreSkill = Static<typeof SkillsStoreSkillSchema>

export const SkillsStoreSkillListSchema = Type.Array(SkillsStoreSkillSchema)

export type SkillsStoreSkillList = Static<typeof SkillsStoreSkillListSchema>

export const ListSkillsStoreSkillsByCategoryResponseSchema = Type.Object({
  SkillsStoreSkills: Type.Optional(
    Type.Intersect([
      SkillsStoreSkillListSchema,
      Type.Any({ description: 'The skill store skills.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
})

export type ListSkillsStoreSkillsByCategoryResponse = Static<
  typeof ListSkillsStoreSkillsByCategoryResponseSchema
>

export const ListSkillsStoreSkillsByCategoryRequestSchema = Type.Object({
  CategoryId: Type.Intersect([
    CategoryIdSchema,
    Type.Any({
      description: 'The category ID for which the skills are being retrieved from the skill store.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      SkillListMaxResultsSchema,
      Type.Any({ description: 'The maximum number of skills returned per paginated calls.' }),
    ]),
  ),
})

export type ListSkillsStoreSkillsByCategoryRequest = Static<
  typeof ListSkillsStoreSkillsByCategoryRequestSchema
>

export const ApplianceFriendlyNameSchema = Type.String()

export type ApplianceFriendlyName = Static<typeof ApplianceFriendlyNameSchema>

export const ApplianceDescriptionSchema = Type.String()

export type ApplianceDescription = Static<typeof ApplianceDescriptionSchema>

export const ApplianceManufacturerNameSchema = Type.String()

export type ApplianceManufacturerName = Static<typeof ApplianceManufacturerNameSchema>

export const SmartHomeApplianceSchema = Type.Object(
  {
    FriendlyName: Type.Optional(
      Type.Intersect([
        ApplianceFriendlyNameSchema,
        Type.Any({ description: 'The friendly name of the smart home appliance.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ApplianceDescriptionSchema,
        Type.Any({ description: 'The description of the smart home appliance.' }),
      ]),
    ),
    ManufacturerName: Type.Optional(
      Type.Intersect([
        ApplianceManufacturerNameSchema,
        Type.Any({ description: 'The name of the manufacturer of the smart home appliance.' }),
      ]),
    ),
  },
  {
    description:
      'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
  },
)

export type SmartHomeAppliance = Static<typeof SmartHomeApplianceSchema>

export const SmartHomeApplianceListSchema = Type.Array(SmartHomeApplianceSchema)

export type SmartHomeApplianceList = Static<typeof SmartHomeApplianceListSchema>

export const ListSmartHomeAppliancesResponseSchema = Type.Object({
  SmartHomeAppliances: Type.Optional(
    Type.Intersect([
      SmartHomeApplianceListSchema,
      Type.Any({ description: 'The smart home appliances.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
})

export type ListSmartHomeAppliancesResponse = Static<typeof ListSmartHomeAppliancesResponseSchema>

export const ListSmartHomeAppliancesRequestSchema = Type.Object({
  RoomArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The room that the appliances are associated with.' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of appliances to be returned, per paginated calls.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([NextTokenSchema, Type.Any({ description: 'The tokens used for pagination.' })]),
  ),
})

export type ListSmartHomeAppliancesRequest = Static<typeof ListSmartHomeAppliancesRequestSchema>

export const ListTagsResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags requested for the specified resource.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
})

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = Type.Object({
  Arn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the specified resource for which to list tags.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. ',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
})

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const PutConferencePreferenceResponseSchema = Type.Object({})

export type PutConferencePreferenceResponse = Static<typeof PutConferencePreferenceResponseSchema>

export const PutConferencePreferenceRequestSchema = Type.Object({
  ConferencePreference: Type.Intersect([
    ConferencePreferenceSchema,
    Type.Any({ description: 'The conference preference of a specific conference provider.' }),
  ]),
})

export type PutConferencePreferenceRequest = Static<typeof PutConferencePreferenceRequestSchema>

export const PutInvitationConfigurationResponseSchema = Type.Object({})

export type PutInvitationConfigurationResponse = Static<
  typeof PutInvitationConfigurationResponseSchema
>

export const PutInvitationConfigurationRequestSchema = Type.Object({
  OrganizationName: Type.Intersect([
    OrganizationNameSchema,
    Type.Any({
      description: 'The name of the organization sending the enrollment invite to a user.',
    }),
  ]),
  ContactEmail: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email ID of the organization or individual contact that the enrolled user can use. ',
      }),
    ]),
  ),
  PrivateSkillIds: Type.Optional(
    Type.Intersect([
      ShortSkillIdListSchema,
      Type.Any({
        description:
          'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
      }),
    ]),
  ),
})

export type PutInvitationConfigurationRequest = Static<
  typeof PutInvitationConfigurationRequestSchema
>

export const PutRoomSkillParameterResponseSchema = Type.Object({})

export type PutRoomSkillParameterResponse = Static<typeof PutRoomSkillParameterResponseSchema>

export const PutRoomSkillParameterRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room associated with the room skill parameter. Required.',
      }),
    ]),
  ),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({
      description: 'The ARN of the skill associated with the room skill parameter. Required.',
    }),
  ]),
  RoomSkillParameter: Type.Intersect([
    RoomSkillParameterSchema,
    Type.Any({ description: 'The updated room skill parameter. Required.' }),
  ]),
})

export type PutRoomSkillParameterRequest = Static<typeof PutRoomSkillParameterRequestSchema>

export const PutSkillAuthorizationResponseSchema = Type.Object({})

export type PutSkillAuthorizationResponse = Static<typeof PutSkillAuthorizationResponseSchema>

export const ValueSchema = Type.String({ minLength: 1 })

export type Value = Static<typeof ValueSchema>

export const AuthorizationResultSchema = Type.Record(Type.String(), ValueSchema)

export type AuthorizationResult = Static<typeof AuthorizationResultSchema>

export const PutSkillAuthorizationRequestSchema = Type.Object({
  AuthorizationResult: Type.Intersect([
    AuthorizationResultSchema,
    Type.Any({
      description:
        'The authorization result specific to OAUTH code grant output. "Code” must be populated in the AuthorizationResult map to establish the authorization.',
    }),
  ]),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The unique identifier of a skill.' }),
  ]),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The room that the skill is authorized for.' }),
    ]),
  ),
})

export type PutSkillAuthorizationRequest = Static<typeof PutSkillAuthorizationRequestSchema>

export const UnauthorizedExceptionSchema = Type.Any()

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const RegisterAVSDeviceResponseSchema = Type.Object({
  DeviceArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the device.' })]),
  ),
})

export type RegisterAVSDeviceResponse = Static<typeof RegisterAVSDeviceResponseSchema>

export const ClientIdSchema = Type.String({ pattern: '^\\S\\+\\{1,256\\}$' })

export type ClientId = Static<typeof ClientIdSchema>

export const UserCodeSchema = Type.String({ minLength: 1, maxLength: 128 })

export type UserCode = Static<typeof UserCodeSchema>

export const ProductIdSchema = Type.String({ pattern: '^[a-zA-Z0-9_]{1,256}$' })

export type ProductId = Static<typeof ProductIdSchema>

export const DeviceSerialNumberForAVSSchema = Type.String({ pattern: '^[a-zA-Z0-9]{1,50}$' })

export type DeviceSerialNumberForAVS = Static<typeof DeviceSerialNumberForAVSSchema>

export const AmazonIdSchema = Type.String({ pattern: '[a-zA-Z0-9]{1,18}' })

export type AmazonId = Static<typeof AmazonIdSchema>

export const RegisterAVSDeviceRequestSchema = Type.Object({
  ClientId: Type.Intersect([
    ClientIdSchema,
    Type.Any({
      description:
        'The client ID of the OEM used for code-based linking authorization on an AVS device.',
    }),
  ]),
  UserCode: Type.Intersect([
    UserCodeSchema,
    Type.Any({
      description:
        'The code that is obtained after your AVS device has made a POST request to LWA as a part of the Device Authorization Request component of the OAuth code-based linking specification.',
    }),
  ]),
  ProductId: Type.Intersect([
    ProductIdSchema,
    Type.Any({
      description: 'The product ID used to identify your AVS device during authorization.',
    }),
  ]),
  DeviceSerialNumber: Type.Optional(
    Type.Intersect([
      DeviceSerialNumberForAVSSchema,
      Type.Any({
        description:
          'The key generated by the OEM that uniquely identifies a specified instance of your AVS device.',
      }),
    ]),
  ),
  AmazonId: Type.Intersect([
    AmazonIdSchema,
    Type.Any({
      description:
        "The device type ID for your AVS device generated by Amazon when the OEM creates a new product on Amazon's Developer Console.",
    }),
  ]),
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the room with which to associate your AVS device.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tags to be added to the specified resource. Do not provide system tags.',
      }),
    ]),
  ),
})

export type RegisterAVSDeviceRequest = Static<typeof RegisterAVSDeviceRequestSchema>

export const InvalidDeviceExceptionSchema = Type.Any()

export type InvalidDeviceException = Static<typeof InvalidDeviceExceptionSchema>

export const RejectSkillResponseSchema = Type.Object({})

export type RejectSkillResponse = Static<typeof RejectSkillResponseSchema>

export const RejectSkillRequestSchema = Type.Object({
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The unique identifier of the skill.' }),
  ]),
})

export type RejectSkillRequest = Static<typeof RejectSkillRequestSchema>

export const RoomSkillParametersSchema = Type.Array(RoomSkillParameterSchema)

export type RoomSkillParameters = Static<typeof RoomSkillParametersSchema>

export const ResolveRoomResponseSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the room from which the skill request was invoked.' }),
    ]),
  ),
  RoomName: Type.Optional(
    Type.Intersect([
      RoomNameSchema,
      Type.Any({ description: 'The name of the room from which the skill request was invoked.' }),
    ]),
  ),
  RoomSkillParameters: Type.Optional(
    Type.Intersect([
      RoomSkillParametersSchema,
      Type.Any({ description: 'Response to get the room profile request. Required.' }),
    ]),
  ),
})

export type ResolveRoomResponse = Static<typeof ResolveRoomResponseSchema>

export const UserIdSchema = Type.String({ pattern: 'amzn1\\.[A-Za-z0-9+-\\/=.]{1,300}' })

export type UserId = Static<typeof UserIdSchema>

export const ResolveRoomRequestSchema = Type.Object({
  UserId: Type.Intersect([
    UserIdSchema,
    Type.Any({ description: 'The ARN of the user. Required.' }),
  ]),
  SkillId: Type.Intersect([
    SkillIdSchema,
    Type.Any({ description: 'The ARN of the skill that was requested. Required.' }),
  ]),
})

export type ResolveRoomRequest = Static<typeof ResolveRoomRequestSchema>

export const RevokeInvitationResponseSchema = Type.Object({})

export type RevokeInvitationResponse = Static<typeof RevokeInvitationResponseSchema>

export const RevokeInvitationRequestSchema = Type.Object({
  UserArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the user for whom to revoke an enrollment invitation. Required.',
      }),
    ]),
  ),
  EnrollmentId: Type.Optional(
    Type.Intersect([
      EnrollmentIdSchema,
      Type.Any({ description: 'The ARN of the enrollment invitation to revoke. Required.' }),
    ]),
  ),
})

export type RevokeInvitationRequest = Static<typeof RevokeInvitationRequestSchema>

export const AddressBookDataSchema = Type.Object(
  {
    AddressBookArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the address book.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AddressBookNameSchema,
        Type.Any({ description: 'The name of the address book.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AddressBookDescriptionSchema,
        Type.Any({ description: 'The description of the address book.' }),
      ]),
    ),
  },
  { description: 'Information related to an address book.' },
)

export type AddressBookData = Static<typeof AddressBookDataSchema>

export const AddressBookDataListSchema = Type.Array(AddressBookDataSchema)

export type AddressBookDataList = Static<typeof AddressBookDataListSchema>

export const TotalCountSchema = Type.Integer()

export type TotalCount = Static<typeof TotalCountSchema>

export const SearchAddressBooksResponseSchema = Type.Object({
  AddressBooks: Type.Optional(
    Type.Intersect([
      AddressBookDataListSchema,
      Type.Any({
        description:
          'The address books that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of address books returned.' }),
    ]),
  ),
})

export type SearchAddressBooksResponse = Static<typeof SearchAddressBooksResponseSchema>

export const FilterKeySchema = Type.String({ minLength: 1, maxLength: 500 })

export type FilterKey = Static<typeof FilterKeySchema>

export const FilterValueSchema = Type.String({ minLength: 1, maxLength: 500 })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValueListSchema = Type.Array(FilterValueSchema, { maxItems: 50 })

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterSchema = Type.Object(
  {
    Key: Type.Intersect([FilterKeySchema, Type.Any({ description: 'The key of a filter.' })]),
    Values: Type.Intersect([
      FilterValueListSchema,
      Type.Any({ description: 'The values of a filter.' }),
    ]),
  },
  {
    description:
      'A filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { maxItems: 25 })

export type FilterList = Static<typeof FilterListSchema>

export const SortKeySchema = Type.String({ minLength: 1, maxLength: 500 })

export type SortKey = Static<typeof SortKeySchema>

export const SortValueSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])

export type SortValue = Static<typeof SortValueSchema>

export const SortSchema = Type.Object(
  {
    Key: Type.Intersect([
      SortKeySchema,
      Type.Any({ description: 'The sort key of a sort object.' }),
    ]),
    Value: Type.Intersect([
      SortValueSchema,
      Type.Any({ description: 'The sort value of a sort object.' }),
    ]),
  },
  { description: 'An object representing a sort criteria. ' },
)

export type Sort = Static<typeof SortSchema>

export const SortListSchema = Type.Array(SortSchema, { maxItems: 25 })

export type SortList = Static<typeof SortListSchema>

export const SearchAddressBooksRequestSchema = Type.Object({
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
})

export type SearchAddressBooksRequest = Static<typeof SearchAddressBooksRequestSchema>

export const ContactDataSchema = Type.Object(
  {
    ContactArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the contact.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({ description: 'The name of the contact to display on the console.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({
          description: 'The first name of the contact, used to call the contact on the device.',
        }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({
          description: 'The last name of the contact, used to call the contact on the device.',
        }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        RawPhoneNumberSchema,
        Type.Any({
          description:
            'The phone number of the contact. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        }),
      ]),
    ),
    PhoneNumbers: Type.Optional(
      Type.Intersect([
        PhoneNumberListSchema,
        Type.Any({ description: 'The list of phone numbers for the contact.' }),
      ]),
    ),
    SipAddresses: Type.Optional(
      Type.Intersect([
        SipAddressListSchema,
        Type.Any({ description: 'The list of SIP addresses for the contact.' }),
      ]),
    ),
  },
  { description: 'Information related to a contact.' },
)

export type ContactData = Static<typeof ContactDataSchema>

export const ContactDataListSchema = Type.Array(ContactDataSchema)

export type ContactDataList = Static<typeof ContactDataListSchema>

export const SearchContactsResponseSchema = Type.Object({
  Contacts: Type.Optional(
    Type.Intersect([
      ContactDataListSchema,
      Type.Any({
        description: 'The contacts that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of contacts returned.' }),
    ]),
  ),
})

export type SearchContactsResponse = Static<typeof SearchContactsResponseSchema>

export const SearchContactsRequestSchema = Type.Object({
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
})

export type SearchContactsRequest = Static<typeof SearchContactsRequestSchema>

export const DeviceRoomNameSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 1,
  maxLength: 100,
})

export type DeviceRoomName = Static<typeof DeviceRoomNameSchema>

export const DeviceDataCreatedTimeSchema = Type.String({ format: 'date-time' })

export type DeviceDataCreatedTime = Static<typeof DeviceDataCreatedTimeSchema>

export const DeviceDataSchema = Type.Object(
  {
    DeviceArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a device.' })]),
    ),
    DeviceSerialNumber: Type.Optional(
      Type.Intersect([
        DeviceSerialNumberSchema,
        Type.Any({ description: 'The serial number of a device.' }),
      ]),
    ),
    DeviceType: Type.Optional(
      Type.Intersect([DeviceTypeSchema, Type.Any({ description: 'The type of a device.' })]),
    ),
    DeviceName: Type.Optional(
      Type.Intersect([DeviceNameSchema, Type.Any({ description: 'The name of a device.' })]),
    ),
    SoftwareVersion: Type.Optional(
      Type.Intersect([
        SoftwareVersionSchema,
        Type.Any({ description: 'The software version of a device.' }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([MacAddressSchema, Type.Any({ description: 'The MAC address of a device.' })]),
    ),
    DeviceStatus: Type.Optional(
      Type.Intersect([DeviceStatusSchema, Type.Any({ description: 'The status of a device.' })]),
    ),
    NetworkProfileArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
      ]),
    ),
    NetworkProfileName: Type.Optional(
      Type.Intersect([
        NetworkProfileNameSchema,
        Type.Any({ description: 'The name of the network profile associated with a device.' }),
      ]),
    ),
    RoomArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The room ARN associated with a device.' }),
      ]),
    ),
    RoomName: Type.Optional(
      Type.Intersect([
        DeviceRoomNameSchema,
        Type.Any({ description: 'The name of the room associated with a device.' }),
      ]),
    ),
    DeviceStatusInfo: Type.Optional(
      Type.Intersect([
        DeviceStatusInfoSchema,
        Type.Any({ description: "Detailed information about a device's status." }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DeviceDataCreatedTimeSchema,
        Type.Any({ description: 'The time (in epoch) when the device data was created.' }),
      ]),
    ),
  },
  { description: 'Device attributes.' },
)

export type DeviceData = Static<typeof DeviceDataSchema>

export const DeviceDataListSchema = Type.Array(DeviceDataSchema)

export type DeviceDataList = Static<typeof DeviceDataListSchema>

export const SearchDevicesResponseSchema = Type.Object({
  Devices: Type.Optional(
    Type.Intersect([
      DeviceDataListSchema,
      Type.Any({
        description: 'The devices that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of devices returned.' }),
    ]),
  ),
})

export type SearchDevicesResponse = Static<typeof SearchDevicesResponseSchema>

export const SearchDevicesRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
      }),
    ]),
  ),
})

export type SearchDevicesRequest = Static<typeof SearchDevicesRequestSchema>

export const NetworkProfileDataSchema = Type.Object(
  {
    NetworkProfileArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
      ]),
    ),
    NetworkProfileName: Type.Optional(
      Type.Intersect([
        NetworkProfileNameSchema,
        Type.Any({ description: 'The name of the network profile associated with a device.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NetworkProfileDescriptionSchema,
        Type.Any({ description: "Detailed information about a device's network profile." }),
      ]),
    ),
    Ssid: Type.Optional(
      Type.Intersect([
        NetworkSsidSchema,
        Type.Any({ description: 'The SSID of the Wi-Fi network.' }),
      ]),
    ),
    SecurityType: Type.Optional(
      Type.Intersect([
        NetworkSecurityTypeSchema,
        Type.Any({
          description:
            'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
        }),
      ]),
    ),
    EapMethod: Type.Optional(
      Type.Intersect([
        NetworkEapMethodSchema,
        Type.Any({
          description:
            'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
        }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices.',
        }),
      ]),
    ),
  },
  { description: 'The data associated with a network profile.' },
)

export type NetworkProfileData = Static<typeof NetworkProfileDataSchema>

export const NetworkProfileDataListSchema = Type.Array(NetworkProfileDataSchema)

export type NetworkProfileDataList = Static<typeof NetworkProfileDataListSchema>

export const SearchNetworkProfilesResponseSchema = Type.Object({
  NetworkProfiles: Type.Optional(
    Type.Intersect([
      NetworkProfileDataListSchema,
      Type.Any({
        description:
          'The network profiles that meet the specified set of filter criteria, in sort order. It is a list of NetworkProfileData objects. ',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of network profiles returned.' }),
    ]),
  ),
})

export type SearchNetworkProfilesResponse = Static<typeof SearchNetworkProfilesResponseSchema>

export const SearchNetworkProfilesRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults. ',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
      }),
    ]),
  ),
})

export type SearchNetworkProfilesRequest = Static<typeof SearchNetworkProfilesRequestSchema>

export const ProfileDataSchema = Type.Object(
  {
    ProfileArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a room profile.' })]),
    ),
    ProfileName: Type.Optional(
      Type.Intersect([ProfileNameSchema, Type.Any({ description: 'The name of a room profile.' })]),
    ),
    IsDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Retrieves if the profile data is default or not.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The address of a room profile.' })]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({ description: 'The time zone of a room profile.' }),
      ]),
    ),
    DistanceUnit: Type.Optional(
      Type.Intersect([
        DistanceUnitSchema,
        Type.Any({ description: 'The distance unit of a room profile.' }),
      ]),
    ),
    TemperatureUnit: Type.Optional(
      Type.Intersect([
        TemperatureUnitSchema,
        Type.Any({ description: 'The temperature unit of a room profile.' }),
      ]),
    ),
    WakeWord: Type.Optional(
      Type.Intersect([
        WakeWordSchema,
        Type.Any({ description: 'The wake word of a room profile.' }),
      ]),
    ),
    Locale: Type.Optional(
      Type.Intersect([
        DeviceLocaleSchema,
        Type.Any({
          description:
            'The locale of a room profile. (This is currently available only to a limited preview audience.)',
        }),
      ]),
    ),
  },
  { description: 'The data of a room profile.' },
)

export type ProfileData = Static<typeof ProfileDataSchema>

export const ProfileDataListSchema = Type.Array(ProfileDataSchema)

export type ProfileDataList = Static<typeof ProfileDataListSchema>

export const SearchProfilesResponseSchema = Type.Object({
  Profiles: Type.Optional(
    Type.Intersect([
      ProfileDataListSchema,
      Type.Any({
        description: 'The profiles that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of room profiles returned.' }),
    ]),
  ),
})

export type SearchProfilesResponse = Static<typeof SearchProfilesResponseSchema>

export const SearchProfilesRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
      }),
    ]),
  ),
})

export type SearchProfilesRequest = Static<typeof SearchProfilesRequestSchema>

export const RoomDataSchema = Type.Object(
  {
    RoomArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a room.' })]),
    ),
    RoomName: Type.Optional(
      Type.Intersect([RoomNameSchema, Type.Any({ description: 'The name of a room.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RoomDescriptionSchema,
        Type.Any({ description: 'The description of a room.' }),
      ]),
    ),
    ProviderCalendarId: Type.Optional(
      Type.Intersect([
        ProviderCalendarIdSchema,
        Type.Any({ description: 'The provider calendar ARN of a room.' }),
      ]),
    ),
    ProfileArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The profile ARN of a room.' })]),
    ),
    ProfileName: Type.Optional(
      Type.Intersect([ProfileNameSchema, Type.Any({ description: 'The profile name of a room.' })]),
    ),
  },
  { description: 'The data of a room.' },
)

export type RoomData = Static<typeof RoomDataSchema>

export const RoomDataListSchema = Type.Array(RoomDataSchema)

export type RoomDataList = Static<typeof RoomDataListSchema>

export const SearchRoomsResponseSchema = Type.Object({
  Rooms: Type.Optional(
    Type.Intersect([
      RoomDataListSchema,
      Type.Any({
        description: 'The rooms that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of rooms returned.' }),
    ]),
  ),
})

export type SearchRoomsResponse = Static<typeof SearchRoomsResponseSchema>

export const SearchRoomsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
      }),
    ]),
  ),
})

export type SearchRoomsRequest = Static<typeof SearchRoomsRequestSchema>

export const SkillGroupDataSchema = Type.Object(
  {
    SkillGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The skill group ARN of a skill group.' }),
      ]),
    ),
    SkillGroupName: Type.Optional(
      Type.Intersect([
        SkillGroupNameSchema,
        Type.Any({ description: 'The skill group name of a skill group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SkillGroupDescriptionSchema,
        Type.Any({ description: 'The description of a skill group.' }),
      ]),
    ),
  },
  { description: 'The attributes of a skill group.' },
)

export type SkillGroupData = Static<typeof SkillGroupDataSchema>

export const SkillGroupDataListSchema = Type.Array(SkillGroupDataSchema)

export type SkillGroupDataList = Static<typeof SkillGroupDataListSchema>

export const SearchSkillGroupsResponseSchema = Type.Object({
  SkillGroups: Type.Optional(
    Type.Intersect([
      SkillGroupDataListSchema,
      Type.Any({ description: 'The skill groups that meet the filter criteria, in sort order.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of skill groups returned.' }),
    ]),
  ),
})

export type SearchSkillGroupsResponse = Static<typeof SearchSkillGroupsResponseSchema>

export const SearchSkillGroupsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
      }),
    ]),
  ),
})

export type SearchSkillGroupsRequest = Static<typeof SearchSkillGroupsRequestSchema>

export const EnrollmentStatusSchema = Type.Union([
  Type.Literal('INITIALIZED'),
  Type.Literal('PENDING'),
  Type.Literal('REGISTERED'),
  Type.Literal('DISASSOCIATING'),
  Type.Literal('DEREGISTERING'),
])

export type EnrollmentStatus = Static<typeof EnrollmentStatusSchema>

export const UserDataSchema = Type.Object(
  {
    UserArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of a user.' })]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([UserFirstNameSchema, Type.Any({ description: 'The first name of a user.' })]),
    ),
    LastName: Type.Optional(
      Type.Intersect([UserLastNameSchema, Type.Any({ description: 'The last name of a user.' })]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email of a user.' })]),
    ),
    EnrollmentStatus: Type.Optional(
      Type.Intersect([
        EnrollmentStatusSchema,
        Type.Any({ description: 'The enrollment status of a user.' }),
      ]),
    ),
    EnrollmentId: Type.Optional(
      Type.Intersect([
        EnrollmentIdSchema,
        Type.Any({ description: 'The enrollment ARN of a user.' }),
      ]),
    ),
  },
  { description: 'Information related to a user.' },
)

export type UserData = Static<typeof UserDataSchema>

export const UserDataListSchema = Type.Array(UserDataSchema)

export type UserDataList = Static<typeof UserDataListSchema>

export const SearchUsersResponseSchema = Type.Object({
  Users: Type.Optional(
    Type.Intersect([
      UserDataListSchema,
      Type.Any({
        description: 'The users that meet the specified set of filter criteria, in sort order.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token returned to indicate that there is more data available.',
      }),
    ]),
  ),
  TotalCount: Type.Optional(
    Type.Intersect([
      TotalCountSchema,
      Type.Any({ description: 'The total number of users returned.' }),
    ]),
  ),
})

export type SearchUsersResponse = Static<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. Required.',
      }),
    ]),
  ),
  Filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
      }),
    ]),
  ),
  SortCriteria: Type.Optional(
    Type.Intersect([
      SortListSchema,
      Type.Any({
        description:
          'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
      }),
    ]),
  ),
})

export type SearchUsersRequest = Static<typeof SearchUsersRequestSchema>

export const SendAnnouncementResponseSchema = Type.Object({
  AnnouncementArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The identifier of the announcement.' })]),
  ),
})

export type SendAnnouncementResponse = Static<typeof SendAnnouncementResponseSchema>

export const LocaleSchema = Type.Literal('en-US')

export type Locale = Static<typeof LocaleSchema>

export const TextValueSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 4096,
})

export type TextValue = Static<typeof TextValueSchema>

export const TextSchema = Type.Object(
  {
    Locale: Type.Intersect([
      LocaleSchema,
      Type.Any({ description: 'The locale of the text message. Currently, en-US is supported.' }),
    ]),
    Value: Type.Intersect([
      TextValueSchema,
      Type.Any({ description: 'The value of the text message.' }),
    ]),
  },
  { description: 'The text message.' },
)

export type Text = Static<typeof TextSchema>

export const TextListSchema = Type.Array(TextSchema, { maxItems: 1 })

export type TextList = Static<typeof TextListSchema>

export const SsmlValueSchema = Type.String({
  pattern:
    '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
  minLength: 0,
  maxLength: 4096,
})

export type SsmlValue = Static<typeof SsmlValueSchema>

export const SsmlSchema = Type.Object(
  {
    Locale: Type.Intersect([
      LocaleSchema,
      Type.Any({ description: 'The locale of the SSML message. Currently, en-US is supported.' }),
    ]),
    Value: Type.Intersect([
      SsmlValueSchema,
      Type.Any({
        description:
          'The value of the SSML message in the correct SSML format. The audio tag is not supported.',
      }),
    ]),
  },
  {
    description:
      'The SSML message. For more information, see <a href="https://developer.amazon.com/docs/custom-skills/speech-synthesis-markup-language-ssml-reference.html">SSML Reference</a>.',
  },
)

export type Ssml = Static<typeof SsmlSchema>

export const SsmlListSchema = Type.Array(SsmlSchema, { maxItems: 1 })

export type SsmlList = Static<typeof SsmlListSchema>

export const AudioLocationSchema = Type.String({
  pattern:
    'https://([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\\.([A-Za-z0-9-])+|s3|s3.dualstack\\.([A-Za-z0-9-])+)+.amazonaws.com/.*',
  minLength: 0,
  maxLength: 1200,
})

export type AudioLocation = Static<typeof AudioLocationSchema>

export const AudioSchema = Type.Object(
  {
    Locale: Type.Intersect([
      LocaleSchema,
      Type.Any({ description: 'The locale of the audio message. Currently, en-US is supported.' }),
    ]),
    Location: Type.Intersect([
      AudioLocationSchema,
      Type.Any({
        description:
          'The location of the audio file. Currently, S3 URLs are supported. Only S3 locations comprised of safe characters are valid. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html#Safe%20Characters">Safe Characters</a>.',
      }),
    ]),
  },
  {
    description:
      '<p>The audio message. There is a 1 MB limit on the audio file input and the only supported format is MP3. To convert your MP3 audio files to an Alexa-friendly, </p> <p>required codec version (MPEG version 2) and bit rate (48 kbps), you might use converter software. One option for this is a command-line tool, FFmpeg. For more information, see <a href="https://www.ffmpeg.org/">FFmpeg</a>. The following command converts the provided &lt;input-file&gt; to an MP3 file that is played in the announcement:</p> <p> <code>ffmpeg -i &lt;input-file&gt; -ac 2 -codec:a libmp3lame -b:a 48k -ar 16000 &lt;output-file.mp3&gt;</code> </p>',
  },
)

export type Audio = Static<typeof AudioSchema>

export const AudioListSchema = Type.Array(AudioSchema, { maxItems: 1 })

export type AudioList = Static<typeof AudioListSchema>

export const ContentSchema = Type.Object(
  {
    TextList: Type.Optional(
      Type.Intersect([TextListSchema, Type.Any({ description: 'The list of text messages.' })]),
    ),
    SsmlList: Type.Optional(
      Type.Intersect([SsmlListSchema, Type.Any({ description: 'The list of SSML messages.' })]),
    ),
    AudioList: Type.Optional(
      Type.Intersect([AudioListSchema, Type.Any({ description: 'The list of audio messages.' })]),
    ),
  },
  {
    description:
      'The content definition. This can contain only one text, SSML, or audio list object.',
  },
)

export type Content = Static<typeof ContentSchema>

export const TimeToLiveInSecondsSchema = Type.Integer({ minimum: 1, maximum: 3600 })

export type TimeToLiveInSeconds = Static<typeof TimeToLiveInSecondsSchema>

export const SendAnnouncementRequestSchema = Type.Object({
  RoomFilters: Type.Intersect([
    FilterListSchema,
    Type.Any({
      description:
        'The filters to use to send an announcement to a specified list of rooms. The supported filter keys are RoomName, ProfileName, RoomArn, and ProfileArn. To send to all rooms, specify an empty RoomFilters list.',
    }),
  ]),
  Content: Type.Intersect([
    ContentSchema,
    Type.Any({
      description:
        'The announcement content. This can contain only one of the three possible announcement types (text, SSML or audio).',
    }),
  ]),
  TimeToLiveInSeconds: Type.Optional(
    Type.Intersect([
      TimeToLiveInSecondsSchema,
      Type.Any({
        description:
          "The time to live for an announcement. Default is 300. If delivery doesn't occur within this time, the announcement is not delivered.",
      }),
    ]),
  ),
  ClientRequestToken: Type.Intersect([
    ClientRequestTokenSchema,
    Type.Any({
      description:
        'The unique, user-specified identifier for the request that ensures idempotency.',
    }),
  ]),
})

export type SendAnnouncementRequest = Static<typeof SendAnnouncementRequestSchema>

export const SendInvitationResponseSchema = Type.Object({})

export type SendInvitationResponse = Static<typeof SendInvitationResponseSchema>

export const SendInvitationRequestSchema = Type.Object({
  UserArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the user to whom to send an invitation. Required.' }),
    ]),
  ),
})

export type SendInvitationRequest = Static<typeof SendInvitationRequestSchema>

export const InvalidUserStatusExceptionSchema = Type.Any()

export type InvalidUserStatusException = Static<typeof InvalidUserStatusExceptionSchema>

export const StartDeviceSyncResponseSchema = Type.Object({})

export type StartDeviceSyncResponse = Static<typeof StartDeviceSyncResponseSchema>

export const FeaturesSchema = Type.Array(FeatureSchema)

export type Features = Static<typeof FeaturesSchema>

export const StartDeviceSyncRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the room with which the device to sync is associated. Required.',
      }),
    ]),
  ),
  DeviceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the device to sync. Required.' }),
    ]),
  ),
  Features: Type.Intersect([
    FeaturesSchema,
    Type.Any({ description: 'Request structure to start the device sync. Required.' }),
  ]),
})

export type StartDeviceSyncRequest = Static<typeof StartDeviceSyncRequestSchema>

export const StartSmartHomeApplianceDiscoveryResponseSchema = Type.Object({})

export type StartSmartHomeApplianceDiscoveryResponse = Static<
  typeof StartSmartHomeApplianceDiscoveryResponseSchema
>

export const StartSmartHomeApplianceDiscoveryRequestSchema = Type.Object({
  RoomArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The room where smart home appliance discovery was initiated.' }),
  ]),
})

export type StartSmartHomeApplianceDiscoveryRequest = Static<
  typeof StartSmartHomeApplianceDiscoveryRequestSchema
>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  Arn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the resource to which to add metadata tags. Required. ' }),
  ]),
  Tags: Type.Intersect([
    TagListSchema,
    Type.Any({
      description:
        'The tags to be added to the specified resource. Do not provide system tags. Required. ',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema)

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  Arn: Type.Intersect([
    ArnSchema,
    Type.Any({
      description: 'The ARN of the resource from which to remove metadata tags. Required. ',
    }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({
      description:
        'The tags to be removed from the specified resource. Do not provide system tags. Required. ',
    }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAddressBookResponseSchema = Type.Object({})

export type UpdateAddressBookResponse = Static<typeof UpdateAddressBookResponseSchema>

export const UpdateAddressBookRequestSchema = Type.Object({
  AddressBookArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the room to update.' }),
  ]),
  Name: Type.Optional(
    Type.Intersect([
      AddressBookNameSchema,
      Type.Any({ description: 'The updated name of the room.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      AddressBookDescriptionSchema,
      Type.Any({ description: 'The updated description of the room.' }),
    ]),
  ),
})

export type UpdateAddressBookRequest = Static<typeof UpdateAddressBookRequestSchema>

export const NameInUseExceptionSchema = Type.Any()

export type NameInUseException = Static<typeof NameInUseExceptionSchema>

export const UpdateBusinessReportScheduleResponseSchema = Type.Object({})

export type UpdateBusinessReportScheduleResponse = Static<
  typeof UpdateBusinessReportScheduleResponseSchema
>

export const UpdateBusinessReportScheduleRequestSchema = Type.Object({
  ScheduleArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the business report schedule.' }),
  ]),
  S3BucketName: Type.Optional(
    Type.Intersect([
      CustomerS3BucketNameSchema,
      Type.Any({ description: 'The S3 location of the output reports.' }),
    ]),
  ),
  S3KeyPrefix: Type.Optional(
    Type.Intersect([
      S3KeyPrefixSchema,
      Type.Any({ description: 'The S3 key where the report is delivered.' }),
    ]),
  ),
  Format: Type.Optional(
    Type.Intersect([
      BusinessReportFormatSchema,
      Type.Any({
        description:
          'The format of the generated report (individual CSV files or zipped files of individual files).',
      }),
    ]),
  ),
  ScheduleName: Type.Optional(
    Type.Intersect([
      BusinessReportScheduleNameSchema,
      Type.Any({ description: 'The name identifier of the schedule.' }),
    ]),
  ),
  Recurrence: Type.Optional(
    Type.Intersect([
      BusinessReportRecurrenceSchema,
      Type.Any({ description: 'The recurrence of the reports.' }),
    ]),
  ),
})

export type UpdateBusinessReportScheduleRequest = Static<
  typeof UpdateBusinessReportScheduleRequestSchema
>

export const UpdateConferenceProviderResponseSchema = Type.Object({})

export type UpdateConferenceProviderResponse = Static<typeof UpdateConferenceProviderResponseSchema>

export const UpdateConferenceProviderRequestSchema = Type.Object({
  ConferenceProviderArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the conference provider.' }),
  ]),
  ConferenceProviderType: Type.Intersect([
    ConferenceProviderTypeSchema,
    Type.Any({ description: 'The type of the conference provider.' }),
  ]),
  IPDialIn: Type.Optional(
    Type.Intersect([
      IPDialInSchema,
      Type.Any({ description: 'The IP endpoint and protocol for calling.' }),
    ]),
  ),
  PSTNDialIn: Type.Optional(
    Type.Intersect([
      PSTNDialInSchema,
      Type.Any({ description: 'The information for PSTN conferencing.' }),
    ]),
  ),
  MeetingSetting: Type.Intersect([
    MeetingSettingSchema,
    Type.Any({ description: 'The meeting settings for the conference provider.' }),
  ]),
})

export type UpdateConferenceProviderRequest = Static<typeof UpdateConferenceProviderRequestSchema>

export const UpdateContactResponseSchema = Type.Object({})

export type UpdateContactResponse = Static<typeof UpdateContactResponseSchema>

export const UpdateContactRequestSchema = Type.Object({
  ContactArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the contact to update.' }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The updated display name of the contact.' }),
    ]),
  ),
  FirstName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The updated first name of the contact.' }),
    ]),
  ),
  LastName: Type.Optional(
    Type.Intersect([
      ContactNameSchema,
      Type.Any({ description: 'The updated last name of the contact.' }),
    ]),
  ),
  PhoneNumber: Type.Optional(
    Type.Intersect([
      RawPhoneNumberSchema,
      Type.Any({
        description:
          'The updated phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
      }),
    ]),
  ),
  PhoneNumbers: Type.Optional(
    Type.Intersect([
      PhoneNumberListSchema,
      Type.Any({ description: 'The list of phone numbers for the contact.' }),
    ]),
  ),
  SipAddresses: Type.Optional(
    Type.Intersect([
      SipAddressListSchema,
      Type.Any({ description: 'The list of SIP addresses for the contact.' }),
    ]),
  ),
})

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateDeviceResponseSchema = Type.Object({})

export type UpdateDeviceResponse = Static<typeof UpdateDeviceResponseSchema>

export const UpdateDeviceRequestSchema = Type.Object({
  DeviceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the device to update. Required.' }),
    ]),
  ),
  DeviceName: Type.Optional(
    Type.Intersect([
      DeviceNameSchema,
      Type.Any({ description: 'The updated device name. Required.' }),
    ]),
  ),
})

export type UpdateDeviceRequest = Static<typeof UpdateDeviceRequestSchema>

export const UpdateGatewayResponseSchema = Type.Object({})

export type UpdateGatewayResponse = Static<typeof UpdateGatewayResponseSchema>

export const UpdateGatewayRequestSchema = Type.Object({
  GatewayArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the gateway to update.' }),
  ]),
  Name: Type.Optional(
    Type.Intersect([
      GatewayNameSchema,
      Type.Any({ description: 'The updated name of the gateway.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      GatewayDescriptionSchema,
      Type.Any({ description: 'The updated description of the gateway.' }),
    ]),
  ),
  SoftwareVersion: Type.Optional(
    Type.Intersect([
      GatewayVersionSchema,
      Type.Any({
        description:
          'The updated software version of the gateway. The gateway automatically updates its software version during normal operation.',
      }),
    ]),
  ),
})

export type UpdateGatewayRequest = Static<typeof UpdateGatewayRequestSchema>

export const UpdateGatewayGroupResponseSchema = Type.Object({})

export type UpdateGatewayGroupResponse = Static<typeof UpdateGatewayGroupResponseSchema>

export const UpdateGatewayGroupRequestSchema = Type.Object({
  GatewayGroupArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the gateway group to update.' }),
  ]),
  Name: Type.Optional(
    Type.Intersect([
      GatewayGroupNameSchema,
      Type.Any({ description: 'The updated name of the gateway group.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      GatewayGroupDescriptionSchema,
      Type.Any({ description: 'The updated description of the gateway group.' }),
    ]),
  ),
})

export type UpdateGatewayGroupRequest = Static<typeof UpdateGatewayGroupRequestSchema>

export const UpdateNetworkProfileResponseSchema = Type.Object({})

export type UpdateNetworkProfileResponse = Static<typeof UpdateNetworkProfileResponseSchema>

export const UpdateNetworkProfileRequestSchema = Type.Object({
  NetworkProfileArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the network profile associated with a device.' }),
  ]),
  NetworkProfileName: Type.Optional(
    Type.Intersect([
      NetworkProfileNameSchema,
      Type.Any({ description: 'The name of the network profile associated with a device.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      NetworkProfileDescriptionSchema,
      Type.Any({ description: "Detailed information about a device's network profile." }),
    ]),
  ),
  CurrentPassword: Type.Optional(
    Type.Intersect([
      CurrentWiFiPasswordSchema,
      Type.Any({ description: 'The current password of the Wi-Fi network.' }),
    ]),
  ),
  NextPassword: Type.Optional(
    Type.Intersect([
      NextWiFiPasswordSchema,
      Type.Any({
        description:
          'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
      }),
    ]),
  ),
  CertificateAuthorityArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
      }),
    ]),
  ),
  TrustAnchors: Type.Optional(
    Type.Intersect([
      TrustAnchorListSchema,
      Type.Any({
        description:
          'The root certificate(s) of your authentication server that will be installed on your devices and used to trust your authentication server during EAP negotiation. ',
      }),
    ]),
  ),
})

export type UpdateNetworkProfileRequest = Static<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProfileResponseSchema = Type.Object({})

export type UpdateProfileResponse = Static<typeof UpdateProfileResponseSchema>

export const UpdateEndOfMeetingReminderSchema = Type.Object(
  {
    ReminderAtMinutes: Type.Optional(
      Type.Intersect([
        EndOfMeetingReminderMinutesListSchema,
        Type.Any({
          description:
            'Updates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
        }),
      ]),
    ),
    ReminderType: Type.Optional(
      Type.Intersect([
        EndOfMeetingReminderTypeSchema,
        Type.Any({
          description: 'The type of sound that users hear during the end of meeting reminder. ',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether an end of meeting reminder is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  },
)

export type UpdateEndOfMeetingReminder = Static<typeof UpdateEndOfMeetingReminderSchema>

export const UpdateInstantBookingSchema = Type.Object(
  {
    DurationInMinutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether instant booking is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Updates settings for the instant booking feature that are applied to a room profile. If instant booking is enabled, Alexa automatically reserves a room if it is free when a user joins a meeting with Alexa.',
  },
)

export type UpdateInstantBooking = Static<typeof UpdateInstantBookingSchema>

export const UpdateRequireCheckInSchema = Type.Object(
  {
    ReleaseAfterMinutes: Type.Optional(
      Type.Intersect([
        MinutesSchema,
        Type.Any({
          description:
            "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether require check in is enabled or not.' }),
      ]),
    ),
  },
  {
    description:
      'Updates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  },
)

export type UpdateRequireCheckIn = Static<typeof UpdateRequireCheckInSchema>

export const UpdateMeetingRoomConfigurationSchema = Type.Object(
  {
    RoomUtilizationMetricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether room utilization metrics are enabled or not.' }),
      ]),
    ),
    EndOfMeetingReminder: Type.Optional(
      Type.Intersect([
        UpdateEndOfMeetingReminderSchema,
        Type.Any({
          description:
            'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
        }),
      ]),
    ),
    InstantBooking: Type.Optional(
      Type.Intersect([
        UpdateInstantBookingSchema,
        Type.Any({
          description:
            'Settings to automatically book an available room available for a configured duration when joining a meeting with Alexa.',
        }),
      ]),
    ),
    RequireCheckIn: Type.Optional(
      Type.Intersect([
        UpdateRequireCheckInSchema,
        Type.Any({
          description:
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
        }),
      ]),
    ),
  },
  { description: 'Updates meeting room settings of a room profile.' },
)

export type UpdateMeetingRoomConfiguration = Static<typeof UpdateMeetingRoomConfigurationSchema>

export const UpdateProfileRequestSchema = Type.Object({
  ProfileArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the room profile to update. Required.' }),
    ]),
  ),
  ProfileName: Type.Optional(
    Type.Intersect([
      ProfileNameSchema,
      Type.Any({ description: 'The updated name for the room profile.' }),
    ]),
  ),
  IsDefault: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Sets the profile as default if selected. If this is missing, no update is done to the default status.',
      }),
    ]),
  ),
  Timezone: Type.Optional(
    Type.Intersect([
      TimezoneSchema,
      Type.Any({ description: 'The updated timezone for the room profile.' }),
    ]),
  ),
  Address: Type.Optional(
    Type.Intersect([
      AddressSchema,
      Type.Any({ description: 'The updated address for the room profile.' }),
    ]),
  ),
  DistanceUnit: Type.Optional(
    Type.Intersect([
      DistanceUnitSchema,
      Type.Any({ description: 'The updated distance unit for the room profile.' }),
    ]),
  ),
  TemperatureUnit: Type.Optional(
    Type.Intersect([
      TemperatureUnitSchema,
      Type.Any({ description: 'The updated temperature unit for the room profile.' }),
    ]),
  ),
  WakeWord: Type.Optional(
    Type.Intersect([
      WakeWordSchema,
      Type.Any({ description: 'The updated wake word for the room profile.' }),
    ]),
  ),
  Locale: Type.Optional(
    Type.Intersect([
      DeviceLocaleSchema,
      Type.Any({
        description:
          'The updated locale for the room profile. (This is currently only available to a limited preview audience.)',
      }),
    ]),
  ),
  SetupModeDisabled: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the setup mode of the profile is enabled.' }),
    ]),
  ),
  MaxVolumeLimit: Type.Optional(
    Type.Intersect([
      MaxVolumeLimitSchema,
      Type.Any({ description: 'The updated maximum volume limit for the room profile.' }),
    ]),
  ),
  PSTNEnabled: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether the PSTN setting of the room profile is enabled.' }),
    ]),
  ),
  DataRetentionOptIn: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether data retention of the profile is enabled.' }),
    ]),
  ),
  MeetingRoomConfiguration: Type.Optional(
    Type.Intersect([
      UpdateMeetingRoomConfigurationSchema,
      Type.Any({ description: 'The updated meeting room settings of a room profile.' }),
    ]),
  ),
})

export type UpdateProfileRequest = Static<typeof UpdateProfileRequestSchema>

export const UpdateRoomResponseSchema = Type.Object({})

export type UpdateRoomResponse = Static<typeof UpdateRoomResponseSchema>

export const UpdateRoomRequestSchema = Type.Object({
  RoomArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the room to update. ' })]),
  ),
  RoomName: Type.Optional(
    Type.Intersect([RoomNameSchema, Type.Any({ description: 'The updated name for the room.' })]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      RoomDescriptionSchema,
      Type.Any({ description: 'The updated description for the room.' }),
    ]),
  ),
  ProviderCalendarId: Type.Optional(
    Type.Intersect([
      ProviderCalendarIdSchema,
      Type.Any({ description: 'The updated provider calendar ARN for the room.' }),
    ]),
  ),
  ProfileArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The updated profile ARN for the room.' })]),
  ),
})

export type UpdateRoomRequest = Static<typeof UpdateRoomRequestSchema>

export const UpdateSkillGroupResponseSchema = Type.Object({})

export type UpdateSkillGroupResponse = Static<typeof UpdateSkillGroupResponseSchema>

export const UpdateSkillGroupRequestSchema = Type.Object({
  SkillGroupArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the skill group to update. ' }),
    ]),
  ),
  SkillGroupName: Type.Optional(
    Type.Intersect([
      SkillGroupNameSchema,
      Type.Any({ description: 'The updated name for the skill group.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      SkillGroupDescriptionSchema,
      Type.Any({ description: 'The updated description for the skill group.' }),
    ]),
  ),
})

export type UpdateSkillGroupRequest = Static<typeof UpdateSkillGroupRequestSchema>

export const KeySchema = Type.String({ minLength: 1 })

export type Key = Static<typeof KeySchema>

export const ReviewKeySchema = Type.String()

export type ReviewKey = Static<typeof ReviewKeySchema>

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
