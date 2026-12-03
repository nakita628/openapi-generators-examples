import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApproveSkillResponseSchema = type({})

export type ApproveSkillResponse = typeof ApproveSkillResponseSchema.infer

export const SkillIdSchema = type('string').and(
  /(^amzn1\.ask\.skill\.[0-9a-f\-]{1,200})|(^amzn1\.echo-sdk-ams\.app\.[0-9a-f\-]{1,200})/,
)

export type SkillId = typeof SkillIdSchema.infer

export const ApproveSkillRequestSchema = type({
  SkillId: type(SkillIdSchema).and(type('unknown').describe('The unique identifier of the skill.')),
})

export type ApproveSkillRequest = typeof ApproveSkillRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const AssociateContactWithAddressBookResponseSchema = type({})

export type AssociateContactWithAddressBookResponse =
  typeof AssociateContactWithAddressBookResponseSchema.infer

export const ArnSchema = type('string').and(
  /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
)

export type Arn = typeof ArnSchema.infer

export const AssociateContactWithAddressBookRequestSchema = type({
  ContactArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the contact to associate with an address book.'),
  ),
  AddressBookArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the address book with which to associate the contact.'),
  ),
})

export type AssociateContactWithAddressBookRequest =
  typeof AssociateContactWithAddressBookRequestSchema.infer

export const AssociateDeviceWithNetworkProfileResponseSchema = type({})

export type AssociateDeviceWithNetworkProfileResponse =
  typeof AssociateDeviceWithNetworkProfileResponseSchema.infer

export const AssociateDeviceWithNetworkProfileRequestSchema = type({
  DeviceArn: type(ArnSchema).and(type('unknown').describe('The device ARN.')),
  NetworkProfileArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile to associate with a device.'),
  ),
})

export type AssociateDeviceWithNetworkProfileRequest =
  typeof AssociateDeviceWithNetworkProfileRequestSchema.infer

export const DeviceNotRegisteredExceptionSchema = type('unknown')

export type DeviceNotRegisteredException = typeof DeviceNotRegisteredExceptionSchema.infer

export const AssociateDeviceWithRoomResponseSchema = type({})

export type AssociateDeviceWithRoomResponse = typeof AssociateDeviceWithRoomResponseSchema.infer

export const AssociateDeviceWithRoomRequestSchema = type({
  'DeviceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the device to associate to a room. Required.'),
  ),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room with which to associate the device. Required.'),
  ),
})

export type AssociateDeviceWithRoomRequest = typeof AssociateDeviceWithRoomRequestSchema.infer

export const AssociateSkillGroupWithRoomResponseSchema = type({})

export type AssociateSkillGroupWithRoomResponse =
  typeof AssociateSkillGroupWithRoomResponseSchema.infer

export const AssociateSkillGroupWithRoomRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group to associate with a room. Required.'),
  ),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room with which to associate the skill group. Required.',
    ),
  ),
})

export type AssociateSkillGroupWithRoomRequest =
  typeof AssociateSkillGroupWithRoomRequestSchema.infer

export const AssociateSkillWithSkillGroupResponseSchema = type({})

export type AssociateSkillWithSkillGroupResponse =
  typeof AssociateSkillWithSkillGroupResponseSchema.infer

export const AssociateSkillWithSkillGroupRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group to associate the skill to. Required.'),
  ),
  SkillId: type(SkillIdSchema).and(type('unknown').describe('The unique identifier of the skill.')),
})

export type AssociateSkillWithSkillGroupRequest =
  typeof AssociateSkillWithSkillGroupRequestSchema.infer

export const SkillNotLinkedExceptionSchema = type('unknown')

export type SkillNotLinkedException = typeof SkillNotLinkedExceptionSchema.infer

export const AssociateSkillWithUsersResponseSchema = type({})

export type AssociateSkillWithUsersResponse = typeof AssociateSkillWithUsersResponseSchema.infer

export const AssociateSkillWithUsersRequestSchema = type({
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe('The private skill ID you want to make available to enrolled users.'),
  ),
})

export type AssociateSkillWithUsersRequest = typeof AssociateSkillWithUsersRequestSchema.infer

export const CreateAddressBookResponseSchema = type({
  'AddressBookArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created address book.'),
  ),
})

export type CreateAddressBookResponse = typeof CreateAddressBookResponseSchema.infer

export const AddressBookNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AddressBookName = typeof AddressBookNameSchema.infer

export const AddressBookDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type AddressBookDescription = typeof AddressBookDescriptionSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .describe('A unique, user-specified identifier for the request that ensures idempotency.')

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('The key of a tag. Tag keys are case-sensitive. '),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe('The value of a tag. Tag values are case sensitive and can be null.'),
  ),
}).describe('A key-value pair that can be associated with a resource. ')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CreateAddressBookRequestSchema = type({
  Name: type(AddressBookNameSchema).and(type('unknown').describe('The name of the address book.')),
  'Description?': type(AddressBookDescriptionSchema).and(
    type('unknown').describe('The description of the address book.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, user-specified identifier for the request that ensures idempotency.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags.',
    ),
  ),
})

export type CreateAddressBookRequest = typeof CreateAddressBookRequestSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const CreateBusinessReportScheduleResponseSchema = type({
  'ScheduleArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the business report schedule.'),
  ),
})

export type CreateBusinessReportScheduleResponse =
  typeof CreateBusinessReportScheduleResponseSchema.infer

export const BusinessReportScheduleNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type BusinessReportScheduleName = typeof BusinessReportScheduleNameSchema.infer

export const CustomerS3BucketNameSchema = type('string').and(/[a-z0-9-\.]{3,63}/)

export type CustomerS3BucketName = typeof CustomerS3BucketNameSchema.infer

export const S3KeyPrefixSchema = type('string')
  .and(/[A-Za-z0-9!_\-\.\*'()\/]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const BusinessReportFormatSchema = type("'CSV' | 'CSV_ZIP'")

export type BusinessReportFormat = typeof BusinessReportFormatSchema.infer

export const BusinessReportIntervalSchema = type("'ONE_DAY' | 'ONE_WEEK' | 'THIRTY_DAYS'")

export type BusinessReportInterval = typeof BusinessReportIntervalSchema.infer

export const BusinessReportContentRangeSchema = type({
  Interval: type(BusinessReportIntervalSchema).and(
    type('unknown').describe('The interval of the content range.'),
  ),
}).describe('The content range of the report.')

export type BusinessReportContentRange = typeof BusinessReportContentRangeSchema.infer

export const DateSchema = type('string').and(/^\d{4}\-(0?[1-9]|1[012])\-(0?[1-9]|[12][0-9]|3[01])$/)

export type Date = typeof DateSchema.infer

export const BusinessReportRecurrenceSchema = type({
  'StartDate?': type(DateSchema).and(type('unknown').describe('The start date.')),
}).describe('The recurrence of the reports.')

export type BusinessReportRecurrence = typeof BusinessReportRecurrenceSchema.infer

export const CreateBusinessReportScheduleRequestSchema = type({
  'ScheduleName?': type(BusinessReportScheduleNameSchema).and(
    type('unknown').describe('The name identifier of the schedule.'),
  ),
  'S3BucketName?': type(CustomerS3BucketNameSchema).and(
    type('unknown').describe(
      "The S3 bucket name of the output reports. If this isn't specified, the report can be retrieved from a download link by calling ListBusinessReportSchedule. ",
    ),
  ),
  'S3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The S3 key where the report is delivered.'),
  ),
  Format: type(BusinessReportFormatSchema).and(
    type('unknown').describe(
      'The format of the generated report (individual CSV files or zipped files of individual files).',
    ),
  ),
  ContentRange: type(BusinessReportContentRangeSchema).and(
    type('unknown').describe('The content range of the reports.'),
  ),
  'Recurrence?': type(BusinessReportRecurrenceSchema).and(
    type('unknown').describe(
      "The recurrence of the reports. If this isn't specified, the report will only be delivered one time when the API is called. ",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The client request token.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags for the business report schedule.'),
  ),
})

export type CreateBusinessReportScheduleRequest =
  typeof CreateBusinessReportScheduleRequestSchema.infer

export const CreateConferenceProviderResponseSchema = type({
  'ConferenceProviderArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly-created conference provider.'),
  ),
})

export type CreateConferenceProviderResponse = typeof CreateConferenceProviderResponseSchema.infer

export const ConferenceProviderNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ConferenceProviderName = typeof ConferenceProviderNameSchema.infer

export const ConferenceProviderTypeSchema = type(
  "'CHIME' | 'BLUEJEANS' | 'FUZE' | 'GOOGLE_HANGOUTS' | 'POLYCOM' | 'RINGCENTRAL' | 'SKYPE_FOR_BUSINESS' | 'WEBEX' | 'ZOOM' | 'CUSTOM'",
)

export type ConferenceProviderType = typeof ConferenceProviderTypeSchema.infer

export const EndpointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const CommsProtocolSchema = type("'SIP' | 'SIPS' | 'H323'")

export type CommsProtocol = typeof CommsProtocolSchema.infer

export const IPDialInSchema = type({
  Endpoint: type(EndpointSchema).and(type('unknown').describe('The IP address.')),
  CommsProtocol: type(CommsProtocolSchema).and(
    type('unknown').describe('The protocol, including SIP, SIPS, and H323.'),
  ),
}).describe('The IP endpoint and protocol for calling.')

export type IPDialIn = typeof IPDialInSchema.infer

export const CountryCodeSchema = type('string').and(/\d{1,3}/)

export type CountryCode = typeof CountryCodeSchema.infer

export const OutboundPhoneNumberSchema = type('string').and(/\d{10}/)

export type OutboundPhoneNumber = typeof OutboundPhoneNumberSchema.infer

export const OneClickIdDelaySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))

export type OneClickIdDelay = typeof OneClickIdDelaySchema.infer

export const OneClickPinDelaySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))

export type OneClickPinDelay = typeof OneClickPinDelaySchema.infer

export const PSTNDialInSchema = type({
  CountryCode: type(CountryCodeSchema).and(type('unknown').describe('The zip code.')),
  PhoneNumber: type(OutboundPhoneNumberSchema).and(
    type('unknown').describe('The phone number to call to join the conference.'),
  ),
  OneClickIdDelay: type(OneClickIdDelaySchema).and(
    type('unknown').describe(
      'The delay duration before Alexa enters the conference ID with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
    ),
  ),
  OneClickPinDelay: type(OneClickPinDelaySchema).and(
    type('unknown').describe(
      'The delay duration before Alexa enters the conference pin with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
    ),
  ),
}).describe('The information for public switched telephone network (PSTN) conferencing.')

export type PSTNDialIn = typeof PSTNDialInSchema.infer

export const RequirePinSchema = type("'YES' | 'NO' | 'OPTIONAL'")

export type RequirePin = typeof RequirePinSchema.infer

export const MeetingSettingSchema = type({
  RequirePin: type(RequirePinSchema).and(
    type('unknown').describe('The values that indicate whether the pin is always required.'),
  ),
}).describe(
  '<p>The values that indicate whether a pin is always required (YES), never required (NO), or OPTIONAL.</p> <ul> <li> <p>If YES, Alexa will always ask for a meeting pin.</p> </li> <li> <p>If NO, Alexa will never ask for a meeting pin.</p> </li> <li> <p>If OPTIONAL, Alexa will ask if you have a meeting pin and if the customer responds with yes, it will ask for the meeting pin.</p> </li> </ul>',
)

export type MeetingSetting = typeof MeetingSettingSchema.infer

export const CreateConferenceProviderRequestSchema = type({
  ConferenceProviderName: type(ConferenceProviderNameSchema).and(
    type('unknown').describe('The name of the conference provider.'),
  ),
  ConferenceProviderType: type(ConferenceProviderTypeSchema).and(
    type('unknown').describe('Represents a type within a list of predefined types.'),
  ),
  'IPDialIn?': type(IPDialInSchema).and(
    type('unknown').describe('The IP endpoint and protocol for calling.'),
  ),
  'PSTNDialIn?': type(PSTNDialInSchema).and(
    type('unknown').describe('The information for PSTN conferencing.'),
  ),
  MeetingSetting: type(MeetingSettingSchema).and(
    type('unknown').describe('The meeting settings for the conference provider.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The request token of the client.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags.',
    ),
  ),
})

export type CreateConferenceProviderRequest = typeof CreateConferenceProviderRequestSchema.infer

export const CreateContactResponseSchema = type({
  'ContactArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created address book.'),
  ),
})

export type CreateContactResponse = typeof CreateContactResponseSchema.infer

export const ContactNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ContactName = typeof ContactNameSchema.infer

export const RawPhoneNumberSchema = type('string')
  .and(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type RawPhoneNumber = typeof RawPhoneNumberSchema.infer

export const PhoneNumberTypeSchema = type("'MOBILE' | 'WORK' | 'HOME'")

export type PhoneNumberType = typeof PhoneNumberTypeSchema.infer

export const PhoneNumberSchema = type({
  Number: type(RawPhoneNumberSchema).and(
    type('unknown').describe('The raw value of the phone number.'),
  ),
  Type: type(PhoneNumberTypeSchema).and(type('unknown').describe('The type of the phone number.')),
}).describe('The phone number for the contact containing the raw number and phone number type.')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const PhoneNumberListSchema = type(type(PhoneNumberSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type PhoneNumberList = typeof PhoneNumberListSchema.infer

export const SipUriSchema = type('string')
  .and(/^sip[s]?:([^@:]+)\@([^@]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SipUri = typeof SipUriSchema.infer

export const SipTypeSchema = type("'WORK'")

export type SipType = typeof SipTypeSchema.infer

export const SipAddressSchema = type({
  Uri: type(SipUriSchema).and(type('unknown').describe('The URI for the SIP address.')),
  Type: type(SipTypeSchema).and(type('unknown').describe('The type of the SIP address.')),
}).describe('The SIP address for the contact containing the URI and SIP address type.')

export type SipAddress = typeof SipAddressSchema.infer

export const SipAddressListSchema = type(type(SipAddressSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type SipAddressList = typeof SipAddressListSchema.infer

export const CreateContactRequestSchema = type({
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The name of the contact to display on the console.'),
  ),
  FirstName: type(ContactNameSchema).and(
    type('unknown').describe(
      'The first name of the contact that is used to call the contact on the device.',
    ),
  ),
  'LastName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'The last name of the contact that is used to call the contact on the device.',
    ),
  ),
  'PhoneNumber?': type(RawPhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number of the contact in E.164 format. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The list of phone numbers for the contact.'),
  ),
  'SipAddresses?': type(SipAddressListSchema).and(
    type('unknown').describe('The list of SIP addresses for the contact.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, user-specified identifier for this request that ensures idempotency.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags.',
    ),
  ),
})

export type CreateContactRequest = typeof CreateContactRequestSchema.infer

export const CreateGatewayGroupResponseSchema = type({
  'GatewayGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the created gateway group.'),
  ),
})

export type CreateGatewayGroupResponse = typeof CreateGatewayGroupResponseSchema.infer

export const GatewayGroupNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type GatewayGroupName = typeof GatewayGroupNameSchema.infer

export const GatewayGroupDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type GatewayGroupDescription = typeof GatewayGroupDescriptionSchema.infer

export const CreateGatewayGroupRequestSchema = type({
  Name: type(GatewayGroupNameSchema).and(
    type('unknown').describe('The name of the gateway group.'),
  ),
  'Description?': type(GatewayGroupDescriptionSchema).and(
    type('unknown').describe('The description of the gateway group.'),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      ' A unique, user-specified identifier for the request that ensures idempotency.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags.',
    ),
  ),
})

export type CreateGatewayGroupRequest = typeof CreateGatewayGroupRequestSchema.infer

export const CreateNetworkProfileResponseSchema = type({
  'NetworkProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
})

export type CreateNetworkProfileResponse = typeof CreateNetworkProfileResponseSchema.infer

export const NetworkProfileNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type NetworkProfileName = typeof NetworkProfileNameSchema.infer

export const NetworkProfileDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type NetworkProfileDescription = typeof NetworkProfileDescriptionSchema.infer

export const NetworkSsidSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type NetworkSsid = typeof NetworkSsidSchema.infer

export const NetworkSecurityTypeSchema = type(
  "'OPEN' | 'WEP' | 'WPA_PSK' | 'WPA2_PSK' | 'WPA2_ENTERPRISE'",
)

export type NetworkSecurityType = typeof NetworkSecurityTypeSchema.infer

export const NetworkEapMethodSchema = type("'EAP_TLS'")

export type NetworkEapMethod = typeof NetworkEapMethodSchema.infer

export const CurrentWiFiPasswordSchema = type('string')
  .and(/[\x00-\x7F]*/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CurrentWiFiPassword = typeof CurrentWiFiPasswordSchema.infer

export const NextWiFiPasswordSchema = type('string')
  .and(/(^$)|([\x00-\x7F]{5,})/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NextWiFiPassword = typeof NextWiFiPasswordSchema.infer

export const TrustAnchorSchema = type('string').and(
  /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
)

export type TrustAnchor = typeof TrustAnchorSchema.infer

export const TrustAnchorListSchema = type(type(TrustAnchorSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type TrustAnchorList = typeof TrustAnchorListSchema.infer

export const CreateNetworkProfileRequestSchema = type({
  NetworkProfileName: type(NetworkProfileNameSchema).and(
    type('unknown').describe('The name of the network profile associated with a device.'),
  ),
  'Description?': type(NetworkProfileDescriptionSchema).and(
    type('unknown').describe("Detailed information about a device's network profile."),
  ),
  Ssid: type(NetworkSsidSchema).and(type('unknown').describe('The SSID of the Wi-Fi network.')),
  SecurityType: type(NetworkSecurityTypeSchema).and(
    type('unknown').describe(
      'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
    ),
  ),
  'EapMethod?': type(NetworkEapMethodSchema).and(
    type('unknown').describe(
      'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
    ),
  ),
  'CurrentPassword?': type(CurrentWiFiPasswordSchema).and(
    type('unknown').describe('The current password of the Wi-Fi network.'),
  ),
  'NextPassword?': type(NextWiFiPasswordSchema).and(
    type('unknown').describe(
      'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
    ),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
    ),
  ),
  'TrustAnchors?': type(TrustAnchorListSchema).and(
    type('unknown').describe(
      'The root certificates of your authentication server that is installed on your devices and used to trust your authentication server during EAP negotiation. ',
    ),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags. ',
    ),
  ),
})

export type CreateNetworkProfileRequest = typeof CreateNetworkProfileRequestSchema.infer

export const InvalidCertificateAuthorityExceptionSchema = type('unknown')

export type InvalidCertificateAuthorityException =
  typeof InvalidCertificateAuthorityExceptionSchema.infer

export const InvalidServiceLinkedRoleStateExceptionSchema = type('unknown')

export type InvalidServiceLinkedRoleStateException =
  typeof InvalidServiceLinkedRoleStateExceptionSchema.infer

export const CreateProfileResponseSchema = type({
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created room profile in the response.'),
  ),
})

export type CreateProfileResponse = typeof CreateProfileResponseSchema.infer

export const ProfileNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ProfileName = typeof ProfileNameSchema.infer

export const TimezoneSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Timezone = typeof TimezoneSchema.infer

export const AddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type Address = typeof AddressSchema.infer

export const DistanceUnitSchema = type("'METRIC' | 'IMPERIAL'")

export type DistanceUnit = typeof DistanceUnitSchema.infer

export const TemperatureUnitSchema = type("'FAHRENHEIT' | 'CELSIUS'")

export type TemperatureUnit = typeof TemperatureUnitSchema.infer

export const WakeWordSchema = type("'ALEXA' | 'AMAZON' | 'ECHO' | 'COMPUTER'")

export type WakeWord = typeof WakeWordSchema.infer

export const DeviceLocaleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceLocale = typeof DeviceLocaleSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const MaxVolumeLimitSchema = type('number.integer')

export type MaxVolumeLimit = typeof MaxVolumeLimitSchema.infer

export const MinutesSchema = type('number.integer')

export type Minutes = typeof MinutesSchema.infer

export const EndOfMeetingReminderMinutesListSchema = type(type(MinutesSchema).array()).and(
  type('unknown[] == 1'),
)

export type EndOfMeetingReminderMinutesList = typeof EndOfMeetingReminderMinutesListSchema.infer

export const EndOfMeetingReminderTypeSchema = type(
  "'ANNOUNCEMENT_TIME_CHECK' | 'ANNOUNCEMENT_VARIABLE_TIME_LEFT' | 'CHIME' | 'KNOCK'",
)

export type EndOfMeetingReminderType = typeof EndOfMeetingReminderTypeSchema.infer

export const CreateEndOfMeetingReminderSchema = type({
  ReminderAtMinutes: type(EndOfMeetingReminderMinutesListSchema).and(
    type('unknown').describe(
      ' A range of 3 to 15 minutes that determines when the reminder begins.',
    ),
  ),
  ReminderType: type(EndOfMeetingReminderTypeSchema).and(
    type('unknown').describe(
      'The type of sound that users hear during the end of meeting reminder. ',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe('Whether an end of meeting reminder is enabled or not.'),
  ),
}).describe(
  'Creates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending.',
)

export type CreateEndOfMeetingReminder = typeof CreateEndOfMeetingReminderSchema.infer

export const CreateInstantBookingSchema = type({
  DurationInMinutes: type(MinutesSchema).and(
    type('unknown').describe(
      'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe('Whether instant booking is enabled or not.'),
  ),
}).describe(
  'Creates settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
)

export type CreateInstantBooking = typeof CreateInstantBookingSchema.infer

export const CreateRequireCheckInSchema = type({
  ReleaseAfterMinutes: type(MinutesSchema).and(
    type('unknown').describe(
      "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into.",
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe('Whether require check in is enabled or not.'),
  ),
}).describe(
  'Creates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released.',
)

export type CreateRequireCheckIn = typeof CreateRequireCheckInSchema.infer

export const CreateMeetingRoomConfigurationSchema = type({
  'RoomUtilizationMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether room utilization metrics are enabled or not.'),
  ),
  'EndOfMeetingReminder?': CreateEndOfMeetingReminderSchema,
  'InstantBooking?': type(CreateInstantBookingSchema).and(
    type('unknown').describe(
      "Settings to automatically book a room for a configured duration if it's free when joining a meeting with Alexa.",
    ),
  ),
  'RequireCheckIn?': type(CreateRequireCheckInSchema).and(
    type('unknown').describe(
      "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.”",
    ),
  ),
}).describe('Creates meeting room settings of a room profile.')

export type CreateMeetingRoomConfiguration = typeof CreateMeetingRoomConfigurationSchema.infer

export const CreateProfileRequestSchema = type({
  ProfileName: type(ProfileNameSchema).and(type('unknown').describe('The name of a room profile.')),
  Timezone: type(TimezoneSchema).and(
    type('unknown').describe('The time zone used by a room profile.'),
  ),
  Address: type(AddressSchema).and(type('unknown').describe('The valid address for the room.')),
  DistanceUnit: type(DistanceUnitSchema).and(
    type('unknown').describe('The distance unit to be used by devices in the profile.'),
  ),
  TemperatureUnit: type(TemperatureUnitSchema).and(
    type('unknown').describe('The temperature unit to be used by devices in the profile.'),
  ),
  WakeWord: type(WakeWordSchema).and(
    type('unknown').describe('A wake word for Alexa, Echo, Amazon, or a computer.'),
  ),
  'Locale?': type(DeviceLocaleSchema).and(
    type('unknown').describe(
      'The locale of the room profile. (This is currently only available to a limited preview audience.)',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The user-specified token that is used during the creation of a profile.',
    ),
  ),
  'SetupModeDisabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether room profile setup is enabled.'),
  ),
  'MaxVolumeLimit?': type(MaxVolumeLimitSchema).and(
    type('unknown').describe('The maximum volume limit for a room profile.'),
  ),
  'PSTNEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether PSTN calling is enabled.'),
  ),
  'DataRetentionOptIn?': type(BooleanSchema).and(
    type('unknown').describe('Whether data retention of the profile is enabled.'),
  ),
  'MeetingRoomConfiguration?': type(CreateMeetingRoomConfigurationSchema).and(
    type('unknown').describe('The meeting room settings of a room profile.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the profile.')),
})

export type CreateProfileRequest = typeof CreateProfileRequestSchema.infer

export const CreateRoomResponseSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created room in the response.'),
  ),
})

export type CreateRoomResponse = typeof CreateRoomResponseSchema.infer

export const RoomNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RoomName = typeof RoomNameSchema.infer

export const RoomDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type RoomDescription = typeof RoomDescriptionSchema.infer

export const ProviderCalendarIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ProviderCalendarId = typeof ProviderCalendarIdSchema.infer

export const CreateRoomRequestSchema = type({
  RoomName: type(RoomNameSchema).and(type('unknown').describe('The name for the room.')),
  'Description?': type(RoomDescriptionSchema).and(
    type('unknown').describe('The description for the room.'),
  ),
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The profile ARN for the room. This is required.'),
  ),
  'ProviderCalendarId?': type(ProviderCalendarIdSchema).and(
    type('unknown').describe('The calendar ARN for the room.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, user-specified identifier for this request that ensures idempotency. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the room.')),
})

export type CreateRoomRequest = typeof CreateRoomRequestSchema.infer

export const CreateSkillGroupResponseSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created skill group in the response.'),
  ),
})

export type CreateSkillGroupResponse = typeof CreateSkillGroupResponseSchema.infer

export const SkillGroupNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SkillGroupName = typeof SkillGroupNameSchema.infer

export const SkillGroupDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type SkillGroupDescription = typeof SkillGroupDescriptionSchema.infer

export const CreateSkillGroupRequestSchema = type({
  SkillGroupName: type(SkillGroupNameSchema).and(
    type('unknown').describe('The name for the skill group.'),
  ),
  'Description?': type(SkillGroupDescriptionSchema).and(
    type('unknown').describe('The description for the skill group.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, user-specified identifier for this request that ensures idempotency. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the skill group.')),
})

export type CreateSkillGroupRequest = typeof CreateSkillGroupRequestSchema.infer

export const CreateUserResponseSchema = type({
  'UserArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created user in the response.'),
  ),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const UserUserIdSchema = type('string')
  .and(/[a-zA-Z0-9@_+.-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserUserId = typeof UserUserIdSchema.infer

export const UserFirstNameSchema = type('string')
  .and(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type UserFirstName = typeof UserFirstNameSchema.infer

export const UserLastNameSchema = type('string')
  .and(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type UserLastName = typeof UserLastNameSchema.infer

export const EmailSchema = type('string')
  .and(/([0-9a-zA-Z]([+-.\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\w]*[0-9a-zA-Z]+)*\.)+[a-zA-Z]{2,9})/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Email = typeof EmailSchema.infer

export const CreateUserRequestSchema = type({
  UserId: type(UserUserIdSchema).and(type('unknown').describe('The ARN for the user.')),
  'FirstName?': type(UserFirstNameSchema).and(
    type('unknown').describe('The first name for the user.'),
  ),
  'LastName?': type(UserLastNameSchema).and(
    type('unknown').describe('The last name for the user.'),
  ),
  'Email?': type(EmailSchema).and(type('unknown').describe('The email address for the user.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, user-specified identifier for this request that ensures idempotency. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags for the user.')),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DeleteAddressBookResponseSchema = type({})

export type DeleteAddressBookResponse = typeof DeleteAddressBookResponseSchema.infer

export const DeleteAddressBookRequestSchema = type({
  AddressBookArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the address book to delete.'),
  ),
})

export type DeleteAddressBookRequest = typeof DeleteAddressBookRequestSchema.infer

export const DeleteBusinessReportScheduleResponseSchema = type({})

export type DeleteBusinessReportScheduleResponse =
  typeof DeleteBusinessReportScheduleResponseSchema.infer

export const DeleteBusinessReportScheduleRequestSchema = type({
  ScheduleArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the business report schedule.'),
  ),
})

export type DeleteBusinessReportScheduleRequest =
  typeof DeleteBusinessReportScheduleRequestSchema.infer

export const DeleteConferenceProviderResponseSchema = type({})

export type DeleteConferenceProviderResponse = typeof DeleteConferenceProviderResponseSchema.infer

export const DeleteConferenceProviderRequestSchema = type({
  ConferenceProviderArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the conference provider.'),
  ),
})

export type DeleteConferenceProviderRequest = typeof DeleteConferenceProviderRequestSchema.infer

export const DeleteContactResponseSchema = type({})

export type DeleteContactResponse = typeof DeleteContactResponseSchema.infer

export const DeleteContactRequestSchema = type({
  ContactArn: type(ArnSchema).and(type('unknown').describe('The ARN of the contact to delete.')),
})

export type DeleteContactRequest = typeof DeleteContactRequestSchema.infer

export const DeleteDeviceResponseSchema = type({})

export type DeleteDeviceResponse = typeof DeleteDeviceResponseSchema.infer

export const DeleteDeviceRequestSchema = type({
  DeviceArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the device for which to request details.'),
  ),
})

export type DeleteDeviceRequest = typeof DeleteDeviceRequestSchema.infer

export const DeleteDeviceUsageDataResponseSchema = type({})

export type DeleteDeviceUsageDataResponse = typeof DeleteDeviceUsageDataResponseSchema.infer

export const DeviceUsageTypeSchema = type("'VOICE'")

export type DeviceUsageType = typeof DeviceUsageTypeSchema.infer

export const DeleteDeviceUsageDataRequestSchema = type({
  DeviceArn: type(ArnSchema).and(type('unknown').describe('The ARN of the device.')),
  DeviceUsageType: type(DeviceUsageTypeSchema).and(
    type('unknown').describe('The type of usage data to delete.'),
  ),
})

export type DeleteDeviceUsageDataRequest = typeof DeleteDeviceUsageDataRequestSchema.infer

export const DeleteGatewayGroupResponseSchema = type({})

export type DeleteGatewayGroupResponse = typeof DeleteGatewayGroupResponseSchema.infer

export const DeleteGatewayGroupRequestSchema = type({
  GatewayGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the gateway group to delete.'),
  ),
})

export type DeleteGatewayGroupRequest = typeof DeleteGatewayGroupRequestSchema.infer

export const ResourceAssociatedExceptionSchema = type('unknown')

export type ResourceAssociatedException = typeof ResourceAssociatedExceptionSchema.infer

export const DeleteNetworkProfileResponseSchema = type({})

export type DeleteNetworkProfileResponse = typeof DeleteNetworkProfileResponseSchema.infer

export const DeleteNetworkProfileRequestSchema = type({
  NetworkProfileArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
})

export type DeleteNetworkProfileRequest = typeof DeleteNetworkProfileRequestSchema.infer

export const DeleteProfileResponseSchema = type({})

export type DeleteProfileResponse = typeof DeleteProfileResponseSchema.infer

export const DeleteProfileRequestSchema = type({
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room profile to delete. Required.'),
  ),
})

export type DeleteProfileRequest = typeof DeleteProfileRequestSchema.infer

export const DeleteRoomResponseSchema = type({})

export type DeleteRoomResponse = typeof DeleteRoomResponseSchema.infer

export const DeleteRoomRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room to delete. Required.'),
  ),
})

export type DeleteRoomRequest = typeof DeleteRoomRequestSchema.infer

export const DeleteRoomSkillParameterResponseSchema = type({})

export type DeleteRoomSkillParameterResponse = typeof DeleteRoomSkillParameterResponseSchema.infer

export const RoomSkillParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RoomSkillParameterKey = typeof RoomSkillParameterKeySchema.infer

export const DeleteRoomSkillParameterRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room from which to remove the room skill parameter details.',
    ),
  ),
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe(
      'The ID of the skill from which to remove the room skill parameter details.',
    ),
  ),
  ParameterKey: type(RoomSkillParameterKeySchema).and(
    type('unknown').describe('The room skill parameter key for which to remove details.'),
  ),
})

export type DeleteRoomSkillParameterRequest = typeof DeleteRoomSkillParameterRequestSchema.infer

export const DeleteSkillAuthorizationResponseSchema = type({})

export type DeleteSkillAuthorizationResponse = typeof DeleteSkillAuthorizationResponseSchema.infer

export const DeleteSkillAuthorizationRequestSchema = type({
  SkillId: type(SkillIdSchema).and(type('unknown').describe('The unique identifier of a skill.')),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The room that the skill is authorized for.'),
  ),
})

export type DeleteSkillAuthorizationRequest = typeof DeleteSkillAuthorizationRequestSchema.infer

export const DeleteSkillGroupResponseSchema = type({})

export type DeleteSkillGroupResponse = typeof DeleteSkillGroupResponseSchema.infer

export const DeleteSkillGroupRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group to delete. Required.'),
  ),
})

export type DeleteSkillGroupRequest = typeof DeleteSkillGroupRequestSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const EnrollmentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EnrollmentId = typeof EnrollmentIdSchema.infer

export const DeleteUserRequestSchema = type({
  'UserArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the user to delete in the organization. Required.'),
  ),
  EnrollmentId: type(EnrollmentIdSchema).and(
    type('unknown').describe("The ARN of the user's enrollment in the organization. Required."),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const DisassociateContactFromAddressBookResponseSchema = type({})

export type DisassociateContactFromAddressBookResponse =
  typeof DisassociateContactFromAddressBookResponseSchema.infer

export const DisassociateContactFromAddressBookRequestSchema = type({
  ContactArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the contact to disassociate from an address book.'),
  ),
  AddressBookArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the address from which to disassociate the contact.'),
  ),
})

export type DisassociateContactFromAddressBookRequest =
  typeof DisassociateContactFromAddressBookRequestSchema.infer

export const DisassociateDeviceFromRoomResponseSchema = type({})

export type DisassociateDeviceFromRoomResponse =
  typeof DisassociateDeviceFromRoomResponseSchema.infer

export const DisassociateDeviceFromRoomRequestSchema = type({
  'DeviceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the device to disassociate from a room. Required.'),
  ),
})

export type DisassociateDeviceFromRoomRequest = typeof DisassociateDeviceFromRoomRequestSchema.infer

export const DisassociateSkillFromSkillGroupResponseSchema = type({})

export type DisassociateSkillFromSkillGroupResponse =
  typeof DisassociateSkillFromSkillGroupResponseSchema.infer

export const DisassociateSkillFromSkillGroupRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The unique identifier of a skill. Required.'),
  ),
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe('The ARN of a skill group to associate to a skill.'),
  ),
})

export type DisassociateSkillFromSkillGroupRequest =
  typeof DisassociateSkillFromSkillGroupRequestSchema.infer

export const DisassociateSkillFromUsersResponseSchema = type({})

export type DisassociateSkillFromUsersResponse =
  typeof DisassociateSkillFromUsersResponseSchema.infer

export const DisassociateSkillFromUsersRequestSchema = type({
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe(
      ' The private skill ID you want to make unavailable for enrolled users.',
    ),
  ),
})

export type DisassociateSkillFromUsersRequest = typeof DisassociateSkillFromUsersRequestSchema.infer

export const DisassociateSkillGroupFromRoomResponseSchema = type({})

export type DisassociateSkillGroupFromRoomResponse =
  typeof DisassociateSkillGroupFromRoomResponseSchema.infer

export const DisassociateSkillGroupFromRoomRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group to disassociate from a room. Required.'),
  ),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room from which the skill group is to be disassociated. Required.',
    ),
  ),
})

export type DisassociateSkillGroupFromRoomRequest =
  typeof DisassociateSkillGroupFromRoomRequestSchema.infer

export const ForgetSmartHomeAppliancesResponseSchema = type({})

export type ForgetSmartHomeAppliancesResponse = typeof ForgetSmartHomeAppliancesResponseSchema.infer

export const ForgetSmartHomeAppliancesRequestSchema = type({
  RoomArn: type(ArnSchema).and(
    type('unknown').describe('The room that the appliances are associated with.'),
  ),
})

export type ForgetSmartHomeAppliancesRequest = typeof ForgetSmartHomeAppliancesRequestSchema.infer

export const AddressBookSchema = type({
  'AddressBookArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the address book.')),
  'Name?': type(AddressBookNameSchema).and(
    type('unknown').describe('The name of the address book.'),
  ),
  'Description?': type(AddressBookDescriptionSchema).and(
    type('unknown').describe('The description of the address book.'),
  ),
}).describe('An address book with attributes.')

export type AddressBook = typeof AddressBookSchema.infer

export const GetAddressBookResponseSchema = type({
  'AddressBook?': type(AddressBookSchema).and(
    type('unknown').describe('The details of the requested address book.'),
  ),
})

export type GetAddressBookResponse = typeof GetAddressBookResponseSchema.infer

export const GetAddressBookRequestSchema = type({
  AddressBookArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the address book for which to request details.'),
  ),
})

export type GetAddressBookRequest = typeof GetAddressBookRequestSchema.infer

export const ConferencePreferenceSchema = type({
  'DefaultConferenceProviderArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the default conference provider.'),
  ),
}).describe(
  'The default conference provider that is used if no other scheduled meetings are detected.',
)

export type ConferencePreference = typeof ConferencePreferenceSchema.infer

export const GetConferencePreferenceResponseSchema = type({
  'Preference?': type(ConferencePreferenceSchema).and(
    type('unknown').describe('The conference preference.'),
  ),
})

export type GetConferencePreferenceResponse = typeof GetConferencePreferenceResponseSchema.infer

export const GetConferencePreferenceRequestSchema = type({})

export type GetConferencePreferenceRequest = typeof GetConferencePreferenceRequestSchema.infer

export const ConferenceProviderSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created conference provider.'),
  ),
  'Name?': type(ConferenceProviderNameSchema).and(
    type('unknown').describe('The name of the conference provider.'),
  ),
  'Type?': type(ConferenceProviderTypeSchema).and(
    type('unknown').describe('The type of conference providers.'),
  ),
  'IPDialIn?': type(IPDialInSchema).and(
    type('unknown').describe('The IP endpoint and protocol for calling.'),
  ),
  'PSTNDialIn?': type(PSTNDialInSchema).and(
    type('unknown').describe('The information for PSTN conferencing.'),
  ),
  'MeetingSetting?': type(MeetingSettingSchema).and(
    type('unknown').describe('The meeting settings for the conference provider.'),
  ),
}).describe(
  'An entity that provides a conferencing solution. Alexa for Business acts as the voice interface and mediator that connects users to their preferred conference provider. Examples of conference providers include Amazon Chime, Zoom, Cisco, and Polycom. ',
)

export type ConferenceProvider = typeof ConferenceProviderSchema.infer

export const GetConferenceProviderResponseSchema = type({
  'ConferenceProvider?': type(ConferenceProviderSchema).and(
    type('unknown').describe('The conference provider.'),
  ),
})

export type GetConferenceProviderResponse = typeof GetConferenceProviderResponseSchema.infer

export const GetConferenceProviderRequestSchema = type({
  ConferenceProviderArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the newly created conference provider.'),
  ),
})

export type GetConferenceProviderRequest = typeof GetConferenceProviderRequestSchema.infer

export const ContactSchema = type({
  'ContactArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the contact.')),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The name of the contact to display on the console.'),
  ),
  'FirstName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'The first name of the contact, used to call the contact on the device.',
    ),
  ),
  'LastName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'The last name of the contact, used to call the contact on the device.',
    ),
  ),
  'PhoneNumber?': type(RawPhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The list of phone numbers for the contact.'),
  ),
  'SipAddresses?': type(SipAddressListSchema).and(
    type('unknown').describe('The list of SIP addresses for the contact.'),
  ),
}).describe('A contact with attributes.')

export type Contact = typeof ContactSchema.infer

export const GetContactResponseSchema = type({
  'Contact?': type(ContactSchema).and(
    type('unknown').describe('The details of the requested contact.'),
  ),
})

export type GetContactResponse = typeof GetContactResponseSchema.infer

export const GetContactRequestSchema = type({
  ContactArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the contact for which to request details.'),
  ),
})

export type GetContactRequest = typeof GetContactRequestSchema.infer

export const DeviceSerialNumberSchema = type('string').and(/[a-zA-Z0-9]{1,200}/)

export type DeviceSerialNumber = typeof DeviceSerialNumberSchema.infer

export const DeviceTypeSchema = type('string').and(/[a-zA-Z0-9]{1,200}/)

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DeviceName = typeof DeviceNameSchema.infer

export const SoftwareVersionSchema = type('string')

export type SoftwareVersion = typeof SoftwareVersionSchema.infer

export const MacAddressSchema = type('string')

export type MacAddress = typeof MacAddressSchema.infer

export const DeviceStatusSchema = type(
  "'READY' | 'PENDING' | 'WAS_OFFLINE' | 'DEREGISTERED' | 'FAILED'",
)

export type DeviceStatus = typeof DeviceStatusSchema.infer

export const FeatureSchema = type(
  "'BLUETOOTH' | 'VOLUME' | 'NOTIFICATIONS' | 'LISTS' | 'SKILLS' | 'NETWORK_PROFILE' | 'SETTINGS' | 'ALL'",
)

export type Feature = typeof FeatureSchema.infer

export const DeviceStatusDetailCodeSchema = type.enumerated(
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
)

export type DeviceStatusDetailCode = typeof DeviceStatusDetailCodeSchema.infer

export const DeviceStatusDetailSchema = type({
  'Feature?': type(FeatureSchema).and(
    type('unknown').describe('The list of available features on the device.'),
  ),
  'Code?': type(DeviceStatusDetailCodeSchema).and(
    type('unknown').describe('The device status detail code.'),
  ),
}).describe('Details of a device’s status.')

export type DeviceStatusDetail = typeof DeviceStatusDetailSchema.infer

export const DeviceStatusDetailsSchema = type(DeviceStatusDetailSchema).array()

export type DeviceStatusDetails = typeof DeviceStatusDetailsSchema.infer

export const ConnectionStatusSchema = type("'ONLINE' | 'OFFLINE'")

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ConnectionStatusUpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ConnectionStatusUpdatedTime = typeof ConnectionStatusUpdatedTimeSchema.infer

export const DeviceStatusInfoSchema = type({
  'DeviceStatusDetails?': type(DeviceStatusDetailsSchema).and(
    type('unknown').describe('One or more device status detail descriptions.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusSchema).and(
    type('unknown').describe(
      'The latest available information about the connection status of a device. ',
    ),
  ),
  'ConnectionStatusUpdatedTime?': type(ConnectionStatusUpdatedTimeSchema).and(
    type('unknown').describe('The time (in epoch) when the device connection status changed.'),
  ),
}).describe("Detailed information about a device's status.")

export type DeviceStatusInfo = typeof DeviceStatusInfoSchema.infer

export const CertificateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CertificateTime = typeof CertificateTimeSchema.infer

export const DeviceNetworkProfileInfoSchema = type({
  'NetworkProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the certificate associated with a device.'),
  ),
  'CertificateExpirationTime?': type(CertificateTimeSchema).and(
    type('unknown').describe('The time (in epoch) when the certificate expires.'),
  ),
}).describe("Detailed information about a device's network profile.")

export type DeviceNetworkProfileInfo = typeof DeviceNetworkProfileInfoSchema.infer

export const DeviceSchema = type({
  'DeviceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a device.')),
  'DeviceSerialNumber?': type(DeviceSerialNumberSchema).and(
    type('unknown').describe('The serial number of a device.'),
  ),
  'DeviceType?': type(DeviceTypeSchema).and(type('unknown').describe('The type of a device.')),
  'DeviceName?': type(DeviceNameSchema).and(type('unknown').describe('The name of a device.')),
  'SoftwareVersion?': type(SoftwareVersionSchema).and(
    type('unknown').describe('The software version of a device.'),
  ),
  'MacAddress?': type(MacAddressSchema).and(
    type('unknown').describe('The MAC address of a device.'),
  ),
  'RoomArn?': type(ArnSchema).and(type('unknown').describe('The room ARN of a device.')),
  'DeviceStatus?': type(DeviceStatusSchema).and(
    type('unknown').describe(
      'The status of a device. If the status is not READY, check the DeviceStatusInfo value for details.',
    ),
  ),
  'DeviceStatusInfo?': type(DeviceStatusInfoSchema).and(
    type('unknown').describe("Detailed information about a device's status."),
  ),
  'NetworkProfileInfo?': type(DeviceNetworkProfileInfoSchema).and(
    type('unknown').describe("Detailed information about a device's network profile."),
  ),
}).describe('A device with attributes.')

export type Device = typeof DeviceSchema.infer

export const GetDeviceResponseSchema = type({
  'Device?': type(DeviceSchema).and(
    type('unknown').describe('The details of the device requested. Required.'),
  ),
})

export type GetDeviceResponse = typeof GetDeviceResponseSchema.infer

export const GetDeviceRequestSchema = type({
  'DeviceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the device for which to request details. Required.'),
  ),
})

export type GetDeviceRequest = typeof GetDeviceRequestSchema.infer

export const GatewayNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type GatewayName = typeof GatewayNameSchema.infer

export const GatewayDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type GatewayDescription = typeof GatewayDescriptionSchema.infer

export const GatewayVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type GatewayVersion = typeof GatewayVersionSchema.infer

export const GatewaySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the gateway.')),
  'Name?': type(GatewayNameSchema).and(type('unknown').describe('The name of the gateway.')),
  'Description?': type(GatewayDescriptionSchema).and(
    type('unknown').describe('The description of the gateway.'),
  ),
  'GatewayGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the gateway group that the gateway is associated to.'),
  ),
  'SoftwareVersion?': type(GatewayVersionSchema).and(
    type('unknown').describe(
      'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
    ),
  ),
}).describe('The details of the gateway. ')

export type Gateway = typeof GatewaySchema.infer

export const GetGatewayResponseSchema = type({
  'Gateway?': type(GatewaySchema).and(type('unknown').describe('The details of the gateway.')),
})

export type GetGatewayResponse = typeof GetGatewayResponseSchema.infer

export const GetGatewayRequestSchema = type({
  GatewayArn: type(ArnSchema).and(type('unknown').describe('The ARN of the gateway to get.')),
})

export type GetGatewayRequest = typeof GetGatewayRequestSchema.infer

export const GatewayGroupSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the gateway group.')),
  'Name?': type(GatewayGroupNameSchema).and(
    type('unknown').describe('The name of the gateway group.'),
  ),
  'Description?': type(GatewayGroupDescriptionSchema).and(
    type('unknown').describe('The description of the gateway group.'),
  ),
}).describe('The details of the gateway group.')

export type GatewayGroup = typeof GatewayGroupSchema.infer

export const GetGatewayGroupResponseSchema = type({ 'GatewayGroup?': GatewayGroupSchema })

export type GetGatewayGroupResponse = typeof GetGatewayGroupResponseSchema.infer

export const GetGatewayGroupRequestSchema = type({
  GatewayGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the gateway group to get.'),
  ),
})

export type GetGatewayGroupRequest = typeof GetGatewayGroupRequestSchema.infer

export const OrganizationNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type OrganizationName = typeof OrganizationNameSchema.infer

export const ShortSkillIdListSchema = type(type(SkillIdSchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type ShortSkillIdList = typeof ShortSkillIdListSchema.infer

export const GetInvitationConfigurationResponseSchema = type({
  'OrganizationName?': type(OrganizationNameSchema).and(
    type('unknown').describe(
      'The name of the organization sending the enrollment invite to a user.',
    ),
  ),
  'ContactEmail?': type(EmailSchema).and(
    type('unknown').describe(
      'The email ID of the organization or individual contact that the enrolled user can use. ',
    ),
  ),
  'PrivateSkillIds?': type(ShortSkillIdListSchema).and(
    type('unknown').describe(
      'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
    ),
  ),
})

export type GetInvitationConfigurationResponse =
  typeof GetInvitationConfigurationResponseSchema.infer

export const GetInvitationConfigurationRequestSchema = type({})

export type GetInvitationConfigurationRequest = typeof GetInvitationConfigurationRequestSchema.infer

export const NetworkProfileSchema = type({
  'NetworkProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
  'NetworkProfileName?': type(NetworkProfileNameSchema).and(
    type('unknown').describe('The name of the network profile associated with a device.'),
  ),
  'Description?': type(NetworkProfileDescriptionSchema).and(
    type('unknown').describe("Detailed information about a device's network profile."),
  ),
  'Ssid?': type(NetworkSsidSchema).and(type('unknown').describe('The SSID of the Wi-Fi network.')),
  'SecurityType?': type(NetworkSecurityTypeSchema).and(
    type('unknown').describe(
      'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
    ),
  ),
  'EapMethod?': type(NetworkEapMethodSchema).and(
    type('unknown').describe(
      'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported. ',
    ),
  ),
  'CurrentPassword?': type(CurrentWiFiPasswordSchema).and(
    type('unknown').describe('The current password of the Wi-Fi network.'),
  ),
  'NextPassword?': type(NextWiFiPasswordSchema).and(
    type('unknown').describe(
      'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
    ),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
    ),
  ),
  'TrustAnchors?': type(TrustAnchorListSchema).and(
    type('unknown').describe(
      'The root certificates of your authentication server, which is installed on your devices and used to trust your authentication server during EAP negotiation.',
    ),
  ),
}).describe('The network profile associated with a device.')

export type NetworkProfile = typeof NetworkProfileSchema.infer

export const GetNetworkProfileResponseSchema = type({
  'NetworkProfile?': type(NetworkProfileSchema).and(
    type('unknown').describe('The network profile associated with a device.'),
  ),
})

export type GetNetworkProfileResponse = typeof GetNetworkProfileResponseSchema.infer

export const GetNetworkProfileRequestSchema = type({
  NetworkProfileArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
})

export type GetNetworkProfileRequest = typeof GetNetworkProfileRequestSchema.infer

export const InvalidSecretsManagerResourceExceptionSchema = type('unknown')

export type InvalidSecretsManagerResourceException =
  typeof InvalidSecretsManagerResourceExceptionSchema.infer

export const EndOfMeetingReminderSchema = type({
  'ReminderAtMinutes?': type(EndOfMeetingReminderMinutesListSchema).and(
    type('unknown').describe(
      'A range of 3 to 15 minutes that determines when the reminder begins.',
    ),
  ),
  'ReminderType?': type(EndOfMeetingReminderTypeSchema).and(
    type('unknown').describe(
      'The type of sound that users hear during the end of meeting reminder. ',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether an end of meeting reminder is enabled or not.'),
  ),
}).describe(
  'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
)

export type EndOfMeetingReminder = typeof EndOfMeetingReminderSchema.infer

export const InstantBookingSchema = type({
  'DurationInMinutes?': type(MinutesSchema).and(
    type('unknown').describe(
      'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa. ',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether instant booking is enabled or not.'),
  ),
}).describe(
  'Settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
)

export type InstantBooking = typeof InstantBookingSchema.infer

export const RequireCheckInSchema = type({
  'ReleaseAfterMinutes?': type(MinutesSchema).and(
    type('unknown').describe(
      "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether require check in is enabled or not.'),
  ),
}).describe(
  'Settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
)

export type RequireCheckIn = typeof RequireCheckInSchema.infer

export const MeetingRoomConfigurationSchema = type({
  'RoomUtilizationMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether room utilization metrics are enabled or not.'),
  ),
  'EndOfMeetingReminder?': type(EndOfMeetingReminderSchema).and(
    type('unknown').describe(
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
    ),
  ),
  'InstantBooking?': type(InstantBookingSchema).and(
    type('unknown').describe(
      'Settings to automatically book the room if available for a configured duration when joining a meeting with Alexa. ',
    ),
  ),
  'RequireCheckIn?': type(RequireCheckInSchema).and(
    type('unknown').describe(
      "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into. This makes the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
    ),
  ),
}).describe('Meeting room settings of a room profile.')

export type MeetingRoomConfiguration = typeof MeetingRoomConfigurationSchema.infer

export const ProfileSchema = type({
  'ProfileArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a room profile.')),
  'ProfileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of a room profile.'),
  ),
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe('Retrieves if the profile is default or not.'),
  ),
  'Address?': type(AddressSchema).and(type('unknown').describe('The address of a room profile.')),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe('The time zone of a room profile.'),
  ),
  'DistanceUnit?': type(DistanceUnitSchema).and(
    type('unknown').describe('The distance unit of a room profile.'),
  ),
  'TemperatureUnit?': type(TemperatureUnitSchema).and(
    type('unknown').describe('The temperature unit of a room profile.'),
  ),
  'WakeWord?': type(WakeWordSchema).and(
    type('unknown').describe('The wake word of a room profile.'),
  ),
  'Locale?': type(DeviceLocaleSchema).and(
    type('unknown').describe(
      'The locale of a room profile. (This is currently available only to a limited preview audience.)',
    ),
  ),
  'SetupModeDisabled?': type(BooleanSchema).and(
    type('unknown').describe('The setup mode of a room profile.'),
  ),
  'MaxVolumeLimit?': type(MaxVolumeLimitSchema).and(
    type('unknown').describe('The max volume limit of a room profile.'),
  ),
  'PSTNEnabled?': type(BooleanSchema).and(
    type('unknown').describe('The PSTN setting of a room profile.'),
  ),
  'DataRetentionOptIn?': type(BooleanSchema).and(
    type('unknown').describe('Whether data retention of the profile is enabled.'),
  ),
  'AddressBookArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the address book.')),
  'MeetingRoomConfiguration?': type(MeetingRoomConfigurationSchema).and(
    type('unknown').describe('Meeting room settings of a room profile.'),
  ),
}).describe('A room profile with attributes.')

export type Profile = typeof ProfileSchema.infer

export const GetProfileResponseSchema = type({
  'Profile?': type(ProfileSchema).and(
    type('unknown').describe('The details of the room profile requested. Required.'),
  ),
})

export type GetProfileResponse = typeof GetProfileResponseSchema.infer

export const GetProfileRequestSchema = type({
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room profile for which to request details. Required.'),
  ),
})

export type GetProfileRequest = typeof GetProfileRequestSchema.infer

export const RoomSchema = type({
  'RoomArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a room.')),
  'RoomName?': type(RoomNameSchema).and(type('unknown').describe('The name of a room.')),
  'Description?': type(RoomDescriptionSchema).and(
    type('unknown').describe('The description of a room.'),
  ),
  'ProviderCalendarId?': type(ProviderCalendarIdSchema).and(
    type('unknown').describe('The provider calendar ARN of a room.'),
  ),
  'ProfileArn?': type(ArnSchema).and(type('unknown').describe('The profile ARN of a room.')),
}).describe('A room with attributes.')

export type Room = typeof RoomSchema.infer

export const GetRoomResponseSchema = type({
  'Room?': type(RoomSchema).and(type('unknown').describe('The details of the room requested.')),
})

export type GetRoomResponse = typeof GetRoomResponseSchema.infer

export const GetRoomRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room for which to request details. Required.'),
  ),
})

export type GetRoomRequest = typeof GetRoomRequestSchema.infer

export const RoomSkillParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RoomSkillParameterValue = typeof RoomSkillParameterValueSchema.infer

export const RoomSkillParameterSchema = type({
  ParameterKey: type(RoomSkillParameterKeySchema).and(
    type('unknown').describe(
      'The parameter key of a room skill parameter. ParameterKey is an enumerated type that only takes “DEFAULT” or “SCOPE” as valid values.',
    ),
  ),
  ParameterValue: type(RoomSkillParameterValueSchema).and(
    type('unknown').describe('The parameter value of a room skill parameter.'),
  ),
}).describe('A skill parameter associated with a room.')

export type RoomSkillParameter = typeof RoomSkillParameterSchema.infer

export const GetRoomSkillParameterResponseSchema = type({
  'RoomSkillParameter?': type(RoomSkillParameterSchema).and(
    type('unknown').describe('The details of the room skill parameter requested. Required.'),
  ),
})

export type GetRoomSkillParameterResponse = typeof GetRoomSkillParameterResponseSchema.infer

export const GetRoomSkillParameterRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room from which to get the room skill parameter details. ',
    ),
  ),
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe(
      'The ARN of the skill from which to get the room skill parameter details. Required.',
    ),
  ),
  ParameterKey: type(RoomSkillParameterKeySchema).and(
    type('unknown').describe('The room skill parameter key for which to get details. Required.'),
  ),
})

export type GetRoomSkillParameterRequest = typeof GetRoomSkillParameterRequestSchema.infer

export const SkillGroupSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a skill group.')),
  'SkillGroupName?': type(SkillGroupNameSchema).and(
    type('unknown').describe('The name of a skill group.'),
  ),
  'Description?': type(SkillGroupDescriptionSchema).and(
    type('unknown').describe('The description of a skill group.'),
  ),
}).describe('A skill group with attributes.')

export type SkillGroup = typeof SkillGroupSchema.infer

export const GetSkillGroupResponseSchema = type({
  'SkillGroup?': type(SkillGroupSchema).and(
    type('unknown').describe('The details of the skill group requested. Required.'),
  ),
})

export type GetSkillGroupResponse = typeof GetSkillGroupResponseSchema.infer

export const GetSkillGroupRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group for which to get details. Required.'),
  ),
})

export type GetSkillGroupRequest = typeof GetSkillGroupRequestSchema.infer

export const BusinessReportStatusSchema = type("'RUNNING' | 'SUCCEEDED' | 'FAILED'")

export type BusinessReportStatus = typeof BusinessReportStatusSchema.infer

export const BusinessReportFailureCodeSchema = type(
  "'ACCESS_DENIED' | 'NO_SUCH_BUCKET' | 'INTERNAL_FAILURE'",
)

export type BusinessReportFailureCode = typeof BusinessReportFailureCodeSchema.infer

export const BusinessReportS3PathSchema = type('string')

export type BusinessReportS3Path = typeof BusinessReportS3PathSchema.infer

export const BusinessReportS3LocationSchema = type({
  'Path?': type(BusinessReportS3PathSchema).and(
    type('unknown').describe('The path of the business report.'),
  ),
  'BucketName?': type(CustomerS3BucketNameSchema).and(
    type('unknown').describe('The S3 bucket name of the output reports.'),
  ),
}).describe('The S3 location of the output reports.')

export type BusinessReportS3Location = typeof BusinessReportS3LocationSchema.infer

export const BusinessReportDeliveryTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type BusinessReportDeliveryTime = typeof BusinessReportDeliveryTimeSchema.infer

export const BusinessReportDownloadUrlSchema = type('string')

export type BusinessReportDownloadUrl = typeof BusinessReportDownloadUrlSchema.infer

export const BusinessReportSchema = type({
  'Status?': type(BusinessReportStatusSchema).and(
    type('unknown').describe(
      'The status of the report generation execution (RUNNING, SUCCEEDED, or FAILED).',
    ),
  ),
  'FailureCode?': type(BusinessReportFailureCodeSchema).and(
    type('unknown').describe('The failure code.'),
  ),
  'S3Location?': type(BusinessReportS3LocationSchema).and(
    type('unknown').describe('The S3 location of the output reports.'),
  ),
  'DeliveryTime?': type(BusinessReportDeliveryTimeSchema).and(
    type('unknown').describe('The time of report delivery.'),
  ),
  'DownloadUrl?': type(BusinessReportDownloadUrlSchema).and(
    type('unknown').describe('The download link where a user can download the report.'),
  ),
}).describe('Usage report with specified parameters.')

export type BusinessReport = typeof BusinessReportSchema.infer

export const BusinessReportScheduleSchema = type({
  'ScheduleArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the business report schedule.'),
  ),
  'ScheduleName?': type(BusinessReportScheduleNameSchema).and(
    type('unknown').describe('The name identifier of the schedule.'),
  ),
  'S3BucketName?': type(CustomerS3BucketNameSchema).and(
    type('unknown').describe('The S3 bucket name of the output reports.'),
  ),
  'S3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The S3 key where the report is delivered.'),
  ),
  'Format?': type(BusinessReportFormatSchema).and(
    type('unknown').describe(
      'The format of the generated report (individual CSV files or zipped files of individual files).',
    ),
  ),
  'ContentRange?': type(BusinessReportContentRangeSchema).and(
    type('unknown').describe('The content range of the reports.'),
  ),
  'Recurrence?': type(BusinessReportRecurrenceSchema).and(
    type('unknown').describe('The recurrence of the reports.'),
  ),
  'LastBusinessReport?': type(BusinessReportSchema).and(
    type('unknown').describe(
      'The details of the last business report delivery for a specified time interval.',
    ),
  ),
}).describe('The schedule of the usage report.')

export type BusinessReportSchedule = typeof BusinessReportScheduleSchema.infer

export const BusinessReportScheduleListSchema = type(BusinessReportScheduleSchema).array()

export type BusinessReportScheduleList = typeof BusinessReportScheduleListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1100 || ctx.mustBe('at most 1100 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListBusinessReportSchedulesResponseSchema = type({
  'BusinessReportSchedules?': type(BusinessReportScheduleListSchema).and(
    type('unknown').describe('The schedule of the reports.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to list the remaining schedules from the previous API call.',
    ),
  ),
})

export type ListBusinessReportSchedulesResponse =
  typeof ListBusinessReportSchedulesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListBusinessReportSchedulesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to list the remaining schedules from the previous API call.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of schedules listed in the call.'),
  ),
})

export type ListBusinessReportSchedulesRequest =
  typeof ListBusinessReportSchedulesRequestSchema.infer

export const ConferenceProvidersListSchema = type(ConferenceProviderSchema).array()

export type ConferenceProvidersList = typeof ConferenceProvidersListSchema.infer

export const ListConferenceProvidersResponseSchema = type({
  'ConferenceProviders?': type(ConferenceProvidersListSchema).and(
    type('unknown').describe('The conference providers.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
})

export type ListConferenceProvidersResponse = typeof ListConferenceProvidersResponseSchema.infer

export const ListConferenceProvidersRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of conference providers to be returned, per paginated calls.',
    ),
  ),
})

export type ListConferenceProvidersRequest = typeof ListConferenceProvidersRequestSchema.infer

export const DeviceEventTypeSchema = type("'CONNECTION_STATUS' | 'DEVICE_STATUS'")

export type DeviceEventType = typeof DeviceEventTypeSchema.infer

export const DeviceEventValueSchema = type('string')

export type DeviceEventValue = typeof DeviceEventValueSchema.infer

export const DeviceEventTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeviceEventTime = typeof DeviceEventTimeSchema.infer

export const DeviceEventSchema = type({
  'Type?': type(DeviceEventTypeSchema).and(type('unknown').describe('The type of device event.')),
  'Value?': type(DeviceEventValueSchema).and(type('unknown').describe('The value of the event.')),
  'Timestamp?': type(DeviceEventTimeSchema).and(
    type('unknown').describe('The time (in epoch) when the event occurred. '),
  ),
}).describe('The list of device events.')

export type DeviceEvent = typeof DeviceEventSchema.infer

export const DeviceEventListSchema = type(DeviceEventSchema).array()

export type DeviceEventList = typeof DeviceEventListSchema.infer

export const ListDeviceEventsResponseSchema = type({
  'DeviceEvents?': type(DeviceEventListSchema).and(
    type('unknown').describe('The device events requested for the device ARN.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
})

export type ListDeviceEventsResponse = typeof ListDeviceEventsResponseSchema.infer

export const ListDeviceEventsRequestSchema = type({
  DeviceArn: type(ArnSchema).and(type('unknown').describe('The ARN of a device.')),
  'EventType?': type(DeviceEventTypeSchema).and(
    type('unknown').describe(
      "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults. When the end of results is reached, the response has a value of null.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. The default value is 50. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
})

export type ListDeviceEventsRequest = typeof ListDeviceEventsRequestSchema.infer

export const GatewayGroupSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the gateway group.')),
  'Name?': type(GatewayGroupNameSchema).and(
    type('unknown').describe('The name of the gateway group.'),
  ),
  'Description?': type(GatewayGroupDescriptionSchema).and(
    type('unknown').describe('The description of the gateway group.'),
  ),
}).describe('The summary of a gateway group.')

export type GatewayGroupSummary = typeof GatewayGroupSummarySchema.infer

export const GatewayGroupSummariesSchema = type(GatewayGroupSummarySchema).array()

export type GatewayGroupSummaries = typeof GatewayGroupSummariesSchema.infer

export const ListGatewayGroupsResponseSchema = type({
  'GatewayGroups?': type(GatewayGroupSummariesSchema).and(
    type('unknown').describe('The gateway groups in the list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate though multiple pages of gateway group summaries.',
    ),
  ),
})

export type ListGatewayGroupsResponse = typeof ListGatewayGroupsResponseSchema.infer

export const ListGatewayGroupsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate though multiple pages of gateway group summaries.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of gateway group summaries to return. The default is 50.',
    ),
  ),
})

export type ListGatewayGroupsRequest = typeof ListGatewayGroupsRequestSchema.infer

export const GatewaySummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the gateway.')),
  'Name?': type(GatewayNameSchema).and(type('unknown').describe('The name of the gateway.')),
  'Description?': type(GatewayDescriptionSchema).and(
    type('unknown').describe('The description of the gateway.'),
  ),
  'GatewayGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the gateway group that the gateway is associated to.'),
  ),
  'SoftwareVersion?': type(GatewayVersionSchema).and(
    type('unknown').describe(
      'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
    ),
  ),
}).describe('The summary of a gateway.')

export type GatewaySummary = typeof GatewaySummarySchema.infer

export const GatewaySummariesSchema = type(GatewaySummarySchema).array()

export type GatewaySummaries = typeof GatewaySummariesSchema.infer

export const ListGatewaysResponseSchema = type({
  'Gateways?': type(GatewaySummariesSchema).and(
    type('unknown').describe('The gateways in the list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate though multiple pages of gateway summaries.',
    ),
  ),
})

export type ListGatewaysResponse = typeof ListGatewaysResponseSchema.infer

export const ListGatewaysRequestSchema = type({
  'GatewayGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The gateway group ARN for which to list gateways.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate though multiple pages of gateway summaries.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of gateway summaries to return. The default is 50.',
    ),
  ),
})

export type ListGatewaysRequest = typeof ListGatewaysRequestSchema.infer

export const SkillNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SkillName = typeof SkillNameSchema.infer

export const Boolean2Schema = type('boolean')

export type Boolean2 = typeof Boolean2Schema.infer

export const EnablementTypeSchema = type("'ENABLED' | 'PENDING'")

export type EnablementType = typeof EnablementTypeSchema.infer

export const SkillTypeSchema = type("'PUBLIC' | 'PRIVATE'")

export type SkillType = typeof SkillTypeSchema.infer

export const SkillSummarySchema = type({
  'SkillId?': type(SkillIdSchema).and(type('unknown').describe('The ARN of the skill summary.')),
  'SkillName?': type(SkillNameSchema).and(type('unknown').describe('The name of the skill.')),
  'SupportsLinking?': type(Boolean2Schema).and(
    type('unknown').describe('Linking support for a skill.'),
  ),
  'EnablementType?': type(EnablementTypeSchema).and(
    type('unknown').describe(
      "Whether the skill is enabled under the user's account, or if it requires linking to be used.",
    ),
  ),
  'SkillType?': type(SkillTypeSchema).and(
    type('unknown').describe('Whether the skill is publicly available or is a private skill.'),
  ),
}).describe('The summary of skills.')

export type SkillSummary = typeof SkillSummarySchema.infer

export const SkillSummaryListSchema = type(SkillSummarySchema).array()

export type SkillSummaryList = typeof SkillSummaryListSchema.infer

export const ListSkillsResponseSchema = type({
  'SkillSummaries?': type(SkillSummaryListSchema).and(
    type('unknown').describe('The list of enabled skills requested. Required.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
})

export type ListSkillsResponse = typeof ListSkillsResponseSchema.infer

export const EnablementTypeFilterSchema = type("'ENABLED' | 'PENDING'")

export type EnablementTypeFilter = typeof EnablementTypeFilterSchema.infer

export const SkillTypeFilterSchema = type("'PUBLIC' | 'PRIVATE' | 'ALL'")

export type SkillTypeFilter = typeof SkillTypeFilterSchema.infer

export const SkillListMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10')

export type SkillListMaxResults = typeof SkillListMaxResultsSchema.infer

export const ListSkillsRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group for which to list enabled skills.'),
  ),
  'EnablementType?': type(EnablementTypeFilterSchema).and(
    type('unknown').describe("Whether the skill is enabled under the user's account."),
  ),
  'SkillType?': type(SkillTypeFilterSchema).and(
    type('unknown').describe('Whether the skill is publicly available or is a private skill.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
  'MaxResults?': type(SkillListMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
})

export type ListSkillsRequest = typeof ListSkillsRequestSchema.infer

export const CategoryIdSchema = type('number.integer >= 1')

export type CategoryId = typeof CategoryIdSchema.infer

export const CategoryNameSchema = type('string')

export type CategoryName = typeof CategoryNameSchema.infer

export const CategorySchema = type({
  'CategoryId?': type(CategoryIdSchema).and(
    type('unknown').describe('The ID of the skill store category.'),
  ),
  'CategoryName?': type(CategoryNameSchema).and(
    type('unknown').describe('The name of the skill store category.'),
  ),
}).describe(
  'The skill store category that is shown. Alexa skills are assigned a specific skill category during creation, such as News, Social, and Sports.',
)

export type Category = typeof CategorySchema.infer

export const CategoryListSchema = type(CategorySchema).array()

export type CategoryList = typeof CategoryListSchema.infer

export const ListSkillsStoreCategoriesResponseSchema = type({
  'CategoryList?': type(CategoryListSchema).and(
    type('unknown').describe('The list of categories.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
})

export type ListSkillsStoreCategoriesResponse = typeof ListSkillsStoreCategoriesResponseSchema.infer

export const ListSkillsStoreCategoriesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of categories returned, per paginated calls.'),
  ),
})

export type ListSkillsStoreCategoriesRequest = typeof ListSkillsStoreCategoriesRequestSchema.infer

export const ShortDescriptionSchema = type('string')

export type ShortDescription = typeof ShortDescriptionSchema.infer

export const IconUrlSchema = type('string')

export type IconUrl = typeof IconUrlSchema.infer

export const UtteranceSchema = type('string')

export type Utterance = typeof UtteranceSchema.infer

export const SampleUtterancesSchema = type(UtteranceSchema).array()

export type SampleUtterances = typeof SampleUtterancesSchema.infer

export const ProductDescriptionSchema = type('string')

export type ProductDescription = typeof ProductDescriptionSchema.infer

export const InvocationPhraseSchema = type('string')

export type InvocationPhrase = typeof InvocationPhraseSchema.infer

export const ReleaseDateSchema = type('string')

export type ReleaseDate = typeof ReleaseDateSchema.infer

export const EndUserLicenseAgreementSchema = type('string')

export type EndUserLicenseAgreement = typeof EndUserLicenseAgreementSchema.infer

export const GenericKeywordSchema = type('string')

export type GenericKeyword = typeof GenericKeywordSchema.infer

export const GenericKeywordsSchema = type(GenericKeywordSchema).array()

export type GenericKeywords = typeof GenericKeywordsSchema.infer

export const BulletPointSchema = type('string')

export type BulletPoint = typeof BulletPointSchema.infer

export const BulletPointsSchema = type(BulletPointSchema).array()

export type BulletPoints = typeof BulletPointsSchema.infer

export const NewInThisVersionBulletPointsSchema = type(BulletPointSchema).array()

export type NewInThisVersionBulletPoints = typeof NewInThisVersionBulletPointsSchema.infer

export const SkillStoreTypeSchema = type('string')

export type SkillStoreType = typeof SkillStoreTypeSchema.infer

export const SkillTypesSchema = type(SkillStoreTypeSchema).array()

export type SkillTypes = typeof SkillTypesSchema.infer

export const ReviewValueSchema = type('string')

export type ReviewValue = typeof ReviewValueSchema.infer

export const ReviewsSchema = type({ '[string]': ReviewValueSchema })

export type Reviews = typeof ReviewsSchema.infer

export const DeveloperNameSchema = type('string')

export type DeveloperName = typeof DeveloperNameSchema.infer

export const PrivacyPolicySchema = type('string')

export type PrivacyPolicy = typeof PrivacyPolicySchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const DeveloperInfoSchema = type({
  'DeveloperName?': type(DeveloperNameSchema).and(
    type('unknown').describe('The name of the developer.'),
  ),
  'PrivacyPolicy?': type(PrivacyPolicySchema).and(
    type('unknown').describe('The URL of the privacy policy.'),
  ),
  'Email?': type(EmailSchema).and(type('unknown').describe('The email of the developer.')),
  'Url?': type(UrlSchema).and(type('unknown').describe('The website of the developer.')),
}).describe('The details about the developer that published the skill.')

export type DeveloperInfo = typeof DeveloperInfoSchema.infer

export const SkillDetailsSchema = type({
  'ProductDescription?': type(ProductDescriptionSchema).and(
    type('unknown').describe('The description of the product.'),
  ),
  'InvocationPhrase?': type(InvocationPhraseSchema).and(
    type('unknown').describe('The phrase used to trigger the skill.'),
  ),
  'ReleaseDate?': type(ReleaseDateSchema).and(
    type('unknown').describe('The date when the skill was released.'),
  ),
  'EndUserLicenseAgreement?': type(EndUserLicenseAgreementSchema).and(
    type('unknown').describe('The URL of the end user license agreement.'),
  ),
  'GenericKeywords?': type(GenericKeywordsSchema).and(
    type('unknown').describe(
      'The generic keywords associated with the skill that can be used to find a skill.',
    ),
  ),
  'BulletPoints?': type(BulletPointsSchema).and(
    type('unknown').describe(
      'The details about what the skill supports organized as bullet points.',
    ),
  ),
  'NewInThisVersionBulletPoints?': type(NewInThisVersionBulletPointsSchema).and(
    type('unknown').describe('The updates added in bullet points.'),
  ),
  'SkillTypes?': type(SkillTypesSchema).and(type('unknown').describe('The types of skills.')),
  'Reviews?': type(ReviewsSchema).and(
    type('unknown').describe(
      '<p> <i>This member has been deprecated.</i> </p> <p>The list of reviews for the skill, including Key and Value pair.</p>',
    ),
  ),
  'DeveloperInfo?': type(DeveloperInfoSchema).and(
    type('unknown').describe('The details about the developer that published the skill.'),
  ),
}).describe('Granular information about the skill.')

export type SkillDetails = typeof SkillDetailsSchema.infer

export const SkillsStoreSkillSchema = type({
  'SkillId?': type(SkillIdSchema).and(type('unknown').describe('The ARN of the skill.')),
  'SkillName?': type(SkillNameSchema).and(type('unknown').describe('The name of the skill.')),
  'ShortDescription?': type(ShortDescriptionSchema).and(
    type('unknown').describe('Short description about the skill.'),
  ),
  'IconUrl?': type(IconUrlSchema).and(
    type('unknown').describe('The URL where the skill icon resides.'),
  ),
  'SampleUtterances?': type(SampleUtterancesSchema).and(
    type('unknown').describe('Sample utterances that interact with the skill.'),
  ),
  'SkillDetails?': type(SkillDetailsSchema).and(
    type('unknown').describe('Information about the skill.'),
  ),
  'SupportsLinking?': type(Boolean2Schema).and(
    type('unknown').describe('Linking support for a skill.'),
  ),
}).describe('The detailed information about an Alexa skill.')

export type SkillsStoreSkill = typeof SkillsStoreSkillSchema.infer

export const SkillsStoreSkillListSchema = type(SkillsStoreSkillSchema).array()

export type SkillsStoreSkillList = typeof SkillsStoreSkillListSchema.infer

export const ListSkillsStoreSkillsByCategoryResponseSchema = type({
  'SkillsStoreSkills?': type(SkillsStoreSkillListSchema).and(
    type('unknown').describe('The skill store skills.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
})

export type ListSkillsStoreSkillsByCategoryResponse =
  typeof ListSkillsStoreSkillsByCategoryResponseSchema.infer

export const ListSkillsStoreSkillsByCategoryRequestSchema = type({
  CategoryId: type(CategoryIdSchema).and(
    type('unknown').describe(
      'The category ID for which the skills are being retrieved from the skill store.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
  'MaxResults?': type(SkillListMaxResultsSchema).and(
    type('unknown').describe('The maximum number of skills returned per paginated calls.'),
  ),
})

export type ListSkillsStoreSkillsByCategoryRequest =
  typeof ListSkillsStoreSkillsByCategoryRequestSchema.infer

export const ApplianceFriendlyNameSchema = type('string')

export type ApplianceFriendlyName = typeof ApplianceFriendlyNameSchema.infer

export const ApplianceDescriptionSchema = type('string')

export type ApplianceDescription = typeof ApplianceDescriptionSchema.infer

export const ApplianceManufacturerNameSchema = type('string')

export type ApplianceManufacturerName = typeof ApplianceManufacturerNameSchema.infer

export const SmartHomeApplianceSchema = type({
  'FriendlyName?': type(ApplianceFriendlyNameSchema).and(
    type('unknown').describe('The friendly name of the smart home appliance.'),
  ),
  'Description?': type(ApplianceDescriptionSchema).and(
    type('unknown').describe('The description of the smart home appliance.'),
  ),
  'ManufacturerName?': type(ApplianceManufacturerNameSchema).and(
    type('unknown').describe('The name of the manufacturer of the smart home appliance.'),
  ),
}).describe(
  'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
)

export type SmartHomeAppliance = typeof SmartHomeApplianceSchema.infer

export const SmartHomeApplianceListSchema = type(SmartHomeApplianceSchema).array()

export type SmartHomeApplianceList = typeof SmartHomeApplianceListSchema.infer

export const ListSmartHomeAppliancesResponseSchema = type({
  'SmartHomeAppliances?': type(SmartHomeApplianceListSchema).and(
    type('unknown').describe('The smart home appliances.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
})

export type ListSmartHomeAppliancesResponse = typeof ListSmartHomeAppliancesResponseSchema.infer

export const ListSmartHomeAppliancesRequestSchema = type({
  RoomArn: type(ArnSchema).and(
    type('unknown').describe('The room that the appliances are associated with.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of appliances to be returned, per paginated calls.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The tokens used for pagination.'),
  ),
})

export type ListSmartHomeAppliancesRequest = typeof ListSmartHomeAppliancesRequestSchema.infer

export const ListTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags requested for the specified resource.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListTagsRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the specified resource for which to list tags.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const PutConferencePreferenceResponseSchema = type({})

export type PutConferencePreferenceResponse = typeof PutConferencePreferenceResponseSchema.infer

export const PutConferencePreferenceRequestSchema = type({
  ConferencePreference: type(ConferencePreferenceSchema).and(
    type('unknown').describe('The conference preference of a specific conference provider.'),
  ),
})

export type PutConferencePreferenceRequest = typeof PutConferencePreferenceRequestSchema.infer

export const PutInvitationConfigurationResponseSchema = type({})

export type PutInvitationConfigurationResponse =
  typeof PutInvitationConfigurationResponseSchema.infer

export const PutInvitationConfigurationRequestSchema = type({
  OrganizationName: type(OrganizationNameSchema).and(
    type('unknown').describe(
      'The name of the organization sending the enrollment invite to a user.',
    ),
  ),
  'ContactEmail?': type(EmailSchema).and(
    type('unknown').describe(
      'The email ID of the organization or individual contact that the enrolled user can use. ',
    ),
  ),
  'PrivateSkillIds?': type(ShortSkillIdListSchema).and(
    type('unknown').describe(
      'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
    ),
  ),
})

export type PutInvitationConfigurationRequest = typeof PutInvitationConfigurationRequestSchema.infer

export const PutRoomSkillParameterResponseSchema = type({})

export type PutRoomSkillParameterResponse = typeof PutRoomSkillParameterResponseSchema.infer

export const PutRoomSkillParameterRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room associated with the room skill parameter. Required.',
    ),
  ),
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe(
      'The ARN of the skill associated with the room skill parameter. Required.',
    ),
  ),
  RoomSkillParameter: type(RoomSkillParameterSchema).and(
    type('unknown').describe('The updated room skill parameter. Required.'),
  ),
})

export type PutRoomSkillParameterRequest = typeof PutRoomSkillParameterRequestSchema.infer

export const PutSkillAuthorizationResponseSchema = type({})

export type PutSkillAuthorizationResponse = typeof PutSkillAuthorizationResponseSchema.infer

export const ValueSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Value = typeof ValueSchema.infer

export const AuthorizationResultSchema = type({ '[string]': ValueSchema })

export type AuthorizationResult = typeof AuthorizationResultSchema.infer

export const PutSkillAuthorizationRequestSchema = type({
  AuthorizationResult: type(AuthorizationResultSchema).and(
    type('unknown').describe(
      'The authorization result specific to OAUTH code grant output. "Code” must be populated in the AuthorizationResult map to establish the authorization.',
    ),
  ),
  SkillId: type(SkillIdSchema).and(type('unknown').describe('The unique identifier of a skill.')),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The room that the skill is authorized for.'),
  ),
})

export type PutSkillAuthorizationRequest = typeof PutSkillAuthorizationRequestSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const RegisterAVSDeviceResponseSchema = type({
  'DeviceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the device.')),
})

export type RegisterAVSDeviceResponse = typeof RegisterAVSDeviceResponseSchema.infer

export const ClientIdSchema = type('string').and(/^\S\+\{1,256\}$/)

export type ClientId = typeof ClientIdSchema.infer

export const UserCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserCode = typeof UserCodeSchema.infer

export const ProductIdSchema = type('string').and(/^[a-zA-Z0-9_]{1,256}$/)

export type ProductId = typeof ProductIdSchema.infer

export const DeviceSerialNumberForAVSSchema = type('string').and(/^[a-zA-Z0-9]{1,50}$/)

export type DeviceSerialNumberForAVS = typeof DeviceSerialNumberForAVSSchema.infer

export const AmazonIdSchema = type('string').and(/[a-zA-Z0-9]{1,18}/)

export type AmazonId = typeof AmazonIdSchema.infer

export const RegisterAVSDeviceRequestSchema = type({
  ClientId: type(ClientIdSchema).and(
    type('unknown').describe(
      'The client ID of the OEM used for code-based linking authorization on an AVS device.',
    ),
  ),
  UserCode: type(UserCodeSchema).and(
    type('unknown').describe(
      'The code that is obtained after your AVS device has made a POST request to LWA as a part of the Device Authorization Request component of the OAuth code-based linking specification.',
    ),
  ),
  ProductId: type(ProductIdSchema).and(
    type('unknown').describe(
      'The product ID used to identify your AVS device during authorization.',
    ),
  ),
  'DeviceSerialNumber?': type(DeviceSerialNumberForAVSSchema).and(
    type('unknown').describe(
      'The key generated by the OEM that uniquely identifies a specified instance of your AVS device.',
    ),
  ),
  AmazonId: type(AmazonIdSchema).and(
    type('unknown').describe(
      "The device type ID for your AVS device generated by Amazon when the OEM creates a new product on Amazon's Developer Console.",
    ),
  ),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the room with which to associate your AVS device.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags.',
    ),
  ),
})

export type RegisterAVSDeviceRequest = typeof RegisterAVSDeviceRequestSchema.infer

export const InvalidDeviceExceptionSchema = type('unknown')

export type InvalidDeviceException = typeof InvalidDeviceExceptionSchema.infer

export const RejectSkillResponseSchema = type({})

export type RejectSkillResponse = typeof RejectSkillResponseSchema.infer

export const RejectSkillRequestSchema = type({
  SkillId: type(SkillIdSchema).and(type('unknown').describe('The unique identifier of the skill.')),
})

export type RejectSkillRequest = typeof RejectSkillRequestSchema.infer

export const RoomSkillParametersSchema = type(RoomSkillParameterSchema).array()

export type RoomSkillParameters = typeof RoomSkillParametersSchema.infer

export const ResolveRoomResponseSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room from which the skill request was invoked.'),
  ),
  'RoomName?': type(RoomNameSchema).and(
    type('unknown').describe('The name of the room from which the skill request was invoked.'),
  ),
  'RoomSkillParameters?': type(RoomSkillParametersSchema).and(
    type('unknown').describe('Response to get the room profile request. Required.'),
  ),
})

export type ResolveRoomResponse = typeof ResolveRoomResponseSchema.infer

export const UserIdSchema = type('string').and(/amzn1\.[A-Za-z0-9+-\/=.]{1,300}/)

export type UserId = typeof UserIdSchema.infer

export const ResolveRoomRequestSchema = type({
  UserId: type(UserIdSchema).and(type('unknown').describe('The ARN of the user. Required.')),
  SkillId: type(SkillIdSchema).and(
    type('unknown').describe('The ARN of the skill that was requested. Required.'),
  ),
})

export type ResolveRoomRequest = typeof ResolveRoomRequestSchema.infer

export const RevokeInvitationResponseSchema = type({})

export type RevokeInvitationResponse = typeof RevokeInvitationResponseSchema.infer

export const RevokeInvitationRequestSchema = type({
  'UserArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the user for whom to revoke an enrollment invitation. Required.',
    ),
  ),
  'EnrollmentId?': type(EnrollmentIdSchema).and(
    type('unknown').describe('The ARN of the enrollment invitation to revoke. Required.'),
  ),
})

export type RevokeInvitationRequest = typeof RevokeInvitationRequestSchema.infer

export const AddressBookDataSchema = type({
  'AddressBookArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the address book.')),
  'Name?': type(AddressBookNameSchema).and(
    type('unknown').describe('The name of the address book.'),
  ),
  'Description?': type(AddressBookDescriptionSchema).and(
    type('unknown').describe('The description of the address book.'),
  ),
}).describe('Information related to an address book.')

export type AddressBookData = typeof AddressBookDataSchema.infer

export const AddressBookDataListSchema = type(AddressBookDataSchema).array()

export type AddressBookDataList = typeof AddressBookDataListSchema.infer

export const TotalCountSchema = type('number.integer')

export type TotalCount = typeof TotalCountSchema.infer

export const SearchAddressBooksResponseSchema = type({
  'AddressBooks?': type(AddressBookDataListSchema).and(
    type('unknown').describe(
      'The address books that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of address books returned.'),
  ),
})

export type SearchAddressBooksResponse = typeof SearchAddressBooksResponseSchema.infer

export const FilterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type FilterKey = typeof FilterKeySchema.infer

export const FilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValueListSchema = type(type(FilterValueSchema).array()).and(
  type('unknown[] <= 50'),
)

export type FilterValueList = typeof FilterValueListSchema.infer

export const FilterSchema = type({
  Key: type(FilterKeySchema).and(type('unknown').describe('The key of a filter.')),
  Values: type(FilterValueListSchema).and(type('unknown').describe('The values of a filter.')),
}).describe(
  'A filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria.',
)

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('unknown[] <= 25'))

export type FilterList = typeof FilterListSchema.infer

export const SortKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type SortKey = typeof SortKeySchema.infer

export const SortValueSchema = type("'ASC' | 'DESC'")

export type SortValue = typeof SortValueSchema.infer

export const SortSchema = type({
  Key: type(SortKeySchema).and(type('unknown').describe('The sort key of a sort object.')),
  Value: type(SortValueSchema).and(type('unknown').describe('The sort value of a sort object.')),
}).describe('An object representing a sort criteria. ')

export type Sort = typeof SortSchema.infer

export const SortListSchema = type(type(SortSchema).array()).and(type('unknown[] <= 25'))

export type SortList = typeof SortListSchema.infer

export const SearchAddressBooksRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
})

export type SearchAddressBooksRequest = typeof SearchAddressBooksRequestSchema.infer

export const ContactDataSchema = type({
  'ContactArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the contact.')),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The name of the contact to display on the console.'),
  ),
  'FirstName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'The first name of the contact, used to call the contact on the device.',
    ),
  ),
  'LastName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'The last name of the contact, used to call the contact on the device.',
    ),
  ),
  'PhoneNumber?': type(RawPhoneNumberSchema).and(
    type('unknown').describe(
      'The phone number of the contact. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The list of phone numbers for the contact.'),
  ),
  'SipAddresses?': type(SipAddressListSchema).and(
    type('unknown').describe('The list of SIP addresses for the contact.'),
  ),
}).describe('Information related to a contact.')

export type ContactData = typeof ContactDataSchema.infer

export const ContactDataListSchema = type(ContactDataSchema).array()

export type ContactDataList = typeof ContactDataListSchema.infer

export const SearchContactsResponseSchema = type({
  'Contacts?': type(ContactDataListSchema).and(
    type('unknown').describe(
      'The contacts that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of contacts returned.'),
  ),
})

export type SearchContactsResponse = typeof SearchContactsResponseSchema.infer

export const SearchContactsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
})

export type SearchContactsRequest = typeof SearchContactsRequestSchema.infer

export const DeviceRoomNameSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DeviceRoomName = typeof DeviceRoomNameSchema.infer

export const DeviceDataCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeviceDataCreatedTime = typeof DeviceDataCreatedTimeSchema.infer

export const DeviceDataSchema = type({
  'DeviceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a device.')),
  'DeviceSerialNumber?': type(DeviceSerialNumberSchema).and(
    type('unknown').describe('The serial number of a device.'),
  ),
  'DeviceType?': type(DeviceTypeSchema).and(type('unknown').describe('The type of a device.')),
  'DeviceName?': type(DeviceNameSchema).and(type('unknown').describe('The name of a device.')),
  'SoftwareVersion?': type(SoftwareVersionSchema).and(
    type('unknown').describe('The software version of a device.'),
  ),
  'MacAddress?': type(MacAddressSchema).and(
    type('unknown').describe('The MAC address of a device.'),
  ),
  'DeviceStatus?': type(DeviceStatusSchema).and(
    type('unknown').describe('The status of a device.'),
  ),
  'NetworkProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
  'NetworkProfileName?': type(NetworkProfileNameSchema).and(
    type('unknown').describe('The name of the network profile associated with a device.'),
  ),
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe('The room ARN associated with a device.'),
  ),
  'RoomName?': type(DeviceRoomNameSchema).and(
    type('unknown').describe('The name of the room associated with a device.'),
  ),
  'DeviceStatusInfo?': type(DeviceStatusInfoSchema).and(
    type('unknown').describe("Detailed information about a device's status."),
  ),
  'CreatedTime?': type(DeviceDataCreatedTimeSchema).and(
    type('unknown').describe('The time (in epoch) when the device data was created.'),
  ),
}).describe('Device attributes.')

export type DeviceData = typeof DeviceDataSchema.infer

export const DeviceDataListSchema = type(DeviceDataSchema).array()

export type DeviceDataList = typeof DeviceDataListSchema.infer

export const SearchDevicesResponseSchema = type({
  'Devices?': type(DeviceDataListSchema).and(
    type('unknown').describe(
      'The devices that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of devices returned.'),
  ),
})

export type SearchDevicesResponse = typeof SearchDevicesResponseSchema.infer

export const SearchDevicesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
    ),
  ),
})

export type SearchDevicesRequest = typeof SearchDevicesRequestSchema.infer

export const NetworkProfileDataSchema = type({
  'NetworkProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
  'NetworkProfileName?': type(NetworkProfileNameSchema).and(
    type('unknown').describe('The name of the network profile associated with a device.'),
  ),
  'Description?': type(NetworkProfileDescriptionSchema).and(
    type('unknown').describe("Detailed information about a device's network profile."),
  ),
  'Ssid?': type(NetworkSsidSchema).and(type('unknown').describe('The SSID of the Wi-Fi network.')),
  'SecurityType?': type(NetworkSecurityTypeSchema).and(
    type('unknown').describe(
      'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
    ),
  ),
  'EapMethod?': type(NetworkEapMethodSchema).and(
    type('unknown').describe(
      'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
    ),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices.',
    ),
  ),
}).describe('The data associated with a network profile.')

export type NetworkProfileData = typeof NetworkProfileDataSchema.infer

export const NetworkProfileDataListSchema = type(NetworkProfileDataSchema).array()

export type NetworkProfileDataList = typeof NetworkProfileDataListSchema.infer

export const SearchNetworkProfilesResponseSchema = type({
  'NetworkProfiles?': type(NetworkProfileDataListSchema).and(
    type('unknown').describe(
      'The network profiles that meet the specified set of filter criteria, in sort order. It is a list of NetworkProfileData objects. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults.',
    ),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of network profiles returned.'),
  ),
})

export type SearchNetworkProfilesResponse = typeof SearchNetworkProfilesResponseSchema.infer

export const SearchNetworkProfilesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
    ),
  ),
})

export type SearchNetworkProfilesRequest = typeof SearchNetworkProfilesRequestSchema.infer

export const ProfileDataSchema = type({
  'ProfileArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a room profile.')),
  'ProfileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The name of a room profile.'),
  ),
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe('Retrieves if the profile data is default or not.'),
  ),
  'Address?': type(AddressSchema).and(type('unknown').describe('The address of a room profile.')),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe('The time zone of a room profile.'),
  ),
  'DistanceUnit?': type(DistanceUnitSchema).and(
    type('unknown').describe('The distance unit of a room profile.'),
  ),
  'TemperatureUnit?': type(TemperatureUnitSchema).and(
    type('unknown').describe('The temperature unit of a room profile.'),
  ),
  'WakeWord?': type(WakeWordSchema).and(
    type('unknown').describe('The wake word of a room profile.'),
  ),
  'Locale?': type(DeviceLocaleSchema).and(
    type('unknown').describe(
      'The locale of a room profile. (This is currently available only to a limited preview audience.)',
    ),
  ),
}).describe('The data of a room profile.')

export type ProfileData = typeof ProfileDataSchema.infer

export const ProfileDataListSchema = type(ProfileDataSchema).array()

export type ProfileDataList = typeof ProfileDataListSchema.infer

export const SearchProfilesResponseSchema = type({
  'Profiles?': type(ProfileDataListSchema).and(
    type('unknown').describe(
      'The profiles that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of room profiles returned.'),
  ),
})

export type SearchProfilesResponse = typeof SearchProfilesResponseSchema.infer

export const SearchProfilesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
    ),
  ),
})

export type SearchProfilesRequest = typeof SearchProfilesRequestSchema.infer

export const RoomDataSchema = type({
  'RoomArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a room.')),
  'RoomName?': type(RoomNameSchema).and(type('unknown').describe('The name of a room.')),
  'Description?': type(RoomDescriptionSchema).and(
    type('unknown').describe('The description of a room.'),
  ),
  'ProviderCalendarId?': type(ProviderCalendarIdSchema).and(
    type('unknown').describe('The provider calendar ARN of a room.'),
  ),
  'ProfileArn?': type(ArnSchema).and(type('unknown').describe('The profile ARN of a room.')),
  'ProfileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The profile name of a room.'),
  ),
}).describe('The data of a room.')

export type RoomData = typeof RoomDataSchema.infer

export const RoomDataListSchema = type(RoomDataSchema).array()

export type RoomDataList = typeof RoomDataListSchema.infer

export const SearchRoomsResponseSchema = type({
  'Rooms?': type(RoomDataListSchema).and(
    type('unknown').describe(
      'The rooms that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of rooms returned.'),
  ),
})

export type SearchRoomsResponse = typeof SearchRoomsResponseSchema.infer

export const SearchRoomsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
    ),
  ),
})

export type SearchRoomsRequest = typeof SearchRoomsRequestSchema.infer

export const SkillGroupDataSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The skill group ARN of a skill group.'),
  ),
  'SkillGroupName?': type(SkillGroupNameSchema).and(
    type('unknown').describe('The skill group name of a skill group.'),
  ),
  'Description?': type(SkillGroupDescriptionSchema).and(
    type('unknown').describe('The description of a skill group.'),
  ),
}).describe('The attributes of a skill group.')

export type SkillGroupData = typeof SkillGroupDataSchema.infer

export const SkillGroupDataListSchema = type(SkillGroupDataSchema).array()

export type SkillGroupDataList = typeof SkillGroupDataListSchema.infer

export const SearchSkillGroupsResponseSchema = type({
  'SkillGroups?': type(SkillGroupDataListSchema).and(
    type('unknown').describe('The skill groups that meet the filter criteria, in sort order.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of skill groups returned.'),
  ),
})

export type SearchSkillGroupsResponse = typeof SearchSkillGroupsResponseSchema.infer

export const SearchSkillGroupsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
    ),
  ),
})

export type SearchSkillGroupsRequest = typeof SearchSkillGroupsRequestSchema.infer

export const EnrollmentStatusSchema = type(
  "'INITIALIZED' | 'PENDING' | 'REGISTERED' | 'DISASSOCIATING' | 'DEREGISTERING'",
)

export type EnrollmentStatus = typeof EnrollmentStatusSchema.infer

export const UserDataSchema = type({
  'UserArn?': type(ArnSchema).and(type('unknown').describe('The ARN of a user.')),
  'FirstName?': type(UserFirstNameSchema).and(
    type('unknown').describe('The first name of a user.'),
  ),
  'LastName?': type(UserLastNameSchema).and(type('unknown').describe('The last name of a user.')),
  'Email?': type(EmailSchema).and(type('unknown').describe('The email of a user.')),
  'EnrollmentStatus?': type(EnrollmentStatusSchema).and(
    type('unknown').describe('The enrollment status of a user.'),
  ),
  'EnrollmentId?': type(EnrollmentIdSchema).and(
    type('unknown').describe('The enrollment ARN of a user.'),
  ),
}).describe('Information related to a user.')

export type UserData = typeof UserDataSchema.infer

export const UserDataListSchema = type(UserDataSchema).array()

export type UserDataList = typeof UserDataListSchema.infer

export const SearchUsersResponseSchema = type({
  'Users?': type(UserDataListSchema).and(
    type('unknown').describe(
      'The users that meet the specified set of filter criteria, in sort order.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token returned to indicate that there is more data available.'),
  ),
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe('The total number of users returned.'),
  ),
})

export type SearchUsersResponse = typeof SearchUsersResponseSchema.infer

export const SearchUsersRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. Required.',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
    ),
  ),
  'SortCriteria?': type(SortListSchema).and(
    type('unknown').describe(
      'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
    ),
  ),
})

export type SearchUsersRequest = typeof SearchUsersRequestSchema.infer

export const SendAnnouncementResponseSchema = type({
  'AnnouncementArn?': type(ArnSchema).and(
    type('unknown').describe('The identifier of the announcement.'),
  ),
})

export type SendAnnouncementResponse = typeof SendAnnouncementResponseSchema.infer

export const LocaleSchema = type("'en-US'")

export type Locale = typeof LocaleSchema.infer

export const TextValueSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type TextValue = typeof TextValueSchema.infer

export const TextSchema = type({
  Locale: type(LocaleSchema).and(
    type('unknown').describe('The locale of the text message. Currently, en-US is supported.'),
  ),
  Value: type(TextValueSchema).and(type('unknown').describe('The value of the text message.')),
}).describe('The text message.')

export type Text = typeof TextSchema.infer

export const TextListSchema = type(type(TextSchema).array()).and(type('unknown[] <= 1'))

export type TextList = typeof TextListSchema.infer

export const SsmlValueSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SsmlValue = typeof SsmlValueSchema.infer

export const SsmlSchema = type({
  Locale: type(LocaleSchema).and(
    type('unknown').describe('The locale of the SSML message. Currently, en-US is supported.'),
  ),
  Value: type(SsmlValueSchema).and(
    type('unknown').describe(
      'The value of the SSML message in the correct SSML format. The audio tag is not supported.',
    ),
  ),
}).describe(
  'The SSML message. For more information, see <a href="https://developer.amazon.com/docs/custom-skills/speech-synthesis-markup-language-ssml-reference.html">SSML Reference</a>.',
)

export type Ssml = typeof SsmlSchema.infer

export const SsmlListSchema = type(type(SsmlSchema).array()).and(type('unknown[] <= 1'))

export type SsmlList = typeof SsmlListSchema.infer

export const AudioLocationSchema = type('string')
  .and(
    /https:\/\/([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\.([A-Za-z0-9-])+|s3|s3.dualstack\.([A-Za-z0-9-])+)+.amazonaws.com\/.*/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1200 || ctx.mustBe('at most 1200 characters'))

export type AudioLocation = typeof AudioLocationSchema.infer

export const AudioSchema = type({
  Locale: type(LocaleSchema).and(
    type('unknown').describe('The locale of the audio message. Currently, en-US is supported.'),
  ),
  Location: type(AudioLocationSchema).and(
    type('unknown').describe(
      'The location of the audio file. Currently, S3 URLs are supported. Only S3 locations comprised of safe characters are valid. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html#Safe%20Characters">Safe Characters</a>.',
    ),
  ),
}).describe(
  '<p>The audio message. There is a 1 MB limit on the audio file input and the only supported format is MP3. To convert your MP3 audio files to an Alexa-friendly, </p> <p>required codec version (MPEG version 2) and bit rate (48 kbps), you might use converter software. One option for this is a command-line tool, FFmpeg. For more information, see <a href="https://www.ffmpeg.org/">FFmpeg</a>. The following command converts the provided &lt;input-file&gt; to an MP3 file that is played in the announcement:</p> <p> <code>ffmpeg -i &lt;input-file&gt; -ac 2 -codec:a libmp3lame -b:a 48k -ar 16000 &lt;output-file.mp3&gt;</code> </p>',
)

export type Audio = typeof AudioSchema.infer

export const AudioListSchema = type(type(AudioSchema).array()).and(type('unknown[] <= 1'))

export type AudioList = typeof AudioListSchema.infer

export const ContentSchema = type({
  'TextList?': type(TextListSchema).and(type('unknown').describe('The list of text messages.')),
  'SsmlList?': type(SsmlListSchema).and(type('unknown').describe('The list of SSML messages.')),
  'AudioList?': type(AudioListSchema).and(type('unknown').describe('The list of audio messages.')),
}).describe('The content definition. This can contain only one text, SSML, or audio list object.')

export type Content = typeof ContentSchema.infer

export const TimeToLiveInSecondsSchema = type('number.integer >= 1 & number.integer <= 3600')

export type TimeToLiveInSeconds = typeof TimeToLiveInSecondsSchema.infer

export const SendAnnouncementRequestSchema = type({
  RoomFilters: type(FilterListSchema).and(
    type('unknown').describe(
      'The filters to use to send an announcement to a specified list of rooms. The supported filter keys are RoomName, ProfileName, RoomArn, and ProfileArn. To send to all rooms, specify an empty RoomFilters list.',
    ),
  ),
  Content: type(ContentSchema).and(
    type('unknown').describe(
      'The announcement content. This can contain only one of the three possible announcement types (text, SSML or audio).',
    ),
  ),
  'TimeToLiveInSeconds?': type(TimeToLiveInSecondsSchema).and(
    type('unknown').describe(
      "The time to live for an announcement. Default is 300. If delivery doesn't occur within this time, the announcement is not delivered.",
    ),
  ),
  ClientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The unique, user-specified identifier for the request that ensures idempotency.',
    ),
  ),
})

export type SendAnnouncementRequest = typeof SendAnnouncementRequestSchema.infer

export const SendInvitationResponseSchema = type({})

export type SendInvitationResponse = typeof SendInvitationResponseSchema.infer

export const SendInvitationRequestSchema = type({
  'UserArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the user to whom to send an invitation. Required.'),
  ),
})

export type SendInvitationRequest = typeof SendInvitationRequestSchema.infer

export const InvalidUserStatusExceptionSchema = type('unknown')

export type InvalidUserStatusException = typeof InvalidUserStatusExceptionSchema.infer

export const StartDeviceSyncResponseSchema = type({})

export type StartDeviceSyncResponse = typeof StartDeviceSyncResponseSchema.infer

export const FeaturesSchema = type(FeatureSchema).array()

export type Features = typeof FeaturesSchema.infer

export const StartDeviceSyncRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the room with which the device to sync is associated. Required.',
    ),
  ),
  'DeviceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the device to sync. Required.'),
  ),
  Features: type(FeaturesSchema).and(
    type('unknown').describe('Request structure to start the device sync. Required.'),
  ),
})

export type StartDeviceSyncRequest = typeof StartDeviceSyncRequestSchema.infer

export const StartSmartHomeApplianceDiscoveryResponseSchema = type({})

export type StartSmartHomeApplianceDiscoveryResponse =
  typeof StartSmartHomeApplianceDiscoveryResponseSchema.infer

export const StartSmartHomeApplianceDiscoveryRequestSchema = type({
  RoomArn: type(ArnSchema).and(
    type('unknown').describe('The room where smart home appliance discovery was initiated.'),
  ),
})

export type StartSmartHomeApplianceDiscoveryRequest =
  typeof StartSmartHomeApplianceDiscoveryRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the resource to which to add metadata tags. Required. '),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to be added to the specified resource. Do not provide system tags. Required. ',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the resource from which to remove metadata tags. Required. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'The tags to be removed from the specified resource. Do not provide system tags. Required. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAddressBookResponseSchema = type({})

export type UpdateAddressBookResponse = typeof UpdateAddressBookResponseSchema.infer

export const UpdateAddressBookRequestSchema = type({
  AddressBookArn: type(ArnSchema).and(type('unknown').describe('The ARN of the room to update.')),
  'Name?': type(AddressBookNameSchema).and(
    type('unknown').describe('The updated name of the room.'),
  ),
  'Description?': type(AddressBookDescriptionSchema).and(
    type('unknown').describe('The updated description of the room.'),
  ),
})

export type UpdateAddressBookRequest = typeof UpdateAddressBookRequestSchema.infer

export const NameInUseExceptionSchema = type('unknown')

export type NameInUseException = typeof NameInUseExceptionSchema.infer

export const UpdateBusinessReportScheduleResponseSchema = type({})

export type UpdateBusinessReportScheduleResponse =
  typeof UpdateBusinessReportScheduleResponseSchema.infer

export const UpdateBusinessReportScheduleRequestSchema = type({
  ScheduleArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the business report schedule.'),
  ),
  'S3BucketName?': type(CustomerS3BucketNameSchema).and(
    type('unknown').describe('The S3 location of the output reports.'),
  ),
  'S3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The S3 key where the report is delivered.'),
  ),
  'Format?': type(BusinessReportFormatSchema).and(
    type('unknown').describe(
      'The format of the generated report (individual CSV files or zipped files of individual files).',
    ),
  ),
  'ScheduleName?': type(BusinessReportScheduleNameSchema).and(
    type('unknown').describe('The name identifier of the schedule.'),
  ),
  'Recurrence?': type(BusinessReportRecurrenceSchema).and(
    type('unknown').describe('The recurrence of the reports.'),
  ),
})

export type UpdateBusinessReportScheduleRequest =
  typeof UpdateBusinessReportScheduleRequestSchema.infer

export const UpdateConferenceProviderResponseSchema = type({})

export type UpdateConferenceProviderResponse = typeof UpdateConferenceProviderResponseSchema.infer

export const UpdateConferenceProviderRequestSchema = type({
  ConferenceProviderArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the conference provider.'),
  ),
  ConferenceProviderType: type(ConferenceProviderTypeSchema).and(
    type('unknown').describe('The type of the conference provider.'),
  ),
  'IPDialIn?': type(IPDialInSchema).and(
    type('unknown').describe('The IP endpoint and protocol for calling.'),
  ),
  'PSTNDialIn?': type(PSTNDialInSchema).and(
    type('unknown').describe('The information for PSTN conferencing.'),
  ),
  MeetingSetting: type(MeetingSettingSchema).and(
    type('unknown').describe('The meeting settings for the conference provider.'),
  ),
})

export type UpdateConferenceProviderRequest = typeof UpdateConferenceProviderRequestSchema.infer

export const UpdateContactResponseSchema = type({})

export type UpdateContactResponse = typeof UpdateContactResponseSchema.infer

export const UpdateContactRequestSchema = type({
  ContactArn: type(ArnSchema).and(type('unknown').describe('The ARN of the contact to update.')),
  'DisplayName?': type(ContactNameSchema).and(
    type('unknown').describe('The updated display name of the contact.'),
  ),
  'FirstName?': type(ContactNameSchema).and(
    type('unknown').describe('The updated first name of the contact.'),
  ),
  'LastName?': type(ContactNameSchema).and(
    type('unknown').describe('The updated last name of the contact.'),
  ),
  'PhoneNumber?': type(RawPhoneNumberSchema).and(
    type('unknown').describe(
      'The updated phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
    ),
  ),
  'PhoneNumbers?': type(PhoneNumberListSchema).and(
    type('unknown').describe('The list of phone numbers for the contact.'),
  ),
  'SipAddresses?': type(SipAddressListSchema).and(
    type('unknown').describe('The list of SIP addresses for the contact.'),
  ),
})

export type UpdateContactRequest = typeof UpdateContactRequestSchema.infer

export const UpdateDeviceResponseSchema = type({})

export type UpdateDeviceResponse = typeof UpdateDeviceResponseSchema.infer

export const UpdateDeviceRequestSchema = type({
  'DeviceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the device to update. Required.'),
  ),
  'DeviceName?': type(DeviceNameSchema).and(
    type('unknown').describe('The updated device name. Required.'),
  ),
})

export type UpdateDeviceRequest = typeof UpdateDeviceRequestSchema.infer

export const UpdateGatewayResponseSchema = type({})

export type UpdateGatewayResponse = typeof UpdateGatewayResponseSchema.infer

export const UpdateGatewayRequestSchema = type({
  GatewayArn: type(ArnSchema).and(type('unknown').describe('The ARN of the gateway to update.')),
  'Name?': type(GatewayNameSchema).and(
    type('unknown').describe('The updated name of the gateway.'),
  ),
  'Description?': type(GatewayDescriptionSchema).and(
    type('unknown').describe('The updated description of the gateway.'),
  ),
  'SoftwareVersion?': type(GatewayVersionSchema).and(
    type('unknown').describe(
      'The updated software version of the gateway. The gateway automatically updates its software version during normal operation.',
    ),
  ),
})

export type UpdateGatewayRequest = typeof UpdateGatewayRequestSchema.infer

export const UpdateGatewayGroupResponseSchema = type({})

export type UpdateGatewayGroupResponse = typeof UpdateGatewayGroupResponseSchema.infer

export const UpdateGatewayGroupRequestSchema = type({
  GatewayGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the gateway group to update.'),
  ),
  'Name?': type(GatewayGroupNameSchema).and(
    type('unknown').describe('The updated name of the gateway group.'),
  ),
  'Description?': type(GatewayGroupDescriptionSchema).and(
    type('unknown').describe('The updated description of the gateway group.'),
  ),
})

export type UpdateGatewayGroupRequest = typeof UpdateGatewayGroupRequestSchema.infer

export const UpdateNetworkProfileResponseSchema = type({})

export type UpdateNetworkProfileResponse = typeof UpdateNetworkProfileResponseSchema.infer

export const UpdateNetworkProfileRequestSchema = type({
  NetworkProfileArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the network profile associated with a device.'),
  ),
  'NetworkProfileName?': type(NetworkProfileNameSchema).and(
    type('unknown').describe('The name of the network profile associated with a device.'),
  ),
  'Description?': type(NetworkProfileDescriptionSchema).and(
    type('unknown').describe("Detailed information about a device's network profile."),
  ),
  'CurrentPassword?': type(CurrentWiFiPasswordSchema).and(
    type('unknown').describe('The current password of the Wi-Fi network.'),
  ),
  'NextPassword?': type(NextWiFiPasswordSchema).and(
    type('unknown').describe(
      'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
    ),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
    ),
  ),
  'TrustAnchors?': type(TrustAnchorListSchema).and(
    type('unknown').describe(
      'The root certificate(s) of your authentication server that will be installed on your devices and used to trust your authentication server during EAP negotiation. ',
    ),
  ),
})

export type UpdateNetworkProfileRequest = typeof UpdateNetworkProfileRequestSchema.infer

export const UpdateProfileResponseSchema = type({})

export type UpdateProfileResponse = typeof UpdateProfileResponseSchema.infer

export const UpdateEndOfMeetingReminderSchema = type({
  'ReminderAtMinutes?': type(EndOfMeetingReminderMinutesListSchema).and(
    type('unknown').describe(
      'Updates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
    ),
  ),
  'ReminderType?': type(EndOfMeetingReminderTypeSchema).and(
    type('unknown').describe(
      'The type of sound that users hear during the end of meeting reminder. ',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether an end of meeting reminder is enabled or not.'),
  ),
}).describe(
  'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
)

export type UpdateEndOfMeetingReminder = typeof UpdateEndOfMeetingReminderSchema.infer

export const UpdateInstantBookingSchema = type({
  'DurationInMinutes?': type(MinutesSchema).and(
    type('unknown').describe(
      'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether instant booking is enabled or not.'),
  ),
}).describe(
  'Updates settings for the instant booking feature that are applied to a room profile. If instant booking is enabled, Alexa automatically reserves a room if it is free when a user joins a meeting with Alexa.',
)

export type UpdateInstantBooking = typeof UpdateInstantBookingSchema.infer

export const UpdateRequireCheckInSchema = type({
  'ReleaseAfterMinutes?': type(MinutesSchema).and(
    type('unknown').describe(
      "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether require check in is enabled or not.'),
  ),
}).describe(
  'Updates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
)

export type UpdateRequireCheckIn = typeof UpdateRequireCheckInSchema.infer

export const UpdateMeetingRoomConfigurationSchema = type({
  'RoomUtilizationMetricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether room utilization metrics are enabled or not.'),
  ),
  'EndOfMeetingReminder?': type(UpdateEndOfMeetingReminderSchema).and(
    type('unknown').describe(
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
    ),
  ),
  'InstantBooking?': type(UpdateInstantBookingSchema).and(
    type('unknown').describe(
      'Settings to automatically book an available room available for a configured duration when joining a meeting with Alexa.',
    ),
  ),
  'RequireCheckIn?': type(UpdateRequireCheckInSchema).and(
    type('unknown').describe(
      "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
    ),
  ),
}).describe('Updates meeting room settings of a room profile.')

export type UpdateMeetingRoomConfiguration = typeof UpdateMeetingRoomConfigurationSchema.infer

export const UpdateProfileRequestSchema = type({
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the room profile to update. Required.'),
  ),
  'ProfileName?': type(ProfileNameSchema).and(
    type('unknown').describe('The updated name for the room profile.'),
  ),
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'Sets the profile as default if selected. If this is missing, no update is done to the default status.',
    ),
  ),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe('The updated timezone for the room profile.'),
  ),
  'Address?': type(AddressSchema).and(
    type('unknown').describe('The updated address for the room profile.'),
  ),
  'DistanceUnit?': type(DistanceUnitSchema).and(
    type('unknown').describe('The updated distance unit for the room profile.'),
  ),
  'TemperatureUnit?': type(TemperatureUnitSchema).and(
    type('unknown').describe('The updated temperature unit for the room profile.'),
  ),
  'WakeWord?': type(WakeWordSchema).and(
    type('unknown').describe('The updated wake word for the room profile.'),
  ),
  'Locale?': type(DeviceLocaleSchema).and(
    type('unknown').describe(
      'The updated locale for the room profile. (This is currently only available to a limited preview audience.)',
    ),
  ),
  'SetupModeDisabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the setup mode of the profile is enabled.'),
  ),
  'MaxVolumeLimit?': type(MaxVolumeLimitSchema).and(
    type('unknown').describe('The updated maximum volume limit for the room profile.'),
  ),
  'PSTNEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether the PSTN setting of the room profile is enabled.'),
  ),
  'DataRetentionOptIn?': type(BooleanSchema).and(
    type('unknown').describe('Whether data retention of the profile is enabled.'),
  ),
  'MeetingRoomConfiguration?': type(UpdateMeetingRoomConfigurationSchema).and(
    type('unknown').describe('The updated meeting room settings of a room profile.'),
  ),
})

export type UpdateProfileRequest = typeof UpdateProfileRequestSchema.infer

export const UpdateRoomResponseSchema = type({})

export type UpdateRoomResponse = typeof UpdateRoomResponseSchema.infer

export const UpdateRoomRequestSchema = type({
  'RoomArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the room to update. ')),
  'RoomName?': type(RoomNameSchema).and(type('unknown').describe('The updated name for the room.')),
  'Description?': type(RoomDescriptionSchema).and(
    type('unknown').describe('The updated description for the room.'),
  ),
  'ProviderCalendarId?': type(ProviderCalendarIdSchema).and(
    type('unknown').describe('The updated provider calendar ARN for the room.'),
  ),
  'ProfileArn?': type(ArnSchema).and(
    type('unknown').describe('The updated profile ARN for the room.'),
  ),
})

export type UpdateRoomRequest = typeof UpdateRoomRequestSchema.infer

export const UpdateSkillGroupResponseSchema = type({})

export type UpdateSkillGroupResponse = typeof UpdateSkillGroupResponseSchema.infer

export const UpdateSkillGroupRequestSchema = type({
  'SkillGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the skill group to update. '),
  ),
  'SkillGroupName?': type(SkillGroupNameSchema).and(
    type('unknown').describe('The updated name for the skill group.'),
  ),
  'Description?': type(SkillGroupDescriptionSchema).and(
    type('unknown').describe('The updated description for the skill group.'),
  ),
})

export type UpdateSkillGroupRequest = typeof UpdateSkillGroupRequestSchema.infer

export const KeySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Key = typeof KeySchema.infer

export const ReviewKeySchema = type('string')

export type ReviewKey = typeof ReviewKeySchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAlexaForBusinessApproveSkillHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ApproveSkill'",
    })['~standard'],
  },
  json: { '~standard': ApproveSkillRequestSchema['~standard'] },
  response: { '~standard': ApproveSkillResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.AssociateContactWithAddressBook'",
    })['~standard'],
  },
  json: { '~standard': AssociateContactWithAddressBookRequestSchema['~standard'] },
  response: { '~standard': AssociateContactWithAddressBookResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AlexaForBusiness.AssociateDeviceWithNetworkProfile'",
      })['~standard'],
    },
    json: { '~standard': AssociateDeviceWithNetworkProfileRequestSchema['~standard'] },
    response: { '~standard': AssociateDeviceWithNetworkProfileResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.AssociateDeviceWithRoom'",
    })['~standard'],
  },
  json: { '~standard': AssociateDeviceWithRoomRequestSchema['~standard'] },
  response: { '~standard': AssociateDeviceWithRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.AssociateSkillGroupWithRoom'",
    })['~standard'],
  },
  json: { '~standard': AssociateSkillGroupWithRoomRequestSchema['~standard'] },
  response: { '~standard': AssociateSkillGroupWithRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.AssociateSkillWithSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': AssociateSkillWithSkillGroupRequestSchema['~standard'] },
  response: { '~standard': AssociateSkillWithSkillGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.AssociateSkillWithUsers'",
    })['~standard'],
  },
  json: { '~standard': AssociateSkillWithUsersRequestSchema['~standard'] },
  response: { '~standard': AssociateSkillWithUsersResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateAddressBookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateAddressBook'",
    })['~standard'],
  },
  json: { '~standard': CreateAddressBookRequestSchema['~standard'] },
  response: { '~standard': CreateAddressBookResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateBusinessReportSchedule'",
    })['~standard'],
  },
  json: { '~standard': CreateBusinessReportScheduleRequestSchema['~standard'] },
  response: { '~standard': CreateBusinessReportScheduleResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateConferenceProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateConferenceProvider'",
    })['~standard'],
  },
  json: { '~standard': CreateConferenceProviderRequestSchema['~standard'] },
  response: { '~standard': CreateConferenceProviderResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateContact'",
    })['~standard'],
  },
  json: { '~standard': CreateContactRequestSchema['~standard'] },
  response: { '~standard': CreateContactResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateGatewayGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateGatewayGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateGatewayGroupRequestSchema['~standard'] },
  response: { '~standard': CreateGatewayGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': CreateNetworkProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateProfileRequestSchema['~standard'] },
  response: { '~standard': CreateProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateRoom'",
    })['~standard'],
  },
  json: { '~standard': CreateRoomRequestSchema['~standard'] },
  response: { '~standard': CreateRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateSkillGroupRequestSchema['~standard'] },
  response: { '~standard': CreateSkillGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteAddressBookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteAddressBook'",
    })['~standard'],
  },
  json: { '~standard': DeleteAddressBookRequestSchema['~standard'] },
  response: { '~standard': DeleteAddressBookResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteBusinessReportSchedule'",
    })['~standard'],
  },
  json: { '~standard': DeleteBusinessReportScheduleRequestSchema['~standard'] },
  response: { '~standard': DeleteBusinessReportScheduleResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteConferenceProvider'",
    })['~standard'],
  },
  json: { '~standard': DeleteConferenceProviderRequestSchema['~standard'] },
  response: { '~standard': DeleteConferenceProviderResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteContact'",
    })['~standard'],
  },
  json: { '~standard': DeleteContactRequestSchema['~standard'] },
  response: { '~standard': DeleteContactResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteDevice'",
    })['~standard'],
  },
  json: { '~standard': DeleteDeviceRequestSchema['~standard'] },
  response: { '~standard': DeleteDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteDeviceUsageData'",
    })['~standard'],
  },
  json: { '~standard': DeleteDeviceUsageDataRequestSchema['~standard'] },
  response: { '~standard': DeleteDeviceUsageDataResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteGatewayGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteGatewayGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteGatewayGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': DeleteNetworkProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteProfileRequestSchema['~standard'] },
  response: { '~standard': DeleteProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteRoom'",
    })['~standard'],
  },
  json: { '~standard': DeleteRoomRequestSchema['~standard'] },
  response: { '~standard': DeleteRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteRoomSkillParameter'",
    })['~standard'],
  },
  json: { '~standard': DeleteRoomSkillParameterRequestSchema['~standard'] },
  response: { '~standard': DeleteRoomSkillParameterResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteSkillAuthorization'",
    })['~standard'],
  },
  json: { '~standard': DeleteSkillAuthorizationRequestSchema['~standard'] },
  response: { '~standard': DeleteSkillAuthorizationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteSkillGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteSkillGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
  response: { '~standard': DeleteUserResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AlexaForBusiness.DisassociateContactFromAddressBook'",
      })['~standard'],
    },
    json: { '~standard': DisassociateContactFromAddressBookRequestSchema['~standard'] },
    response: { '~standard': DisassociateContactFromAddressBookResponseSchema['~standard'] },
  })

export const postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateDeviceFromRoom'",
    })['~standard'],
  },
  json: { '~standard': DisassociateDeviceFromRoomRequestSchema['~standard'] },
  response: { '~standard': DisassociateDeviceFromRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillFromSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': DisassociateSkillFromSkillGroupRequestSchema['~standard'] },
  response: { '~standard': DisassociateSkillFromSkillGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillFromUsers'",
    })['~standard'],
  },
  json: { '~standard': DisassociateSkillFromUsersRequestSchema['~standard'] },
  response: { '~standard': DisassociateSkillFromUsersResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillGroupFromRoom'",
    })['~standard'],
  },
  json: { '~standard': DisassociateSkillGroupFromRoomRequestSchema['~standard'] },
  response: { '~standard': DisassociateSkillGroupFromRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ForgetSmartHomeAppliances'",
    })['~standard'],
  },
  json: { '~standard': ForgetSmartHomeAppliancesRequestSchema['~standard'] },
  response: { '~standard': ForgetSmartHomeAppliancesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetAddressBookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetAddressBook'",
    })['~standard'],
  },
  json: { '~standard': GetAddressBookRequestSchema['~standard'] },
  response: { '~standard': GetAddressBookResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetConferencePreferenceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetConferencePreference'",
    })['~standard'],
  },
  json: { '~standard': GetConferencePreferenceRequestSchema['~standard'] },
  response: { '~standard': GetConferencePreferenceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetConferenceProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetConferenceProvider'",
    })['~standard'],
  },
  json: { '~standard': GetConferenceProviderRequestSchema['~standard'] },
  response: { '~standard': GetConferenceProviderResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetContact'",
    })['~standard'],
  },
  json: { '~standard': GetContactRequestSchema['~standard'] },
  response: { '~standard': GetContactResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetDevice'",
    })['~standard'],
  },
  json: { '~standard': GetDeviceRequestSchema['~standard'] },
  response: { '~standard': GetDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetGateway'",
    })['~standard'],
  },
  json: { '~standard': GetGatewayRequestSchema['~standard'] },
  response: { '~standard': GetGatewayResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetGatewayGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetGatewayGroup'",
    })['~standard'],
  },
  json: { '~standard': GetGatewayGroupRequestSchema['~standard'] },
  response: { '~standard': GetGatewayGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetInvitationConfiguration'",
    })['~standard'],
  },
  json: { '~standard': GetInvitationConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetInvitationConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': GetNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': GetNetworkProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetProfile'",
    })['~standard'],
  },
  json: { '~standard': GetProfileRequestSchema['~standard'] },
  response: { '~standard': GetProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetRoom'",
    })['~standard'],
  },
  json: { '~standard': GetRoomRequestSchema['~standard'] },
  response: { '~standard': GetRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetRoomSkillParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetRoomSkillParameter'",
    })['~standard'],
  },
  json: { '~standard': GetRoomSkillParameterRequestSchema['~standard'] },
  response: { '~standard': GetRoomSkillParameterResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessGetSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': GetSkillGroupRequestSchema['~standard'] },
  response: { '~standard': GetSkillGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListBusinessReportSchedules'",
    })['~standard'],
  },
  json: { '~standard': ListBusinessReportSchedulesRequestSchema['~standard'] },
  response: { '~standard': ListBusinessReportSchedulesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListConferenceProvidersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListConferenceProviders'",
    })['~standard'],
  },
  json: { '~standard': ListConferenceProvidersRequestSchema['~standard'] },
  response: { '~standard': ListConferenceProvidersResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListDeviceEventsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListDeviceEvents'",
    })['~standard'],
  },
  json: { '~standard': ListDeviceEventsRequestSchema['~standard'] },
  response: { '~standard': ListDeviceEventsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListGatewayGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListGatewayGroups'",
    })['~standard'],
  },
  json: { '~standard': ListGatewayGroupsRequestSchema['~standard'] },
  response: { '~standard': ListGatewayGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListGatewaysHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListGateways'",
    })['~standard'],
  },
  json: { '~standard': ListGatewaysRequestSchema['~standard'] },
  response: { '~standard': ListGatewaysResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListSkillsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListSkills'",
    })['~standard'],
  },
  json: { '~standard': ListSkillsRequestSchema['~standard'] },
  response: { '~standard': ListSkillsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListSkillsStoreCategories'",
    })['~standard'],
  },
  json: { '~standard': ListSkillsStoreCategoriesRequestSchema['~standard'] },
  response: { '~standard': ListSkillsStoreCategoriesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListSkillsStoreSkillsByCategory'",
    })['~standard'],
  },
  json: { '~standard': ListSkillsStoreSkillsByCategoryRequestSchema['~standard'] },
  response: { '~standard': ListSkillsStoreSkillsByCategoryResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListSmartHomeAppliances'",
    })['~standard'],
  },
  json: { '~standard': ListSmartHomeAppliancesRequestSchema['~standard'] },
  response: { '~standard': ListSmartHomeAppliancesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessListTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ListTags'",
    })['~standard'],
  },
  json: { '~standard': ListTagsRequestSchema['~standard'] },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessPutConferencePreferenceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.PutConferencePreference'",
    })['~standard'],
  },
  json: { '~standard': PutConferencePreferenceRequestSchema['~standard'] },
  response: { '~standard': PutConferencePreferenceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessPutInvitationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.PutInvitationConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutInvitationConfigurationRequestSchema['~standard'] },
  response: { '~standard': PutInvitationConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.PutRoomSkillParameter'",
    })['~standard'],
  },
  json: { '~standard': PutRoomSkillParameterRequestSchema['~standard'] },
  response: { '~standard': PutRoomSkillParameterResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.PutSkillAuthorization'",
    })['~standard'],
  },
  json: { '~standard': PutSkillAuthorizationRequestSchema['~standard'] },
  response: { '~standard': PutSkillAuthorizationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessRegisterAVSDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.RegisterAVSDevice'",
    })['~standard'],
  },
  json: { '~standard': RegisterAVSDeviceRequestSchema['~standard'] },
  response: { '~standard': RegisterAVSDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessRejectSkillHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.RejectSkill'",
    })['~standard'],
  },
  json: { '~standard': RejectSkillRequestSchema['~standard'] },
  response: { '~standard': RejectSkillResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessResolveRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ResolveRoom'",
    })['~standard'],
  },
  json: { '~standard': ResolveRoomRequestSchema['~standard'] },
  response: { '~standard': ResolveRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessRevokeInvitationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.RevokeInvitation'",
    })['~standard'],
  },
  json: { '~standard': RevokeInvitationRequestSchema['~standard'] },
  response: { '~standard': RevokeInvitationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchAddressBooksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchAddressBooks'",
    })['~standard'],
  },
  json: { '~standard': SearchAddressBooksRequestSchema['~standard'] },
  response: { '~standard': SearchAddressBooksResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchContactsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchContacts'",
    })['~standard'],
  },
  json: { '~standard': SearchContactsRequestSchema['~standard'] },
  response: { '~standard': SearchContactsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchDevicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchDevices'",
    })['~standard'],
  },
  json: { '~standard': SearchDevicesRequestSchema['~standard'] },
  response: { '~standard': SearchDevicesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchNetworkProfiles'",
    })['~standard'],
  },
  json: { '~standard': SearchNetworkProfilesRequestSchema['~standard'] },
  response: { '~standard': SearchNetworkProfilesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchProfilesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchProfiles'",
    })['~standard'],
  },
  json: { '~standard': SearchProfilesRequestSchema['~standard'] },
  response: { '~standard': SearchProfilesResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchRoomsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchRooms'",
    })['~standard'],
  },
  json: { '~standard': SearchRoomsRequestSchema['~standard'] },
  response: { '~standard': SearchRoomsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchSkillGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchSkillGroups'",
    })['~standard'],
  },
  json: { '~standard': SearchSkillGroupsRequestSchema['~standard'] },
  response: { '~standard': SearchSkillGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSearchUsersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SearchUsers'",
    })['~standard'],
  },
  json: { '~standard': SearchUsersRequestSchema['~standard'] },
  response: { '~standard': SearchUsersResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSendAnnouncementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SendAnnouncement'",
    })['~standard'],
  },
  json: { '~standard': SendAnnouncementRequestSchema['~standard'] },
  response: { '~standard': SendAnnouncementResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessSendInvitationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.SendInvitation'",
    })['~standard'],
  },
  json: { '~standard': SendInvitationRequestSchema['~standard'] },
  response: { '~standard': SendInvitationResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessStartDeviceSyncHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.StartDeviceSync'",
    })['~standard'],
  },
  json: { '~standard': StartDeviceSyncRequestSchema['~standard'] },
  response: { '~standard': StartDeviceSyncResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.StartSmartHomeApplianceDiscovery'",
    })['~standard'],
  },
  json: { '~standard': StartSmartHomeApplianceDiscoveryRequestSchema['~standard'] },
  response: { '~standard': StartSmartHomeApplianceDiscoveryResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateAddressBookHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateAddressBook'",
    })['~standard'],
  },
  json: { '~standard': UpdateAddressBookRequestSchema['~standard'] },
  response: { '~standard': UpdateAddressBookResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateBusinessReportSchedule'",
    })['~standard'],
  },
  json: { '~standard': UpdateBusinessReportScheduleRequestSchema['~standard'] },
  response: { '~standard': UpdateBusinessReportScheduleResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateConferenceProvider'",
    })['~standard'],
  },
  json: { '~standard': UpdateConferenceProviderRequestSchema['~standard'] },
  response: { '~standard': UpdateConferenceProviderResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateContact'",
    })['~standard'],
  },
  json: { '~standard': UpdateContactRequestSchema['~standard'] },
  response: { '~standard': UpdateContactResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateDevice'",
    })['~standard'],
  },
  json: { '~standard': UpdateDeviceRequestSchema['~standard'] },
  response: { '~standard': UpdateDeviceResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateGateway'",
    })['~standard'],
  },
  json: { '~standard': UpdateGatewayRequestSchema['~standard'] },
  response: { '~standard': UpdateGatewayResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateGatewayGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateGatewayGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateGatewayGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateNetworkProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateProfileResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateRoomHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateRoom'",
    })['~standard'],
  },
  json: { '~standard': UpdateRoomRequestSchema['~standard'] },
  response: { '~standard': UpdateRoomResponseSchema['~standard'] },
})

export const postXAmzTargetAlexaForBusinessUpdateSkillGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.UpdateSkillGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateSkillGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateSkillGroupResponseSchema['~standard'] },
})
