import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApproveSkillResponseSchema = v.partial(v.object({}))

export type ApproveSkillResponse = v.InferOutput<typeof ApproveSkillResponseSchema>

export const SkillIdSchema = v.pipe(
  v.string(),
  v.regex(/(^amzn1\.ask\.skill\.[0-9a-f\-]{1,200})|(^amzn1\.echo-sdk-ams\.app\.[0-9a-f\-]{1,200})/),
)

export type SkillId = v.InferOutput<typeof SkillIdSchema>

export const ApproveSkillRequestSchema = v.object({
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the skill.')),
  ]),
})

export type ApproveSkillRequest = v.InferOutput<typeof ApproveSkillRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AssociateContactWithAddressBookResponseSchema = v.partial(v.object({}))

export type AssociateContactWithAddressBookResponse = v.InferOutput<
  typeof AssociateContactWithAddressBookResponseSchema
>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  ),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const AssociateContactWithAddressBookRequestSchema = v.object({
  ContactArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact to associate with an address book.')),
  ]),
  AddressBookArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the address book with which to associate the contact.'),
    ),
  ]),
})

export type AssociateContactWithAddressBookRequest = v.InferOutput<
  typeof AssociateContactWithAddressBookRequestSchema
>

export const AssociateDeviceWithNetworkProfileResponseSchema = v.partial(v.object({}))

export type AssociateDeviceWithNetworkProfileResponse = v.InferOutput<
  typeof AssociateDeviceWithNetworkProfileResponseSchema
>

export const AssociateDeviceWithNetworkProfileRequestSchema = v.object({
  DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The device ARN.'))]),
  NetworkProfileArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile to associate with a device.')),
  ]),
})

export type AssociateDeviceWithNetworkProfileRequest = v.InferOutput<
  typeof AssociateDeviceWithNetworkProfileRequestSchema
>

export const DeviceNotRegisteredExceptionSchema = v.any()

export type DeviceNotRegisteredException = v.InferOutput<typeof DeviceNotRegisteredExceptionSchema>

export const AssociateDeviceWithRoomResponseSchema = v.partial(v.object({}))

export type AssociateDeviceWithRoomResponse = v.InferOutput<
  typeof AssociateDeviceWithRoomResponseSchema
>

export const AssociateDeviceWithRoomRequestSchema = v.partial(
  v.object({
    DeviceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device to associate to a room. Required.')),
    ]),
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room with which to associate the device. Required.'),
      ),
    ]),
  }),
)

export type AssociateDeviceWithRoomRequest = v.InferOutput<
  typeof AssociateDeviceWithRoomRequestSchema
>

export const AssociateSkillGroupWithRoomResponseSchema = v.partial(v.object({}))

export type AssociateSkillGroupWithRoomResponse = v.InferOutput<
  typeof AssociateSkillGroupWithRoomResponseSchema
>

export const AssociateSkillGroupWithRoomRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the skill group to associate with a room. Required.'),
      ),
    ]),
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room with which to associate the skill group. Required.'),
      ),
    ]),
  }),
)

export type AssociateSkillGroupWithRoomRequest = v.InferOutput<
  typeof AssociateSkillGroupWithRoomRequestSchema
>

export const AssociateSkillWithSkillGroupResponseSchema = v.partial(v.object({}))

export type AssociateSkillWithSkillGroupResponse = v.InferOutput<
  typeof AssociateSkillWithSkillGroupResponseSchema
>

export const AssociateSkillWithSkillGroupRequestSchema = v.object({
  SkillGroupArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the skill group to associate the skill to. Required.'),
      ),
    ]),
  ),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the skill.')),
  ]),
})

export type AssociateSkillWithSkillGroupRequest = v.InferOutput<
  typeof AssociateSkillWithSkillGroupRequestSchema
>

export const SkillNotLinkedExceptionSchema = v.any()

export type SkillNotLinkedException = v.InferOutput<typeof SkillNotLinkedExceptionSchema>

export const AssociateSkillWithUsersResponseSchema = v.partial(v.object({}))

export type AssociateSkillWithUsersResponse = v.InferOutput<
  typeof AssociateSkillWithUsersResponseSchema
>

export const AssociateSkillWithUsersRequestSchema = v.object({
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(
      v.any(),
      v.description('The private skill ID you want to make available to enrolled users.'),
    ),
  ]),
})

export type AssociateSkillWithUsersRequest = v.InferOutput<
  typeof AssociateSkillWithUsersRequestSchema
>

export const CreateAddressBookResponseSchema = v.partial(
  v.object({
    AddressBookArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created address book.')),
    ]),
  }),
)

export type CreateAddressBookResponse = v.InferOutput<typeof CreateAddressBookResponseSchema>

export const AddressBookNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type AddressBookName = v.InferOutput<typeof AddressBookNameSchema>

export const AddressBookDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type AddressBookDescription = v.InferOutput<typeof AddressBookDescriptionSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(10),
    v.maxCodePoints(150),
  ),
  v.description('A unique, user-specified identifier for the request that ensures idempotency.'),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The key of a tag. Tag keys are case-sensitive. ')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description('The value of a tag. Tag values are case sensitive and can be null.'),
      ),
    ]),
  }),
  v.description('A key-value pair that can be associated with a resource. '),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateAddressBookRequestSchema = v.object({
  Name: v.intersect([
    AddressBookNameSchema,
    v.pipe(v.any(), v.description('The name of the address book.')),
  ]),
  Description: v.optional(
    v.intersect([
      AddressBookDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the address book.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, user-specified identifier for the request that ensures idempotency.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags.',
        ),
      ),
    ]),
  ),
})

export type CreateAddressBookRequest = v.InferOutput<typeof CreateAddressBookRequestSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const CreateBusinessReportScheduleResponseSchema = v.partial(
  v.object({
    ScheduleArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
    ]),
  }),
)

export type CreateBusinessReportScheduleResponse = v.InferOutput<
  typeof CreateBusinessReportScheduleResponseSchema
>

export const BusinessReportScheduleNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type BusinessReportScheduleName = v.InferOutput<typeof BusinessReportScheduleNameSchema>

export const CustomerS3BucketNameSchema = v.pipe(v.string(), v.regex(/[a-z0-9-\.]{3,63}/))

export type CustomerS3BucketName = v.InferOutput<typeof CustomerS3BucketNameSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9!_\-\.\*'()\/]*/),
  v.minCodePoints(0),
  v.maxCodePoints(100),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const BusinessReportFormatSchema = v.picklist(['CSV', 'CSV_ZIP'])

export type BusinessReportFormat = v.InferOutput<typeof BusinessReportFormatSchema>

export const BusinessReportIntervalSchema = v.picklist(['ONE_DAY', 'ONE_WEEK', 'THIRTY_DAYS'])

export type BusinessReportInterval = v.InferOutput<typeof BusinessReportIntervalSchema>

export const BusinessReportContentRangeSchema = v.pipe(
  v.object({
    Interval: v.intersect([
      BusinessReportIntervalSchema,
      v.pipe(v.any(), v.description('The interval of the content range.')),
    ]),
  }),
  v.description('The content range of the report.'),
)

export type BusinessReportContentRange = v.InferOutput<typeof BusinessReportContentRangeSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(/^\d{4}\-(0?[1-9]|1[012])\-(0?[1-9]|[12][0-9]|3[01])$/),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BusinessReportRecurrenceSchema = v.pipe(
  v.partial(
    v.object({
      StartDate: v.intersect([DateSchema, v.pipe(v.any(), v.description('The start date.'))]),
    }),
  ),
  v.description('The recurrence of the reports.'),
)

export type BusinessReportRecurrence = v.InferOutput<typeof BusinessReportRecurrenceSchema>

export const CreateBusinessReportScheduleRequestSchema = v.object({
  ScheduleName: v.optional(
    v.intersect([
      BusinessReportScheduleNameSchema,
      v.pipe(v.any(), v.description('The name identifier of the schedule.')),
    ]),
  ),
  S3BucketName: v.optional(
    v.intersect([
      CustomerS3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The S3 bucket name of the output reports. If this isn't specified, the report can be retrieved from a download link by calling ListBusinessReportSchedule. ",
        ),
      ),
    ]),
  ),
  S3KeyPrefix: v.optional(
    v.intersect([
      S3KeyPrefixSchema,
      v.pipe(v.any(), v.description('The S3 key where the report is delivered.')),
    ]),
  ),
  Format: v.intersect([
    BusinessReportFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'The format of the generated report (individual CSV files or zipped files of individual files).',
      ),
    ),
  ]),
  ContentRange: v.intersect([
    BusinessReportContentRangeSchema,
    v.pipe(v.any(), v.description('The content range of the reports.')),
  ]),
  Recurrence: v.optional(
    v.intersect([
      BusinessReportRecurrenceSchema,
      v.pipe(
        v.any(),
        v.description(
          "The recurrence of the reports. If this isn't specified, the report will only be delivered one time when the API is called. ",
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The client request token.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the business report schedule.')),
    ]),
  ),
})

export type CreateBusinessReportScheduleRequest = v.InferOutput<
  typeof CreateBusinessReportScheduleRequestSchema
>

export const CreateConferenceProviderResponseSchema = v.partial(
  v.object({
    ConferenceProviderArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly-created conference provider.')),
    ]),
  }),
)

export type CreateConferenceProviderResponse = v.InferOutput<
  typeof CreateConferenceProviderResponseSchema
>

export const ConferenceProviderNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ConferenceProviderName = v.InferOutput<typeof ConferenceProviderNameSchema>

export const ConferenceProviderTypeSchema = v.picklist([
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
])

export type ConferenceProviderType = v.InferOutput<typeof ConferenceProviderTypeSchema>

export const EndpointSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const CommsProtocolSchema = v.picklist(['SIP', 'SIPS', 'H323'])

export type CommsProtocol = v.InferOutput<typeof CommsProtocolSchema>

export const IPDialInSchema = v.pipe(
  v.object({
    Endpoint: v.intersect([EndpointSchema, v.pipe(v.any(), v.description('The IP address.'))]),
    CommsProtocol: v.intersect([
      CommsProtocolSchema,
      v.pipe(v.any(), v.description('The protocol, including SIP, SIPS, and H323.')),
    ]),
  }),
  v.description('The IP endpoint and protocol for calling.'),
)

export type IPDialIn = v.InferOutput<typeof IPDialInSchema>

export const CountryCodeSchema = v.pipe(v.string(), v.regex(/\d{1,3}/))

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const OutboundPhoneNumberSchema = v.pipe(v.string(), v.regex(/\d{10}/))

export type OutboundPhoneNumber = v.InferOutput<typeof OutboundPhoneNumberSchema>

export const OneClickIdDelaySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2))

export type OneClickIdDelay = v.InferOutput<typeof OneClickIdDelaySchema>

export const OneClickPinDelaySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2))

export type OneClickPinDelay = v.InferOutput<typeof OneClickPinDelaySchema>

export const PSTNDialInSchema = v.pipe(
  v.object({
    CountryCode: v.intersect([CountryCodeSchema, v.pipe(v.any(), v.description('The zip code.'))]),
    PhoneNumber: v.intersect([
      OutboundPhoneNumberSchema,
      v.pipe(v.any(), v.description('The phone number to call to join the conference.')),
    ]),
    OneClickIdDelay: v.intersect([
      OneClickIdDelaySchema,
      v.pipe(
        v.any(),
        v.description(
          'The delay duration before Alexa enters the conference ID with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
        ),
      ),
    ]),
    OneClickPinDelay: v.intersect([
      OneClickPinDelaySchema,
      v.pipe(
        v.any(),
        v.description(
          'The delay duration before Alexa enters the conference pin with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
        ),
      ),
    ]),
  }),
  v.description('The information for public switched telephone network (PSTN) conferencing.'),
)

export type PSTNDialIn = v.InferOutput<typeof PSTNDialInSchema>

export const RequirePinSchema = v.picklist(['YES', 'NO', 'OPTIONAL'])

export type RequirePin = v.InferOutput<typeof RequirePinSchema>

export const MeetingSettingSchema = v.pipe(
  v.object({
    RequirePin: v.intersect([
      RequirePinSchema,
      v.pipe(
        v.any(),
        v.description('The values that indicate whether the pin is always required.'),
      ),
    ]),
  }),
  v.description(
    '<p>The values that indicate whether a pin is always required (YES), never required (NO), or OPTIONAL.</p> <ul> <li> <p>If YES, Alexa will always ask for a meeting pin.</p> </li> <li> <p>If NO, Alexa will never ask for a meeting pin.</p> </li> <li> <p>If OPTIONAL, Alexa will ask if you have a meeting pin and if the customer responds with yes, it will ask for the meeting pin.</p> </li> </ul>',
  ),
)

export type MeetingSetting = v.InferOutput<typeof MeetingSettingSchema>

export const CreateConferenceProviderRequestSchema = v.object({
  ConferenceProviderName: v.intersect([
    ConferenceProviderNameSchema,
    v.pipe(v.any(), v.description('The name of the conference provider.')),
  ]),
  ConferenceProviderType: v.intersect([
    ConferenceProviderTypeSchema,
    v.pipe(v.any(), v.description('Represents a type within a list of predefined types.')),
  ]),
  IPDialIn: v.optional(
    v.intersect([
      IPDialInSchema,
      v.pipe(v.any(), v.description('The IP endpoint and protocol for calling.')),
    ]),
  ),
  PSTNDialIn: v.optional(
    v.intersect([
      PSTNDialInSchema,
      v.pipe(v.any(), v.description('The information for PSTN conferencing.')),
    ]),
  ),
  MeetingSetting: v.intersect([
    MeetingSettingSchema,
    v.pipe(v.any(), v.description('The meeting settings for the conference provider.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The request token of the client.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags.',
        ),
      ),
    ]),
  ),
})

export type CreateConferenceProviderRequest = v.InferOutput<
  typeof CreateConferenceProviderRequestSchema
>

export const CreateContactResponseSchema = v.partial(
  v.object({
    ContactArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created address book.')),
    ]),
  }),
)

export type CreateContactResponse = v.InferOutput<typeof CreateContactResponseSchema>

export const ContactNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const RawPhoneNumberSchema = v.pipe(
  v.string(),
  v.regex(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type RawPhoneNumber = v.InferOutput<typeof RawPhoneNumberSchema>

export const PhoneNumberTypeSchema = v.picklist(['MOBILE', 'WORK', 'HOME'])

export type PhoneNumberType = v.InferOutput<typeof PhoneNumberTypeSchema>

export const PhoneNumberSchema = v.pipe(
  v.object({
    Number: v.intersect([
      RawPhoneNumberSchema,
      v.pipe(v.any(), v.description('The raw value of the phone number.')),
    ]),
    Type: v.intersect([
      PhoneNumberTypeSchema,
      v.pipe(v.any(), v.description('The type of the phone number.')),
    ]),
  }),
  v.description(
    'The phone number for the contact containing the raw number and phone number type.',
  ),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = v.pipe(
  v.array(PhoneNumberSchema),
  v.minLength(0),
  v.maxLength(3),
)

export type PhoneNumberList = v.InferOutput<typeof PhoneNumberListSchema>

export const SipUriSchema = v.pipe(
  v.string(),
  v.regex(/^sip[s]?:([^@:]+)\@([^@]+)$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SipUri = v.InferOutput<typeof SipUriSchema>

export const SipTypeSchema = v.literal('WORK')

export type SipType = v.InferOutput<typeof SipTypeSchema>

export const SipAddressSchema = v.pipe(
  v.object({
    Uri: v.intersect([
      SipUriSchema,
      v.pipe(v.any(), v.description('The URI for the SIP address.')),
    ]),
    Type: v.intersect([
      SipTypeSchema,
      v.pipe(v.any(), v.description('The type of the SIP address.')),
    ]),
  }),
  v.description('The SIP address for the contact containing the URI and SIP address type.'),
)

export type SipAddress = v.InferOutput<typeof SipAddressSchema>

export const SipAddressListSchema = v.pipe(
  v.array(SipAddressSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type SipAddressList = v.InferOutput<typeof SipAddressListSchema>

export const CreateContactRequestSchema = v.object({
  DisplayName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The name of the contact to display on the console.')),
    ]),
  ),
  FirstName: v.intersect([
    ContactNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The first name of the contact that is used to call the contact on the device.',
      ),
    ),
  ]),
  LastName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The last name of the contact that is used to call the contact on the device.',
        ),
      ),
    ]),
  ),
  PhoneNumber: v.optional(
    v.intersect([
      RawPhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The phone number of the contact in E.164 format. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        ),
      ),
    ]),
  ),
  PhoneNumbers: v.optional(
    v.intersect([
      PhoneNumberListSchema,
      v.pipe(v.any(), v.description('The list of phone numbers for the contact.')),
    ]),
  ),
  SipAddresses: v.optional(
    v.intersect([
      SipAddressListSchema,
      v.pipe(v.any(), v.description('The list of SIP addresses for the contact.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, user-specified identifier for this request that ensures idempotency.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags.',
        ),
      ),
    ]),
  ),
})

export type CreateContactRequest = v.InferOutput<typeof CreateContactRequestSchema>

export const CreateGatewayGroupResponseSchema = v.partial(
  v.object({
    GatewayGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the created gateway group.')),
    ]),
  }),
)

export type CreateGatewayGroupResponse = v.InferOutput<typeof CreateGatewayGroupResponseSchema>

export const GatewayGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type GatewayGroupName = v.InferOutput<typeof GatewayGroupNameSchema>

export const GatewayGroupDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(200),
)

export type GatewayGroupDescription = v.InferOutput<typeof GatewayGroupDescriptionSchema>

export const CreateGatewayGroupRequestSchema = v.object({
  Name: v.intersect([
    GatewayGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the gateway group.')),
  ]),
  Description: v.optional(
    v.intersect([
      GatewayGroupDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the gateway group.')),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique, user-specified identifier for the request that ensures idempotency.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags.',
        ),
      ),
    ]),
  ),
})

export type CreateGatewayGroupRequest = v.InferOutput<typeof CreateGatewayGroupRequestSchema>

export const CreateNetworkProfileResponseSchema = v.partial(
  v.object({
    NetworkProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
    ]),
  }),
)

export type CreateNetworkProfileResponse = v.InferOutput<typeof CreateNetworkProfileResponseSchema>

export const NetworkProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type NetworkProfileName = v.InferOutput<typeof NetworkProfileNameSchema>

export const NetworkProfileDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(200),
)

export type NetworkProfileDescription = v.InferOutput<typeof NetworkProfileDescriptionSchema>

export const NetworkSsidSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type NetworkSsid = v.InferOutput<typeof NetworkSsidSchema>

export const NetworkSecurityTypeSchema = v.picklist([
  'OPEN',
  'WEP',
  'WPA_PSK',
  'WPA2_PSK',
  'WPA2_ENTERPRISE',
])

export type NetworkSecurityType = v.InferOutput<typeof NetworkSecurityTypeSchema>

export const NetworkEapMethodSchema = v.literal('EAP_TLS')

export type NetworkEapMethod = v.InferOutput<typeof NetworkEapMethodSchema>

export const CurrentWiFiPasswordSchema = v.pipe(
  v.string(),
  v.regex(/[\x00-\x7F]*/),
  v.minCodePoints(5),
  v.maxCodePoints(128),
)

export type CurrentWiFiPassword = v.InferOutput<typeof CurrentWiFiPasswordSchema>

export const NextWiFiPasswordSchema = v.pipe(
  v.string(),
  v.regex(/(^$)|([\x00-\x7F]{5,})/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type NextWiFiPassword = v.InferOutput<typeof NextWiFiPasswordSchema>

export const TrustAnchorSchema = v.pipe(
  v.string(),
  v.regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
)

export type TrustAnchor = v.InferOutput<typeof TrustAnchorSchema>

export const TrustAnchorListSchema = v.pipe(
  v.array(TrustAnchorSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type TrustAnchorList = v.InferOutput<typeof TrustAnchorListSchema>

export const CreateNetworkProfileRequestSchema = v.object({
  NetworkProfileName: v.intersect([
    NetworkProfileNameSchema,
    v.pipe(v.any(), v.description('The name of the network profile associated with a device.')),
  ]),
  Description: v.optional(
    v.intersect([
      NetworkProfileDescriptionSchema,
      v.pipe(v.any(), v.description("Detailed information about a device's network profile.")),
    ]),
  ),
  Ssid: v.intersect([
    NetworkSsidSchema,
    v.pipe(v.any(), v.description('The SSID of the Wi-Fi network.')),
  ]),
  SecurityType: v.intersect([
    NetworkSecurityTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
      ),
    ),
  ]),
  EapMethod: v.optional(
    v.intersect([
      NetworkEapMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
        ),
      ),
    ]),
  ),
  CurrentPassword: v.optional(
    v.intersect([
      CurrentWiFiPasswordSchema,
      v.pipe(v.any(), v.description('The current password of the Wi-Fi network.')),
    ]),
  ),
  NextPassword: v.optional(
    v.intersect([
      NextWiFiPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
        ),
      ),
    ]),
  ),
  CertificateAuthorityArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
        ),
      ),
    ]),
  ),
  TrustAnchors: v.optional(
    v.intersect([
      TrustAnchorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The root certificates of your authentication server that is installed on your devices and used to trust your authentication server during EAP negotiation. ',
        ),
      ),
    ]),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags. ',
        ),
      ),
    ]),
  ),
})

export type CreateNetworkProfileRequest = v.InferOutput<typeof CreateNetworkProfileRequestSchema>

export const InvalidCertificateAuthorityExceptionSchema = v.any()

export type InvalidCertificateAuthorityException = v.InferOutput<
  typeof InvalidCertificateAuthorityExceptionSchema
>

export const InvalidServiceLinkedRoleStateExceptionSchema = v.any()

export type InvalidServiceLinkedRoleStateException = v.InferOutput<
  typeof InvalidServiceLinkedRoleStateExceptionSchema
>

export const CreateProfileResponseSchema = v.partial(
  v.object({
    ProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created room profile in the response.')),
    ]),
  }),
)

export type CreateProfileResponse = v.InferOutput<typeof CreateProfileResponseSchema>

export const ProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ProfileName = v.InferOutput<typeof ProfileNameSchema>

export const TimezoneSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const AddressSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type Address = v.InferOutput<typeof AddressSchema>

export const DistanceUnitSchema = v.picklist(['METRIC', 'IMPERIAL'])

export type DistanceUnit = v.InferOutput<typeof DistanceUnitSchema>

export const TemperatureUnitSchema = v.picklist(['FAHRENHEIT', 'CELSIUS'])

export type TemperatureUnit = v.InferOutput<typeof TemperatureUnitSchema>

export const WakeWordSchema = v.picklist(['ALEXA', 'AMAZON', 'ECHO', 'COMPUTER'])

export type WakeWord = v.InferOutput<typeof WakeWordSchema>

export const DeviceLocaleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceLocale = v.InferOutput<typeof DeviceLocaleSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const MaxVolumeLimitSchema = v.pipe(v.number(), v.integer())

export type MaxVolumeLimit = v.InferOutput<typeof MaxVolumeLimitSchema>

export const MinutesSchema = v.pipe(v.number(), v.integer())

export type Minutes = v.InferOutput<typeof MinutesSchema>

export const EndOfMeetingReminderMinutesListSchema = v.pipe(v.array(MinutesSchema), v.length(1))

export type EndOfMeetingReminderMinutesList = v.InferOutput<
  typeof EndOfMeetingReminderMinutesListSchema
>

export const EndOfMeetingReminderTypeSchema = v.picklist([
  'ANNOUNCEMENT_TIME_CHECK',
  'ANNOUNCEMENT_VARIABLE_TIME_LEFT',
  'CHIME',
  'KNOCK',
])

export type EndOfMeetingReminderType = v.InferOutput<typeof EndOfMeetingReminderTypeSchema>

export const CreateEndOfMeetingReminderSchema = v.pipe(
  v.object({
    ReminderAtMinutes: v.intersect([
      EndOfMeetingReminderMinutesListSchema,
      v.pipe(
        v.any(),
        v.description(' A range of 3 to 15 minutes that determines when the reminder begins.'),
      ),
    ]),
    ReminderType: v.intersect([
      EndOfMeetingReminderTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of sound that users hear during the end of meeting reminder. '),
      ),
    ]),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether an end of meeting reminder is enabled or not.')),
    ]),
  }),
  v.description(
    'Creates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending.',
  ),
)

export type CreateEndOfMeetingReminder = v.InferOutput<typeof CreateEndOfMeetingReminderSchema>

export const CreateInstantBookingSchema = v.pipe(
  v.object({
    DurationInMinutes: v.intersect([
      MinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
        ),
      ),
    ]),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether instant booking is enabled or not.')),
    ]),
  }),
  v.description(
    'Creates settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  ),
)

export type CreateInstantBooking = v.InferOutput<typeof CreateInstantBookingSchema>

export const CreateRequireCheckInSchema = v.pipe(
  v.object({
    ReleaseAfterMinutes: v.intersect([
      MinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into.",
        ),
      ),
    ]),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether require check in is enabled or not.')),
    ]),
  }),
  v.description(
    'Creates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released.',
  ),
)

export type CreateRequireCheckIn = v.InferOutput<typeof CreateRequireCheckInSchema>

export const CreateMeetingRoomConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RoomUtilizationMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether room utilization metrics are enabled or not.')),
      ]),
      EndOfMeetingReminder: CreateEndOfMeetingReminderSchema,
      InstantBooking: v.intersect([
        CreateInstantBookingSchema,
        v.pipe(
          v.any(),
          v.description(
            "Settings to automatically book a room for a configured duration if it's free when joining a meeting with Alexa.",
          ),
        ),
      ]),
      RequireCheckIn: v.intersect([
        CreateRequireCheckInSchema,
        v.pipe(
          v.any(),
          v.description(
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.”",
          ),
        ),
      ]),
    }),
  ),
  v.description('Creates meeting room settings of a room profile.'),
)

export type CreateMeetingRoomConfiguration = v.InferOutput<
  typeof CreateMeetingRoomConfigurationSchema
>

export const CreateProfileRequestSchema = v.object({
  ProfileName: v.intersect([
    ProfileNameSchema,
    v.pipe(v.any(), v.description('The name of a room profile.')),
  ]),
  Timezone: v.intersect([
    TimezoneSchema,
    v.pipe(v.any(), v.description('The time zone used by a room profile.')),
  ]),
  Address: v.intersect([
    AddressSchema,
    v.pipe(v.any(), v.description('The valid address for the room.')),
  ]),
  DistanceUnit: v.intersect([
    DistanceUnitSchema,
    v.pipe(v.any(), v.description('The distance unit to be used by devices in the profile.')),
  ]),
  TemperatureUnit: v.intersect([
    TemperatureUnitSchema,
    v.pipe(v.any(), v.description('The temperature unit to be used by devices in the profile.')),
  ]),
  WakeWord: v.intersect([
    WakeWordSchema,
    v.pipe(v.any(), v.description('A wake word for Alexa, Echo, Amazon, or a computer.')),
  ]),
  Locale: v.optional(
    v.intersect([
      DeviceLocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale of the room profile. (This is currently only available to a limited preview audience.)',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('The user-specified token that is used during the creation of a profile.'),
      ),
    ]),
  ),
  SetupModeDisabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether room profile setup is enabled.')),
    ]),
  ),
  MaxVolumeLimit: v.optional(
    v.intersect([
      MaxVolumeLimitSchema,
      v.pipe(v.any(), v.description('The maximum volume limit for a room profile.')),
    ]),
  ),
  PSTNEnabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether PSTN calling is enabled.')),
    ]),
  ),
  DataRetentionOptIn: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether data retention of the profile is enabled.')),
    ]),
  ),
  MeetingRoomConfiguration: v.optional(
    v.intersect([
      CreateMeetingRoomConfigurationSchema,
      v.pipe(v.any(), v.description('The meeting room settings of a room profile.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the profile.'))]),
  ),
})

export type CreateProfileRequest = v.InferOutput<typeof CreateProfileRequestSchema>

export const CreateRoomResponseSchema = v.partial(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created room in the response.')),
    ]),
  }),
)

export type CreateRoomResponse = v.InferOutput<typeof CreateRoomResponseSchema>

export const RoomNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RoomName = v.InferOutput<typeof RoomNameSchema>

export const RoomDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type RoomDescription = v.InferOutput<typeof RoomDescriptionSchema>

export const ProviderCalendarIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))

export type ProviderCalendarId = v.InferOutput<typeof ProviderCalendarIdSchema>

export const CreateRoomRequestSchema = v.object({
  RoomName: v.intersect([RoomNameSchema, v.pipe(v.any(), v.description('The name for the room.'))]),
  Description: v.optional(
    v.intersect([
      RoomDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the room.')),
    ]),
  ),
  ProfileArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The profile ARN for the room. This is required.')),
    ]),
  ),
  ProviderCalendarId: v.optional(
    v.intersect([
      ProviderCalendarIdSchema,
      v.pipe(v.any(), v.description('The calendar ARN for the room.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, user-specified identifier for this request that ensures idempotency. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the room.'))]),
  ),
})

export type CreateRoomRequest = v.InferOutput<typeof CreateRoomRequestSchema>

export const CreateSkillGroupResponseSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created skill group in the response.')),
    ]),
  }),
)

export type CreateSkillGroupResponse = v.InferOutput<typeof CreateSkillGroupResponseSchema>

export const SkillGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type SkillGroupName = v.InferOutput<typeof SkillGroupNameSchema>

export const SkillGroupDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type SkillGroupDescription = v.InferOutput<typeof SkillGroupDescriptionSchema>

export const CreateSkillGroupRequestSchema = v.object({
  SkillGroupName: v.intersect([
    SkillGroupNameSchema,
    v.pipe(v.any(), v.description('The name for the skill group.')),
  ]),
  Description: v.optional(
    v.intersect([
      SkillGroupDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the skill group.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, user-specified identifier for this request that ensures idempotency. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the skill group.'))]),
  ),
})

export type CreateSkillGroupRequest = v.InferOutput<typeof CreateSkillGroupRequestSchema>

export const CreateUserResponseSchema = v.partial(
  v.object({
    UserArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created user in the response.')),
    ]),
  }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const UserUserIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9@_+.-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UserUserId = v.InferOutput<typeof UserUserIdSchema>

export const UserFirstNameSchema = v.pipe(
  v.string(),
  v.regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u),
  v.minCodePoints(0),
  v.maxCodePoints(30),
)

export type UserFirstName = v.InferOutput<typeof UserFirstNameSchema>

export const UserLastNameSchema = v.pipe(
  v.string(),
  v.regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u),
  v.minCodePoints(0),
  v.maxCodePoints(30),
)

export type UserLastName = v.InferOutput<typeof UserLastNameSchema>

export const EmailSchema = v.pipe(
  v.string(),
  v.regex(/([0-9a-zA-Z]([+-.\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\w]*[0-9a-zA-Z]+)*\.)+[a-zA-Z]{2,9})/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const CreateUserRequestSchema = v.object({
  UserId: v.intersect([UserUserIdSchema, v.pipe(v.any(), v.description('The ARN for the user.'))]),
  FirstName: v.optional(
    v.intersect([
      UserFirstNameSchema,
      v.pipe(v.any(), v.description('The first name for the user.')),
    ]),
  ),
  LastName: v.optional(
    v.intersect([
      UserLastNameSchema,
      v.pipe(v.any(), v.description('The last name for the user.')),
    ]),
  ),
  Email: v.optional(
    v.intersect([EmailSchema, v.pipe(v.any(), v.description('The email address for the user.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, user-specified identifier for this request that ensures idempotency. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the user.'))]),
  ),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteAddressBookResponseSchema = v.partial(v.object({}))

export type DeleteAddressBookResponse = v.InferOutput<typeof DeleteAddressBookResponseSchema>

export const DeleteAddressBookRequestSchema = v.object({
  AddressBookArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the address book to delete.')),
  ]),
})

export type DeleteAddressBookRequest = v.InferOutput<typeof DeleteAddressBookRequestSchema>

export const DeleteBusinessReportScheduleResponseSchema = v.partial(v.object({}))

export type DeleteBusinessReportScheduleResponse = v.InferOutput<
  typeof DeleteBusinessReportScheduleResponseSchema
>

export const DeleteBusinessReportScheduleRequestSchema = v.object({
  ScheduleArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
  ]),
})

export type DeleteBusinessReportScheduleRequest = v.InferOutput<
  typeof DeleteBusinessReportScheduleRequestSchema
>

export const DeleteConferenceProviderResponseSchema = v.partial(v.object({}))

export type DeleteConferenceProviderResponse = v.InferOutput<
  typeof DeleteConferenceProviderResponseSchema
>

export const DeleteConferenceProviderRequestSchema = v.object({
  ConferenceProviderArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the conference provider.')),
  ]),
})

export type DeleteConferenceProviderRequest = v.InferOutput<
  typeof DeleteConferenceProviderRequestSchema
>

export const DeleteContactResponseSchema = v.partial(v.object({}))

export type DeleteContactResponse = v.InferOutput<typeof DeleteContactResponseSchema>

export const DeleteContactRequestSchema = v.object({
  ContactArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact to delete.')),
  ]),
})

export type DeleteContactRequest = v.InferOutput<typeof DeleteContactRequestSchema>

export const DeleteDeviceResponseSchema = v.partial(v.object({}))

export type DeleteDeviceResponse = v.InferOutput<typeof DeleteDeviceResponseSchema>

export const DeleteDeviceRequestSchema = v.object({
  DeviceArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the device for which to request details.')),
  ]),
})

export type DeleteDeviceRequest = v.InferOutput<typeof DeleteDeviceRequestSchema>

export const DeleteDeviceUsageDataResponseSchema = v.partial(v.object({}))

export type DeleteDeviceUsageDataResponse = v.InferOutput<
  typeof DeleteDeviceUsageDataResponseSchema
>

export const DeviceUsageTypeSchema = v.literal('VOICE')

export type DeviceUsageType = v.InferOutput<typeof DeviceUsageTypeSchema>

export const DeleteDeviceUsageDataRequestSchema = v.object({
  DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
  DeviceUsageType: v.intersect([
    DeviceUsageTypeSchema,
    v.pipe(v.any(), v.description('The type of usage data to delete.')),
  ]),
})

export type DeleteDeviceUsageDataRequest = v.InferOutput<typeof DeleteDeviceUsageDataRequestSchema>

export const DeleteGatewayGroupResponseSchema = v.partial(v.object({}))

export type DeleteGatewayGroupResponse = v.InferOutput<typeof DeleteGatewayGroupResponseSchema>

export const DeleteGatewayGroupRequestSchema = v.object({
  GatewayGroupArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the gateway group to delete.')),
  ]),
})

export type DeleteGatewayGroupRequest = v.InferOutput<typeof DeleteGatewayGroupRequestSchema>

export const ResourceAssociatedExceptionSchema = v.any()

export type ResourceAssociatedException = v.InferOutput<typeof ResourceAssociatedExceptionSchema>

export const DeleteNetworkProfileResponseSchema = v.partial(v.object({}))

export type DeleteNetworkProfileResponse = v.InferOutput<typeof DeleteNetworkProfileResponseSchema>

export const DeleteNetworkProfileRequestSchema = v.object({
  NetworkProfileArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
  ]),
})

export type DeleteNetworkProfileRequest = v.InferOutput<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProfileResponseSchema = v.partial(v.object({}))

export type DeleteProfileResponse = v.InferOutput<typeof DeleteProfileResponseSchema>

export const DeleteProfileRequestSchema = v.partial(
  v.object({
    ProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the room profile to delete. Required.')),
    ]),
  }),
)

export type DeleteProfileRequest = v.InferOutput<typeof DeleteProfileRequestSchema>

export const DeleteRoomResponseSchema = v.partial(v.object({}))

export type DeleteRoomResponse = v.InferOutput<typeof DeleteRoomResponseSchema>

export const DeleteRoomRequestSchema = v.partial(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the room to delete. Required.')),
    ]),
  }),
)

export type DeleteRoomRequest = v.InferOutput<typeof DeleteRoomRequestSchema>

export const DeleteRoomSkillParameterResponseSchema = v.partial(v.object({}))

export type DeleteRoomSkillParameterResponse = v.InferOutput<
  typeof DeleteRoomSkillParameterResponseSchema
>

export const RoomSkillParameterKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type RoomSkillParameterKey = v.InferOutput<typeof RoomSkillParameterKeySchema>

export const DeleteRoomSkillParameterRequestSchema = v.object({
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room from which to remove the room skill parameter details.'),
      ),
    ]),
  ),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the skill from which to remove the room skill parameter details.'),
    ),
  ]),
  ParameterKey: v.intersect([
    RoomSkillParameterKeySchema,
    v.pipe(v.any(), v.description('The room skill parameter key for which to remove details.')),
  ]),
})

export type DeleteRoomSkillParameterRequest = v.InferOutput<
  typeof DeleteRoomSkillParameterRequestSchema
>

export const DeleteSkillAuthorizationResponseSchema = v.partial(v.object({}))

export type DeleteSkillAuthorizationResponse = v.InferOutput<
  typeof DeleteSkillAuthorizationResponseSchema
>

export const DeleteSkillAuthorizationRequestSchema = v.object({
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of a skill.')),
  ]),
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The room that the skill is authorized for.')),
    ]),
  ),
})

export type DeleteSkillAuthorizationRequest = v.InferOutput<
  typeof DeleteSkillAuthorizationRequestSchema
>

export const DeleteSkillGroupResponseSchema = v.partial(v.object({}))

export type DeleteSkillGroupResponse = v.InferOutput<typeof DeleteSkillGroupResponseSchema>

export const DeleteSkillGroupRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the skill group to delete. Required.')),
    ]),
  }),
)

export type DeleteSkillGroupRequest = v.InferOutput<typeof DeleteSkillGroupRequestSchema>

export const DeleteUserResponseSchema = v.partial(v.object({}))

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const EnrollmentIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type EnrollmentId = v.InferOutput<typeof EnrollmentIdSchema>

export const DeleteUserRequestSchema = v.object({
  UserArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the user to delete in the organization. Required.'),
      ),
    ]),
  ),
  EnrollmentId: v.intersect([
    EnrollmentIdSchema,
    v.pipe(
      v.any(),
      v.description("The ARN of the user's enrollment in the organization. Required."),
    ),
  ]),
})

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DisassociateContactFromAddressBookResponseSchema = v.partial(v.object({}))

export type DisassociateContactFromAddressBookResponse = v.InferOutput<
  typeof DisassociateContactFromAddressBookResponseSchema
>

export const DisassociateContactFromAddressBookRequestSchema = v.object({
  ContactArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact to disassociate from an address book.')),
  ]),
  AddressBookArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the address from which to disassociate the contact.'),
    ),
  ]),
})

export type DisassociateContactFromAddressBookRequest = v.InferOutput<
  typeof DisassociateContactFromAddressBookRequestSchema
>

export const DisassociateDeviceFromRoomResponseSchema = v.partial(v.object({}))

export type DisassociateDeviceFromRoomResponse = v.InferOutput<
  typeof DisassociateDeviceFromRoomResponseSchema
>

export const DisassociateDeviceFromRoomRequestSchema = v.partial(
  v.object({
    DeviceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the device to disassociate from a room. Required.'),
      ),
    ]),
  }),
)

export type DisassociateDeviceFromRoomRequest = v.InferOutput<
  typeof DisassociateDeviceFromRoomRequestSchema
>

export const DisassociateSkillFromSkillGroupResponseSchema = v.partial(v.object({}))

export type DisassociateSkillFromSkillGroupResponse = v.InferOutput<
  typeof DisassociateSkillFromSkillGroupResponseSchema
>

export const DisassociateSkillFromSkillGroupRequestSchema = v.object({
  SkillGroupArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique identifier of a skill. Required.')),
    ]),
  ),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The ARN of a skill group to associate to a skill.')),
  ]),
})

export type DisassociateSkillFromSkillGroupRequest = v.InferOutput<
  typeof DisassociateSkillFromSkillGroupRequestSchema
>

export const DisassociateSkillFromUsersResponseSchema = v.partial(v.object({}))

export type DisassociateSkillFromUsersResponse = v.InferOutput<
  typeof DisassociateSkillFromUsersResponseSchema
>

export const DisassociateSkillFromUsersRequestSchema = v.object({
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(
      v.any(),
      v.description(' The private skill ID you want to make unavailable for enrolled users.'),
    ),
  ]),
})

export type DisassociateSkillFromUsersRequest = v.InferOutput<
  typeof DisassociateSkillFromUsersRequestSchema
>

export const DisassociateSkillGroupFromRoomResponseSchema = v.partial(v.object({}))

export type DisassociateSkillGroupFromRoomResponse = v.InferOutput<
  typeof DisassociateSkillGroupFromRoomResponseSchema
>

export const DisassociateSkillGroupFromRoomRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the skill group to disassociate from a room. Required.'),
      ),
    ]),
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the room from which the skill group is to be disassociated. Required.',
        ),
      ),
    ]),
  }),
)

export type DisassociateSkillGroupFromRoomRequest = v.InferOutput<
  typeof DisassociateSkillGroupFromRoomRequestSchema
>

export const ForgetSmartHomeAppliancesResponseSchema = v.partial(v.object({}))

export type ForgetSmartHomeAppliancesResponse = v.InferOutput<
  typeof ForgetSmartHomeAppliancesResponseSchema
>

export const ForgetSmartHomeAppliancesRequestSchema = v.object({
  RoomArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The room that the appliances are associated with.')),
  ]),
})

export type ForgetSmartHomeAppliancesRequest = v.InferOutput<
  typeof ForgetSmartHomeAppliancesRequestSchema
>

export const AddressBookSchema = v.pipe(
  v.partial(
    v.object({
      AddressBookArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the address book.')),
      ]),
      Name: v.intersect([
        AddressBookNameSchema,
        v.pipe(v.any(), v.description('The name of the address book.')),
      ]),
      Description: v.intersect([
        AddressBookDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the address book.')),
      ]),
    }),
  ),
  v.description('An address book with attributes.'),
)

export type AddressBook = v.InferOutput<typeof AddressBookSchema>

export const GetAddressBookResponseSchema = v.partial(
  v.object({
    AddressBook: v.intersect([
      AddressBookSchema,
      v.pipe(v.any(), v.description('The details of the requested address book.')),
    ]),
  }),
)

export type GetAddressBookResponse = v.InferOutput<typeof GetAddressBookResponseSchema>

export const GetAddressBookRequestSchema = v.object({
  AddressBookArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the address book for which to request details.')),
  ]),
})

export type GetAddressBookRequest = v.InferOutput<typeof GetAddressBookRequestSchema>

export const ConferencePreferenceSchema = v.pipe(
  v.partial(
    v.object({
      DefaultConferenceProviderArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the default conference provider.')),
      ]),
    }),
  ),
  v.description(
    'The default conference provider that is used if no other scheduled meetings are detected.',
  ),
)

export type ConferencePreference = v.InferOutput<typeof ConferencePreferenceSchema>

export const GetConferencePreferenceResponseSchema = v.partial(
  v.object({
    Preference: v.intersect([
      ConferencePreferenceSchema,
      v.pipe(v.any(), v.description('The conference preference.')),
    ]),
  }),
)

export type GetConferencePreferenceResponse = v.InferOutput<
  typeof GetConferencePreferenceResponseSchema
>

export const GetConferencePreferenceRequestSchema = v.partial(v.object({}))

export type GetConferencePreferenceRequest = v.InferOutput<
  typeof GetConferencePreferenceRequestSchema
>

export const ConferenceProviderSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created conference provider.')),
      ]),
      Name: v.intersect([
        ConferenceProviderNameSchema,
        v.pipe(v.any(), v.description('The name of the conference provider.')),
      ]),
      Type: v.intersect([
        ConferenceProviderTypeSchema,
        v.pipe(v.any(), v.description('The type of conference providers.')),
      ]),
      IPDialIn: v.intersect([
        IPDialInSchema,
        v.pipe(v.any(), v.description('The IP endpoint and protocol for calling.')),
      ]),
      PSTNDialIn: v.intersect([
        PSTNDialInSchema,
        v.pipe(v.any(), v.description('The information for PSTN conferencing.')),
      ]),
      MeetingSetting: v.intersect([
        MeetingSettingSchema,
        v.pipe(v.any(), v.description('The meeting settings for the conference provider.')),
      ]),
    }),
  ),
  v.description(
    'An entity that provides a conferencing solution. Alexa for Business acts as the voice interface and mediator that connects users to their preferred conference provider. Examples of conference providers include Amazon Chime, Zoom, Cisco, and Polycom. ',
  ),
)

export type ConferenceProvider = v.InferOutput<typeof ConferenceProviderSchema>

export const GetConferenceProviderResponseSchema = v.partial(
  v.object({
    ConferenceProvider: v.intersect([
      ConferenceProviderSchema,
      v.pipe(v.any(), v.description('The conference provider.')),
    ]),
  }),
)

export type GetConferenceProviderResponse = v.InferOutput<
  typeof GetConferenceProviderResponseSchema
>

export const GetConferenceProviderRequestSchema = v.object({
  ConferenceProviderArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the newly created conference provider.')),
  ]),
})

export type GetConferenceProviderRequest = v.InferOutput<typeof GetConferenceProviderRequestSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      ContactArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the contact.')),
      ]),
      DisplayName: v.intersect([
        ContactNameSchema,
        v.pipe(v.any(), v.description('The name of the contact to display on the console.')),
      ]),
      FirstName: v.intersect([
        ContactNameSchema,
        v.pipe(
          v.any(),
          v.description('The first name of the contact, used to call the contact on the device.'),
        ),
      ]),
      LastName: v.intersect([
        ContactNameSchema,
        v.pipe(
          v.any(),
          v.description('The last name of the contact, used to call the contact on the device.'),
        ),
      ]),
      PhoneNumber: v.intersect([
        RawPhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
          ),
        ),
      ]),
      PhoneNumbers: v.intersect([
        PhoneNumberListSchema,
        v.pipe(v.any(), v.description('The list of phone numbers for the contact.')),
      ]),
      SipAddresses: v.intersect([
        SipAddressListSchema,
        v.pipe(v.any(), v.description('The list of SIP addresses for the contact.')),
      ]),
    }),
  ),
  v.description('A contact with attributes.'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const GetContactResponseSchema = v.partial(
  v.object({
    Contact: v.intersect([
      ContactSchema,
      v.pipe(v.any(), v.description('The details of the requested contact.')),
    ]),
  }),
)

export type GetContactResponse = v.InferOutput<typeof GetContactResponseSchema>

export const GetContactRequestSchema = v.object({
  ContactArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact for which to request details.')),
  ]),
})

export type GetContactRequest = v.InferOutput<typeof GetContactRequestSchema>

export const DeviceSerialNumberSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,200}/))

export type DeviceSerialNumber = v.InferOutput<typeof DeviceSerialNumberSchema>

export const DeviceTypeSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,200}/))

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const SoftwareVersionSchema = v.string()

export type SoftwareVersion = v.InferOutput<typeof SoftwareVersionSchema>

export const MacAddressSchema = v.string()

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const DeviceStatusSchema = v.picklist([
  'READY',
  'PENDING',
  'WAS_OFFLINE',
  'DEREGISTERED',
  'FAILED',
])

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const FeatureSchema = v.picklist([
  'BLUETOOTH',
  'VOLUME',
  'NOTIFICATIONS',
  'LISTS',
  'SKILLS',
  'NETWORK_PROFILE',
  'SETTINGS',
  'ALL',
])

export type Feature = v.InferOutput<typeof FeatureSchema>

export const DeviceStatusDetailCodeSchema = v.picklist([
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
])

export type DeviceStatusDetailCode = v.InferOutput<typeof DeviceStatusDetailCodeSchema>

export const DeviceStatusDetailSchema = v.pipe(
  v.partial(
    v.object({
      Feature: v.intersect([
        FeatureSchema,
        v.pipe(v.any(), v.description('The list of available features on the device.')),
      ]),
      Code: v.intersect([
        DeviceStatusDetailCodeSchema,
        v.pipe(v.any(), v.description('The device status detail code.')),
      ]),
    }),
  ),
  v.description('Details of a device’s status.'),
)

export type DeviceStatusDetail = v.InferOutput<typeof DeviceStatusDetailSchema>

export const DeviceStatusDetailsSchema = v.array(DeviceStatusDetailSchema)

export type DeviceStatusDetails = v.InferOutput<typeof DeviceStatusDetailsSchema>

export const ConnectionStatusSchema = v.picklist(['ONLINE', 'OFFLINE'])

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionStatusUpdatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ConnectionStatusUpdatedTime = v.InferOutput<typeof ConnectionStatusUpdatedTimeSchema>

export const DeviceStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      DeviceStatusDetails: v.intersect([
        DeviceStatusDetailsSchema,
        v.pipe(v.any(), v.description('One or more device status detail descriptions.')),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest available information about the connection status of a device. ',
          ),
        ),
      ]),
      ConnectionStatusUpdatedTime: v.intersect([
        ConnectionStatusUpdatedTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time (in epoch) when the device connection status changed.'),
        ),
      ]),
    }),
  ),
  v.description("Detailed information about a device's status."),
)

export type DeviceStatusInfo = v.InferOutput<typeof DeviceStatusInfoSchema>

export const CertificateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CertificateTime = v.InferOutput<typeof CertificateTimeSchema>

export const DeviceNetworkProfileInfoSchema = v.pipe(
  v.partial(
    v.object({
      NetworkProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
      ]),
      CertificateArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate associated with a device.')),
      ]),
      CertificateExpirationTime: v.intersect([
        CertificateTimeSchema,
        v.pipe(v.any(), v.description('The time (in epoch) when the certificate expires.')),
      ]),
    }),
  ),
  v.description("Detailed information about a device's network profile."),
)

export type DeviceNetworkProfileInfo = v.InferOutput<typeof DeviceNetworkProfileInfoSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a device.'))]),
      DeviceSerialNumber: v.intersect([
        DeviceSerialNumberSchema,
        v.pipe(v.any(), v.description('The serial number of a device.')),
      ]),
      DeviceType: v.intersect([
        DeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of a device.')),
      ]),
      DeviceName: v.intersect([
        DeviceNameSchema,
        v.pipe(v.any(), v.description('The name of a device.')),
      ]),
      SoftwareVersion: v.intersect([
        SoftwareVersionSchema,
        v.pipe(v.any(), v.description('The software version of a device.')),
      ]),
      MacAddress: v.intersect([
        MacAddressSchema,
        v.pipe(v.any(), v.description('The MAC address of a device.')),
      ]),
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The room ARN of a device.')),
      ]),
      DeviceStatus: v.intersect([
        DeviceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a device. If the status is not READY, check the DeviceStatusInfo value for details.',
          ),
        ),
      ]),
      DeviceStatusInfo: v.intersect([
        DeviceStatusInfoSchema,
        v.pipe(v.any(), v.description("Detailed information about a device's status.")),
      ]),
      NetworkProfileInfo: v.intersect([
        DeviceNetworkProfileInfoSchema,
        v.pipe(v.any(), v.description("Detailed information about a device's network profile.")),
      ]),
    }),
  ),
  v.description('A device with attributes.'),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const GetDeviceResponseSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(v.any(), v.description('The details of the device requested. Required.')),
    ]),
  }),
)

export type GetDeviceResponse = v.InferOutput<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = v.partial(
  v.object({
    DeviceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the device for which to request details. Required.'),
      ),
    ]),
  }),
)

export type GetDeviceRequest = v.InferOutput<typeof GetDeviceRequestSchema>

export const GatewayNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type GatewayName = v.InferOutput<typeof GatewayNameSchema>

export const GatewayDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(200),
)

export type GatewayDescription = v.InferOutput<typeof GatewayDescriptionSchema>

export const GatewayVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type GatewayVersion = v.InferOutput<typeof GatewayVersionSchema>

export const GatewaySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the gateway.'))]),
      Name: v.intersect([
        GatewayNameSchema,
        v.pipe(v.any(), v.description('The name of the gateway.')),
      ]),
      Description: v.intersect([
        GatewayDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the gateway.')),
      ]),
      GatewayGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the gateway group that the gateway is associated to.'),
        ),
      ]),
      SoftwareVersion: v.intersect([
        GatewayVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details of the gateway. '),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const GetGatewayResponseSchema = v.partial(
  v.object({
    Gateway: v.intersect([
      GatewaySchema,
      v.pipe(v.any(), v.description('The details of the gateway.')),
    ]),
  }),
)

export type GetGatewayResponse = v.InferOutput<typeof GetGatewayResponseSchema>

export const GetGatewayRequestSchema = v.object({
  GatewayArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the gateway to get.')),
  ]),
})

export type GetGatewayRequest = v.InferOutput<typeof GetGatewayRequestSchema>

export const GatewayGroupSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway group.')),
      ]),
      Name: v.intersect([
        GatewayGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the gateway group.')),
      ]),
      Description: v.intersect([
        GatewayGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the gateway group.')),
      ]),
    }),
  ),
  v.description('The details of the gateway group.'),
)

export type GatewayGroup = v.InferOutput<typeof GatewayGroupSchema>

export const GetGatewayGroupResponseSchema = v.partial(
  v.object({ GatewayGroup: GatewayGroupSchema }),
)

export type GetGatewayGroupResponse = v.InferOutput<typeof GetGatewayGroupResponseSchema>

export const GetGatewayGroupRequestSchema = v.object({
  GatewayGroupArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the gateway group to get.')),
  ]),
})

export type GetGatewayGroupRequest = v.InferOutput<typeof GetGatewayGroupRequestSchema>

export const OrganizationNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type OrganizationName = v.InferOutput<typeof OrganizationNameSchema>

export const ShortSkillIdListSchema = v.pipe(v.array(SkillIdSchema), v.minLength(0), v.maxLength(3))

export type ShortSkillIdList = v.InferOutput<typeof ShortSkillIdListSchema>

export const GetInvitationConfigurationResponseSchema = v.partial(
  v.object({
    OrganizationName: v.intersect([
      OrganizationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the organization sending the enrollment invite to a user.'),
      ),
    ]),
    ContactEmail: v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email ID of the organization or individual contact that the enrolled user can use. ',
        ),
      ),
    ]),
    PrivateSkillIds: v.intersect([
      ShortSkillIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
        ),
      ),
    ]),
  }),
)

export type GetInvitationConfigurationResponse = v.InferOutput<
  typeof GetInvitationConfigurationResponseSchema
>

export const GetInvitationConfigurationRequestSchema = v.partial(v.object({}))

export type GetInvitationConfigurationRequest = v.InferOutput<
  typeof GetInvitationConfigurationRequestSchema
>

export const NetworkProfileSchema = v.pipe(
  v.partial(
    v.object({
      NetworkProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
      ]),
      NetworkProfileName: v.intersect([
        NetworkProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the network profile associated with a device.')),
      ]),
      Description: v.intersect([
        NetworkProfileDescriptionSchema,
        v.pipe(v.any(), v.description("Detailed information about a device's network profile.")),
      ]),
      Ssid: v.intersect([
        NetworkSsidSchema,
        v.pipe(v.any(), v.description('The SSID of the Wi-Fi network.')),
      ]),
      SecurityType: v.intersect([
        NetworkSecurityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
          ),
        ),
      ]),
      EapMethod: v.intersect([
        NetworkEapMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported. ',
          ),
        ),
      ]),
      CurrentPassword: v.intersect([
        CurrentWiFiPasswordSchema,
        v.pipe(v.any(), v.description('The current password of the Wi-Fi network.')),
      ]),
      NextPassword: v.intersect([
        NextWiFiPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
          ),
        ),
      ]),
      CertificateAuthorityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
          ),
        ),
      ]),
      TrustAnchors: v.intersect([
        TrustAnchorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The root certificates of your authentication server, which is installed on your devices and used to trust your authentication server during EAP negotiation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The network profile associated with a device.'),
)

export type NetworkProfile = v.InferOutput<typeof NetworkProfileSchema>

export const GetNetworkProfileResponseSchema = v.partial(
  v.object({
    NetworkProfile: v.intersect([
      NetworkProfileSchema,
      v.pipe(v.any(), v.description('The network profile associated with a device.')),
    ]),
  }),
)

export type GetNetworkProfileResponse = v.InferOutput<typeof GetNetworkProfileResponseSchema>

export const GetNetworkProfileRequestSchema = v.object({
  NetworkProfileArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
  ]),
})

export type GetNetworkProfileRequest = v.InferOutput<typeof GetNetworkProfileRequestSchema>

export const InvalidSecretsManagerResourceExceptionSchema = v.any()

export type InvalidSecretsManagerResourceException = v.InferOutput<
  typeof InvalidSecretsManagerResourceExceptionSchema
>

export const EndOfMeetingReminderSchema = v.pipe(
  v.partial(
    v.object({
      ReminderAtMinutes: v.intersect([
        EndOfMeetingReminderMinutesListSchema,
        v.pipe(
          v.any(),
          v.description('A range of 3 to 15 minutes that determines when the reminder begins.'),
        ),
      ]),
      ReminderType: v.intersect([
        EndOfMeetingReminderTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of sound that users hear during the end of meeting reminder. '),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether an end of meeting reminder is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  ),
)

export type EndOfMeetingReminder = v.InferOutput<typeof EndOfMeetingReminderSchema>

export const InstantBookingSchema = v.pipe(
  v.partial(
    v.object({
      DurationInMinutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa. ',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether instant booking is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  ),
)

export type InstantBooking = v.InferOutput<typeof InstantBookingSchema>

export const RequireCheckInSchema = v.pipe(
  v.partial(
    v.object({
      ReleaseAfterMinutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether require check in is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  ),
)

export type RequireCheckIn = v.InferOutput<typeof RequireCheckInSchema>

export const MeetingRoomConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RoomUtilizationMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether room utilization metrics are enabled or not.')),
      ]),
      EndOfMeetingReminder: v.intersect([
        EndOfMeetingReminderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          ),
        ),
      ]),
      InstantBooking: v.intersect([
        InstantBookingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to automatically book the room if available for a configured duration when joining a meeting with Alexa. ',
          ),
        ),
      ]),
      RequireCheckIn: v.intersect([
        RequireCheckInSchema,
        v.pipe(
          v.any(),
          v.description(
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into. This makes the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
          ),
        ),
      ]),
    }),
  ),
  v.description('Meeting room settings of a room profile.'),
)

export type MeetingRoomConfiguration = v.InferOutput<typeof MeetingRoomConfigurationSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of a room profile.')),
      ]),
      ProfileName: v.intersect([
        ProfileNameSchema,
        v.pipe(v.any(), v.description('The name of a room profile.')),
      ]),
      IsDefault: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Retrieves if the profile is default or not.')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The address of a room profile.')),
      ]),
      Timezone: v.intersect([
        TimezoneSchema,
        v.pipe(v.any(), v.description('The time zone of a room profile.')),
      ]),
      DistanceUnit: v.intersect([
        DistanceUnitSchema,
        v.pipe(v.any(), v.description('The distance unit of a room profile.')),
      ]),
      TemperatureUnit: v.intersect([
        TemperatureUnitSchema,
        v.pipe(v.any(), v.description('The temperature unit of a room profile.')),
      ]),
      WakeWord: v.intersect([
        WakeWordSchema,
        v.pipe(v.any(), v.description('The wake word of a room profile.')),
      ]),
      Locale: v.intersect([
        DeviceLocaleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The locale of a room profile. (This is currently available only to a limited preview audience.)',
          ),
        ),
      ]),
      SetupModeDisabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('The setup mode of a room profile.')),
      ]),
      MaxVolumeLimit: v.intersect([
        MaxVolumeLimitSchema,
        v.pipe(v.any(), v.description('The max volume limit of a room profile.')),
      ]),
      PSTNEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('The PSTN setting of a room profile.')),
      ]),
      DataRetentionOptIn: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether data retention of the profile is enabled.')),
      ]),
      AddressBookArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the address book.')),
      ]),
      MeetingRoomConfiguration: v.intersect([
        MeetingRoomConfigurationSchema,
        v.pipe(v.any(), v.description('Meeting room settings of a room profile.')),
      ]),
    }),
  ),
  v.description('A room profile with attributes.'),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const GetProfileResponseSchema = v.partial(
  v.object({
    Profile: v.intersect([
      ProfileSchema,
      v.pipe(v.any(), v.description('The details of the room profile requested. Required.')),
    ]),
  }),
)

export type GetProfileResponse = v.InferOutput<typeof GetProfileResponseSchema>

export const GetProfileRequestSchema = v.partial(
  v.object({
    ProfileArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room profile for which to request details. Required.'),
      ),
    ]),
  }),
)

export type GetProfileRequest = v.InferOutput<typeof GetProfileRequestSchema>

export const RoomSchema = v.pipe(
  v.partial(
    v.object({
      RoomArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a room.'))]),
      RoomName: v.intersect([
        RoomNameSchema,
        v.pipe(v.any(), v.description('The name of a room.')),
      ]),
      Description: v.intersect([
        RoomDescriptionSchema,
        v.pipe(v.any(), v.description('The description of a room.')),
      ]),
      ProviderCalendarId: v.intersect([
        ProviderCalendarIdSchema,
        v.pipe(v.any(), v.description('The provider calendar ARN of a room.')),
      ]),
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The profile ARN of a room.')),
      ]),
    }),
  ),
  v.description('A room with attributes.'),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const GetRoomResponseSchema = v.partial(
  v.object({
    Room: v.intersect([
      RoomSchema,
      v.pipe(v.any(), v.description('The details of the room requested.')),
    ]),
  }),
)

export type GetRoomResponse = v.InferOutput<typeof GetRoomResponseSchema>

export const GetRoomRequestSchema = v.partial(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the room for which to request details. Required.')),
    ]),
  }),
)

export type GetRoomRequest = v.InferOutput<typeof GetRoomRequestSchema>

export const RoomSkillParameterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type RoomSkillParameterValue = v.InferOutput<typeof RoomSkillParameterValueSchema>

export const RoomSkillParameterSchema = v.pipe(
  v.object({
    ParameterKey: v.intersect([
      RoomSkillParameterKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameter key of a room skill parameter. ParameterKey is an enumerated type that only takes “DEFAULT” or “SCOPE” as valid values.',
        ),
      ),
    ]),
    ParameterValue: v.intersect([
      RoomSkillParameterValueSchema,
      v.pipe(v.any(), v.description('The parameter value of a room skill parameter.')),
    ]),
  }),
  v.description('A skill parameter associated with a room.'),
)

export type RoomSkillParameter = v.InferOutput<typeof RoomSkillParameterSchema>

export const GetRoomSkillParameterResponseSchema = v.partial(
  v.object({
    RoomSkillParameter: v.intersect([
      RoomSkillParameterSchema,
      v.pipe(
        v.any(),
        v.description('The details of the room skill parameter requested. Required.'),
      ),
    ]),
  }),
)

export type GetRoomSkillParameterResponse = v.InferOutput<
  typeof GetRoomSkillParameterResponseSchema
>

export const GetRoomSkillParameterRequestSchema = v.object({
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room from which to get the room skill parameter details. '),
      ),
    ]),
  ),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the skill from which to get the room skill parameter details. Required.',
      ),
    ),
  ]),
  ParameterKey: v.intersect([
    RoomSkillParameterKeySchema,
    v.pipe(
      v.any(),
      v.description('The room skill parameter key for which to get details. Required.'),
    ),
  ]),
})

export type GetRoomSkillParameterRequest = v.InferOutput<typeof GetRoomSkillParameterRequestSchema>

export const SkillGroupSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of a skill group.')),
      ]),
      SkillGroupName: v.intersect([
        SkillGroupNameSchema,
        v.pipe(v.any(), v.description('The name of a skill group.')),
      ]),
      Description: v.intersect([
        SkillGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The description of a skill group.')),
      ]),
    }),
  ),
  v.description('A skill group with attributes.'),
)

export type SkillGroup = v.InferOutput<typeof SkillGroupSchema>

export const GetSkillGroupResponseSchema = v.partial(
  v.object({
    SkillGroup: v.intersect([
      SkillGroupSchema,
      v.pipe(v.any(), v.description('The details of the skill group requested. Required.')),
    ]),
  }),
)

export type GetSkillGroupResponse = v.InferOutput<typeof GetSkillGroupResponseSchema>

export const GetSkillGroupRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the skill group for which to get details. Required.'),
      ),
    ]),
  }),
)

export type GetSkillGroupRequest = v.InferOutput<typeof GetSkillGroupRequestSchema>

export const BusinessReportStatusSchema = v.picklist(['RUNNING', 'SUCCEEDED', 'FAILED'])

export type BusinessReportStatus = v.InferOutput<typeof BusinessReportStatusSchema>

export const BusinessReportFailureCodeSchema = v.picklist([
  'ACCESS_DENIED',
  'NO_SUCH_BUCKET',
  'INTERNAL_FAILURE',
])

export type BusinessReportFailureCode = v.InferOutput<typeof BusinessReportFailureCodeSchema>

export const BusinessReportS3PathSchema = v.string()

export type BusinessReportS3Path = v.InferOutput<typeof BusinessReportS3PathSchema>

export const BusinessReportS3LocationSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        BusinessReportS3PathSchema,
        v.pipe(v.any(), v.description('The path of the business report.')),
      ]),
      BucketName: v.intersect([
        CustomerS3BucketNameSchema,
        v.pipe(v.any(), v.description('The S3 bucket name of the output reports.')),
      ]),
    }),
  ),
  v.description('The S3 location of the output reports.'),
)

export type BusinessReportS3Location = v.InferOutput<typeof BusinessReportS3LocationSchema>

export const BusinessReportDeliveryTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type BusinessReportDeliveryTime = v.InferOutput<typeof BusinessReportDeliveryTimeSchema>

export const BusinessReportDownloadUrlSchema = v.string()

export type BusinessReportDownloadUrl = v.InferOutput<typeof BusinessReportDownloadUrlSchema>

export const BusinessReportSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        BusinessReportStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the report generation execution (RUNNING, SUCCEEDED, or FAILED).',
          ),
        ),
      ]),
      FailureCode: v.intersect([
        BusinessReportFailureCodeSchema,
        v.pipe(v.any(), v.description('The failure code.')),
      ]),
      S3Location: v.intersect([
        BusinessReportS3LocationSchema,
        v.pipe(v.any(), v.description('The S3 location of the output reports.')),
      ]),
      DeliveryTime: v.intersect([
        BusinessReportDeliveryTimeSchema,
        v.pipe(v.any(), v.description('The time of report delivery.')),
      ]),
      DownloadUrl: v.intersect([
        BusinessReportDownloadUrlSchema,
        v.pipe(v.any(), v.description('The download link where a user can download the report.')),
      ]),
    }),
  ),
  v.description('Usage report with specified parameters.'),
)

export type BusinessReport = v.InferOutput<typeof BusinessReportSchema>

export const BusinessReportScheduleSchema = v.pipe(
  v.partial(
    v.object({
      ScheduleArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
      ]),
      ScheduleName: v.intersect([
        BusinessReportScheduleNameSchema,
        v.pipe(v.any(), v.description('The name identifier of the schedule.')),
      ]),
      S3BucketName: v.intersect([
        CustomerS3BucketNameSchema,
        v.pipe(v.any(), v.description('The S3 bucket name of the output reports.')),
      ]),
      S3KeyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(v.any(), v.description('The S3 key where the report is delivered.')),
      ]),
      Format: v.intersect([
        BusinessReportFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the generated report (individual CSV files or zipped files of individual files).',
          ),
        ),
      ]),
      ContentRange: v.intersect([
        BusinessReportContentRangeSchema,
        v.pipe(v.any(), v.description('The content range of the reports.')),
      ]),
      Recurrence: v.intersect([
        BusinessReportRecurrenceSchema,
        v.pipe(v.any(), v.description('The recurrence of the reports.')),
      ]),
      LastBusinessReport: v.intersect([
        BusinessReportSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the last business report delivery for a specified time interval.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The schedule of the usage report.'),
)

export type BusinessReportSchedule = v.InferOutput<typeof BusinessReportScheduleSchema>

export const BusinessReportScheduleListSchema = v.array(BusinessReportScheduleSchema)

export type BusinessReportScheduleList = v.InferOutput<typeof BusinessReportScheduleListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1100))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListBusinessReportSchedulesResponseSchema = v.partial(
  v.object({
    BusinessReportSchedules: v.intersect([
      BusinessReportScheduleListSchema,
      v.pipe(v.any(), v.description('The schedule of the reports.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token used to list the remaining schedules from the previous API call.'),
      ),
    ]),
  }),
)

export type ListBusinessReportSchedulesResponse = v.InferOutput<
  typeof ListBusinessReportSchedulesResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBusinessReportSchedulesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token used to list the remaining schedules from the previous API call.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of schedules listed in the call.')),
    ]),
  }),
)

export type ListBusinessReportSchedulesRequest = v.InferOutput<
  typeof ListBusinessReportSchedulesRequestSchema
>

export const ConferenceProvidersListSchema = v.array(ConferenceProviderSchema)

export type ConferenceProvidersList = v.InferOutput<typeof ConferenceProvidersListSchema>

export const ListConferenceProvidersResponseSchema = v.partial(
  v.object({
    ConferenceProviders: v.intersect([
      ConferenceProvidersListSchema,
      v.pipe(v.any(), v.description('The conference providers.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  }),
)

export type ListConferenceProvidersResponse = v.InferOutput<
  typeof ListConferenceProvidersResponseSchema
>

export const ListConferenceProvidersRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of conference providers to be returned, per paginated calls.',
        ),
      ),
    ]),
  }),
)

export type ListConferenceProvidersRequest = v.InferOutput<
  typeof ListConferenceProvidersRequestSchema
>

export const DeviceEventTypeSchema = v.picklist(['CONNECTION_STATUS', 'DEVICE_STATUS'])

export type DeviceEventType = v.InferOutput<typeof DeviceEventTypeSchema>

export const DeviceEventValueSchema = v.string()

export type DeviceEventValue = v.InferOutput<typeof DeviceEventValueSchema>

export const DeviceEventTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeviceEventTime = v.InferOutput<typeof DeviceEventTimeSchema>

export const DeviceEventSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        DeviceEventTypeSchema,
        v.pipe(v.any(), v.description('The type of device event.')),
      ]),
      Value: v.intersect([
        DeviceEventValueSchema,
        v.pipe(v.any(), v.description('The value of the event.')),
      ]),
      Timestamp: v.intersect([
        DeviceEventTimeSchema,
        v.pipe(v.any(), v.description('The time (in epoch) when the event occurred. ')),
      ]),
    }),
  ),
  v.description('The list of device events.'),
)

export type DeviceEvent = v.InferOutput<typeof DeviceEventSchema>

export const DeviceEventListSchema = v.array(DeviceEventSchema)

export type DeviceEventList = v.InferOutput<typeof DeviceEventListSchema>

export const ListDeviceEventsResponseSchema = v.partial(
  v.object({
    DeviceEvents: v.intersect([
      DeviceEventListSchema,
      v.pipe(v.any(), v.description('The device events requested for the device ARN.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
  }),
)

export type ListDeviceEventsResponse = v.InferOutput<typeof ListDeviceEventsResponseSchema>

export const ListDeviceEventsRequestSchema = v.object({
  DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a device.'))]),
  EventType: v.optional(
    v.intersect([
      DeviceEventTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults. When the end of results is reached, the response has a value of null.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. The default value is 50. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
        ),
      ),
    ]),
  ),
})

export type ListDeviceEventsRequest = v.InferOutput<typeof ListDeviceEventsRequestSchema>

export const GatewayGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway group.')),
      ]),
      Name: v.intersect([
        GatewayGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the gateway group.')),
      ]),
      Description: v.intersect([
        GatewayGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the gateway group.')),
      ]),
    }),
  ),
  v.description('The summary of a gateway group.'),
)

export type GatewayGroupSummary = v.InferOutput<typeof GatewayGroupSummarySchema>

export const GatewayGroupSummariesSchema = v.array(GatewayGroupSummarySchema)

export type GatewayGroupSummaries = v.InferOutput<typeof GatewayGroupSummariesSchema>

export const ListGatewayGroupsResponseSchema = v.partial(
  v.object({
    GatewayGroups: v.intersect([
      GatewayGroupSummariesSchema,
      v.pipe(v.any(), v.description('The gateway groups in the list.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to paginate though multiple pages of gateway group summaries.',
        ),
      ),
    ]),
  }),
)

export type ListGatewayGroupsResponse = v.InferOutput<typeof ListGatewayGroupsResponseSchema>

export const ListGatewayGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to paginate though multiple pages of gateway group summaries.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of gateway group summaries to return. The default is 50.',
        ),
      ),
    ]),
  }),
)

export type ListGatewayGroupsRequest = v.InferOutput<typeof ListGatewayGroupsRequestSchema>

export const GatewaySummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the gateway.'))]),
      Name: v.intersect([
        GatewayNameSchema,
        v.pipe(v.any(), v.description('The name of the gateway.')),
      ]),
      Description: v.intersect([
        GatewayDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the gateway.')),
      ]),
      GatewayGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the gateway group that the gateway is associated to.'),
        ),
      ]),
      SoftwareVersion: v.intersect([
        GatewayVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The summary of a gateway.'),
)

export type GatewaySummary = v.InferOutput<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = v.array(GatewaySummarySchema)

export type GatewaySummaries = v.InferOutput<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = v.partial(
  v.object({
    Gateways: v.intersect([
      GatewaySummariesSchema,
      v.pipe(v.any(), v.description('The gateways in the list.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token used to paginate though multiple pages of gateway summaries.'),
      ),
    ]),
  }),
)

export type ListGatewaysResponse = v.InferOutput<typeof ListGatewaysResponseSchema>

export const ListGatewaysRequestSchema = v.partial(
  v.object({
    GatewayGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The gateway group ARN for which to list gateways.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token used to paginate though multiple pages of gateway summaries.'),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of gateway summaries to return. The default is 50.'),
      ),
    ]),
  }),
)

export type ListGatewaysRequest = v.InferOutput<typeof ListGatewaysRequestSchema>

export const SkillNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type SkillName = v.InferOutput<typeof SkillNameSchema>

export const Boolean2Schema = v.boolean()

export type Boolean2 = v.InferOutput<typeof Boolean2Schema>

export const EnablementTypeSchema = v.picklist(['ENABLED', 'PENDING'])

export type EnablementType = v.InferOutput<typeof EnablementTypeSchema>

export const SkillTypeSchema = v.picklist(['PUBLIC', 'PRIVATE'])

export type SkillType = v.InferOutput<typeof SkillTypeSchema>

export const SkillSummarySchema = v.pipe(
  v.partial(
    v.object({
      SkillId: v.intersect([
        SkillIdSchema,
        v.pipe(v.any(), v.description('The ARN of the skill summary.')),
      ]),
      SkillName: v.intersect([
        SkillNameSchema,
        v.pipe(v.any(), v.description('The name of the skill.')),
      ]),
      SupportsLinking: v.intersect([
        Boolean2Schema,
        v.pipe(v.any(), v.description('Linking support for a skill.')),
      ]),
      EnablementType: v.intersect([
        EnablementTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the skill is enabled under the user's account, or if it requires linking to be used.",
          ),
        ),
      ]),
      SkillType: v.intersect([
        SkillTypeSchema,
        v.pipe(
          v.any(),
          v.description('Whether the skill is publicly available or is a private skill.'),
        ),
      ]),
    }),
  ),
  v.description('The summary of skills.'),
)

export type SkillSummary = v.InferOutput<typeof SkillSummarySchema>

export const SkillSummaryListSchema = v.array(SkillSummarySchema)

export type SkillSummaryList = v.InferOutput<typeof SkillSummaryListSchema>

export const ListSkillsResponseSchema = v.partial(
  v.object({
    SkillSummaries: v.intersect([
      SkillSummaryListSchema,
      v.pipe(v.any(), v.description('The list of enabled skills requested. Required.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
  }),
)

export type ListSkillsResponse = v.InferOutput<typeof ListSkillsResponseSchema>

export const EnablementTypeFilterSchema = v.picklist(['ENABLED', 'PENDING'])

export type EnablementTypeFilter = v.InferOutput<typeof EnablementTypeFilterSchema>

export const SkillTypeFilterSchema = v.picklist(['PUBLIC', 'PRIVATE', 'ALL'])

export type SkillTypeFilter = v.InferOutput<typeof SkillTypeFilterSchema>

export const SkillListMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type SkillListMaxResults = v.InferOutput<typeof SkillListMaxResultsSchema>

export const ListSkillsRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the skill group for which to list enabled skills.'),
      ),
    ]),
    EnablementType: v.intersect([
      EnablementTypeFilterSchema,
      v.pipe(v.any(), v.description("Whether the skill is enabled under the user's account.")),
    ]),
    SkillType: v.intersect([
      SkillTypeFilterSchema,
      v.pipe(
        v.any(),
        v.description('Whether the skill is publicly available or is a private skill.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      SkillListMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
  }),
)

export type ListSkillsRequest = v.InferOutput<typeof ListSkillsRequestSchema>

export const CategoryIdSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CategoryId = v.InferOutput<typeof CategoryIdSchema>

export const CategoryNameSchema = v.string()

export type CategoryName = v.InferOutput<typeof CategoryNameSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      CategoryId: v.intersect([
        CategoryIdSchema,
        v.pipe(v.any(), v.description('The ID of the skill store category.')),
      ]),
      CategoryName: v.intersect([
        CategoryNameSchema,
        v.pipe(v.any(), v.description('The name of the skill store category.')),
      ]),
    }),
  ),
  v.description(
    'The skill store category that is shown. Alexa skills are assigned a specific skill category during creation, such as News, Social, and Sports.',
  ),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.array(CategorySchema)

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const ListSkillsStoreCategoriesResponseSchema = v.partial(
  v.object({
    CategoryList: v.intersect([
      CategoryListSchema,
      v.pipe(v.any(), v.description('The list of categories.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  }),
)

export type ListSkillsStoreCategoriesResponse = v.InferOutput<
  typeof ListSkillsStoreCategoriesResponseSchema
>

export const ListSkillsStoreCategoriesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of categories returned, per paginated calls.'),
      ),
    ]),
  }),
)

export type ListSkillsStoreCategoriesRequest = v.InferOutput<
  typeof ListSkillsStoreCategoriesRequestSchema
>

export const ShortDescriptionSchema = v.string()

export type ShortDescription = v.InferOutput<typeof ShortDescriptionSchema>

export const IconUrlSchema = v.string()

export type IconUrl = v.InferOutput<typeof IconUrlSchema>

export const UtteranceSchema = v.string()

export type Utterance = v.InferOutput<typeof UtteranceSchema>

export const SampleUtterancesSchema = v.array(UtteranceSchema)

export type SampleUtterances = v.InferOutput<typeof SampleUtterancesSchema>

export const ProductDescriptionSchema = v.string()

export type ProductDescription = v.InferOutput<typeof ProductDescriptionSchema>

export const InvocationPhraseSchema = v.string()

export type InvocationPhrase = v.InferOutput<typeof InvocationPhraseSchema>

export const ReleaseDateSchema = v.string()

export type ReleaseDate = v.InferOutput<typeof ReleaseDateSchema>

export const EndUserLicenseAgreementSchema = v.string()

export type EndUserLicenseAgreement = v.InferOutput<typeof EndUserLicenseAgreementSchema>

export const GenericKeywordSchema = v.string()

export type GenericKeyword = v.InferOutput<typeof GenericKeywordSchema>

export const GenericKeywordsSchema = v.array(GenericKeywordSchema)

export type GenericKeywords = v.InferOutput<typeof GenericKeywordsSchema>

export const BulletPointSchema = v.string()

export type BulletPoint = v.InferOutput<typeof BulletPointSchema>

export const BulletPointsSchema = v.array(BulletPointSchema)

export type BulletPoints = v.InferOutput<typeof BulletPointsSchema>

export const NewInThisVersionBulletPointsSchema = v.array(BulletPointSchema)

export type NewInThisVersionBulletPoints = v.InferOutput<typeof NewInThisVersionBulletPointsSchema>

export const SkillStoreTypeSchema = v.string()

export type SkillStoreType = v.InferOutput<typeof SkillStoreTypeSchema>

export const SkillTypesSchema = v.array(SkillStoreTypeSchema)

export type SkillTypes = v.InferOutput<typeof SkillTypesSchema>

export const ReviewValueSchema = v.string()

export type ReviewValue = v.InferOutput<typeof ReviewValueSchema>

export const ReviewsSchema = v.record(v.string(), ReviewValueSchema)

export type Reviews = v.InferOutput<typeof ReviewsSchema>

export const DeveloperNameSchema = v.string()

export type DeveloperName = v.InferOutput<typeof DeveloperNameSchema>

export const PrivacyPolicySchema = v.string()

export type PrivacyPolicy = v.InferOutput<typeof PrivacyPolicySchema>

export const UrlSchema = v.string()

export type Url = v.InferOutput<typeof UrlSchema>

export const DeveloperInfoSchema = v.pipe(
  v.partial(
    v.object({
      DeveloperName: v.intersect([
        DeveloperNameSchema,
        v.pipe(v.any(), v.description('The name of the developer.')),
      ]),
      PrivacyPolicy: v.intersect([
        PrivacyPolicySchema,
        v.pipe(v.any(), v.description('The URL of the privacy policy.')),
      ]),
      Email: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('The email of the developer.')),
      ]),
      Url: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('The website of the developer.')),
      ]),
    }),
  ),
  v.description('The details about the developer that published the skill.'),
)

export type DeveloperInfo = v.InferOutput<typeof DeveloperInfoSchema>

export const SkillDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ProductDescription: v.intersect([
        ProductDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the product.')),
      ]),
      InvocationPhrase: v.intersect([
        InvocationPhraseSchema,
        v.pipe(v.any(), v.description('The phrase used to trigger the skill.')),
      ]),
      ReleaseDate: v.intersect([
        ReleaseDateSchema,
        v.pipe(v.any(), v.description('The date when the skill was released.')),
      ]),
      EndUserLicenseAgreement: v.intersect([
        EndUserLicenseAgreementSchema,
        v.pipe(v.any(), v.description('The URL of the end user license agreement.')),
      ]),
      GenericKeywords: v.intersect([
        GenericKeywordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The generic keywords associated with the skill that can be used to find a skill.',
          ),
        ),
      ]),
      BulletPoints: v.intersect([
        BulletPointsSchema,
        v.pipe(
          v.any(),
          v.description('The details about what the skill supports organized as bullet points.'),
        ),
      ]),
      NewInThisVersionBulletPoints: v.intersect([
        NewInThisVersionBulletPointsSchema,
        v.pipe(v.any(), v.description('The updates added in bullet points.')),
      ]),
      SkillTypes: v.intersect([
        SkillTypesSchema,
        v.pipe(v.any(), v.description('The types of skills.')),
      ]),
      Reviews: v.intersect([
        ReviewsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>This member has been deprecated.</i> </p> <p>The list of reviews for the skill, including Key and Value pair.</p>',
          ),
        ),
      ]),
      DeveloperInfo: v.intersect([
        DeveloperInfoSchema,
        v.pipe(v.any(), v.description('The details about the developer that published the skill.')),
      ]),
    }),
  ),
  v.description('Granular information about the skill.'),
)

export type SkillDetails = v.InferOutput<typeof SkillDetailsSchema>

export const SkillsStoreSkillSchema = v.pipe(
  v.partial(
    v.object({
      SkillId: v.intersect([
        SkillIdSchema,
        v.pipe(v.any(), v.description('The ARN of the skill.')),
      ]),
      SkillName: v.intersect([
        SkillNameSchema,
        v.pipe(v.any(), v.description('The name of the skill.')),
      ]),
      ShortDescription: v.intersect([
        ShortDescriptionSchema,
        v.pipe(v.any(), v.description('Short description about the skill.')),
      ]),
      IconUrl: v.intersect([
        IconUrlSchema,
        v.pipe(v.any(), v.description('The URL where the skill icon resides.')),
      ]),
      SampleUtterances: v.intersect([
        SampleUtterancesSchema,
        v.pipe(v.any(), v.description('Sample utterances that interact with the skill.')),
      ]),
      SkillDetails: v.intersect([
        SkillDetailsSchema,
        v.pipe(v.any(), v.description('Information about the skill.')),
      ]),
      SupportsLinking: v.intersect([
        Boolean2Schema,
        v.pipe(v.any(), v.description('Linking support for a skill.')),
      ]),
    }),
  ),
  v.description('The detailed information about an Alexa skill.'),
)

export type SkillsStoreSkill = v.InferOutput<typeof SkillsStoreSkillSchema>

export const SkillsStoreSkillListSchema = v.array(SkillsStoreSkillSchema)

export type SkillsStoreSkillList = v.InferOutput<typeof SkillsStoreSkillListSchema>

export const ListSkillsStoreSkillsByCategoryResponseSchema = v.partial(
  v.object({
    SkillsStoreSkills: v.intersect([
      SkillsStoreSkillListSchema,
      v.pipe(v.any(), v.description('The skill store skills.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  }),
)

export type ListSkillsStoreSkillsByCategoryResponse = v.InferOutput<
  typeof ListSkillsStoreSkillsByCategoryResponseSchema
>

export const ListSkillsStoreSkillsByCategoryRequestSchema = v.object({
  CategoryId: v.intersect([
    CategoryIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The category ID for which the skills are being retrieved from the skill store.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      SkillListMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of skills returned per paginated calls.')),
    ]),
  ),
})

export type ListSkillsStoreSkillsByCategoryRequest = v.InferOutput<
  typeof ListSkillsStoreSkillsByCategoryRequestSchema
>

export const ApplianceFriendlyNameSchema = v.string()

export type ApplianceFriendlyName = v.InferOutput<typeof ApplianceFriendlyNameSchema>

export const ApplianceDescriptionSchema = v.string()

export type ApplianceDescription = v.InferOutput<typeof ApplianceDescriptionSchema>

export const ApplianceManufacturerNameSchema = v.string()

export type ApplianceManufacturerName = v.InferOutput<typeof ApplianceManufacturerNameSchema>

export const SmartHomeApplianceSchema = v.pipe(
  v.partial(
    v.object({
      FriendlyName: v.intersect([
        ApplianceFriendlyNameSchema,
        v.pipe(v.any(), v.description('The friendly name of the smart home appliance.')),
      ]),
      Description: v.intersect([
        ApplianceDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the smart home appliance.')),
      ]),
      ManufacturerName: v.intersect([
        ApplianceManufacturerNameSchema,
        v.pipe(v.any(), v.description('The name of the manufacturer of the smart home appliance.')),
      ]),
    }),
  ),
  v.description(
    'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
  ),
)

export type SmartHomeAppliance = v.InferOutput<typeof SmartHomeApplianceSchema>

export const SmartHomeApplianceListSchema = v.array(SmartHomeApplianceSchema)

export type SmartHomeApplianceList = v.InferOutput<typeof SmartHomeApplianceListSchema>

export const ListSmartHomeAppliancesResponseSchema = v.partial(
  v.object({
    SmartHomeAppliances: v.intersect([
      SmartHomeApplianceListSchema,
      v.pipe(v.any(), v.description('The smart home appliances.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  }),
)

export type ListSmartHomeAppliancesResponse = v.InferOutput<
  typeof ListSmartHomeAppliancesResponseSchema
>

export const ListSmartHomeAppliancesRequestSchema = v.object({
  RoomArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The room that the appliances are associated with.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of appliances to be returned, per paginated calls.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The tokens used for pagination.')),
    ]),
  ),
})

export type ListSmartHomeAppliancesRequest = v.InferOutput<
  typeof ListSmartHomeAppliancesRequestSchema
>

export const ListTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags requested for the specified resource.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
  }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the specified resource for which to list tags.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. ',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
  ),
})

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const PutConferencePreferenceResponseSchema = v.partial(v.object({}))

export type PutConferencePreferenceResponse = v.InferOutput<
  typeof PutConferencePreferenceResponseSchema
>

export const PutConferencePreferenceRequestSchema = v.object({
  ConferencePreference: v.intersect([
    ConferencePreferenceSchema,
    v.pipe(v.any(), v.description('The conference preference of a specific conference provider.')),
  ]),
})

export type PutConferencePreferenceRequest = v.InferOutput<
  typeof PutConferencePreferenceRequestSchema
>

export const PutInvitationConfigurationResponseSchema = v.partial(v.object({}))

export type PutInvitationConfigurationResponse = v.InferOutput<
  typeof PutInvitationConfigurationResponseSchema
>

export const PutInvitationConfigurationRequestSchema = v.object({
  OrganizationName: v.intersect([
    OrganizationNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the organization sending the enrollment invite to a user.'),
    ),
  ]),
  ContactEmail: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email ID of the organization or individual contact that the enrolled user can use. ',
        ),
      ),
    ]),
  ),
  PrivateSkillIds: v.optional(
    v.intersect([
      ShortSkillIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
        ),
      ),
    ]),
  ),
})

export type PutInvitationConfigurationRequest = v.InferOutput<
  typeof PutInvitationConfigurationRequestSchema
>

export const PutRoomSkillParameterResponseSchema = v.partial(v.object({}))

export type PutRoomSkillParameterResponse = v.InferOutput<
  typeof PutRoomSkillParameterResponseSchema
>

export const PutRoomSkillParameterRequestSchema = v.object({
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room associated with the room skill parameter. Required.'),
      ),
    ]),
  ),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the skill associated with the room skill parameter. Required.'),
    ),
  ]),
  RoomSkillParameter: v.intersect([
    RoomSkillParameterSchema,
    v.pipe(v.any(), v.description('The updated room skill parameter. Required.')),
  ]),
})

export type PutRoomSkillParameterRequest = v.InferOutput<typeof PutRoomSkillParameterRequestSchema>

export const PutSkillAuthorizationResponseSchema = v.partial(v.object({}))

export type PutSkillAuthorizationResponse = v.InferOutput<
  typeof PutSkillAuthorizationResponseSchema
>

export const ValueSchema = v.pipe(v.string(), v.minCodePoints(1))

export type Value = v.InferOutput<typeof ValueSchema>

export const AuthorizationResultSchema = v.record(v.string(), ValueSchema)

export type AuthorizationResult = v.InferOutput<typeof AuthorizationResultSchema>

export const PutSkillAuthorizationRequestSchema = v.object({
  AuthorizationResult: v.intersect([
    AuthorizationResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'The authorization result specific to OAUTH code grant output. "Code” must be populated in the AuthorizationResult map to establish the authorization.',
      ),
    ),
  ]),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of a skill.')),
  ]),
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The room that the skill is authorized for.')),
    ]),
  ),
})

export type PutSkillAuthorizationRequest = v.InferOutput<typeof PutSkillAuthorizationRequestSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const RegisterAVSDeviceResponseSchema = v.partial(
  v.object({
    DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
  }),
)

export type RegisterAVSDeviceResponse = v.InferOutput<typeof RegisterAVSDeviceResponseSchema>

export const ClientIdSchema = v.pipe(v.string(), v.regex(/^\S\+\{1,256\}$/))

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const UserCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type UserCode = v.InferOutput<typeof UserCodeSchema>

export const ProductIdSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{1,256}$/))

export type ProductId = v.InferOutput<typeof ProductIdSchema>

export const DeviceSerialNumberForAVSSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,50}$/))

export type DeviceSerialNumberForAVS = v.InferOutput<typeof DeviceSerialNumberForAVSSchema>

export const AmazonIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,18}/))

export type AmazonId = v.InferOutput<typeof AmazonIdSchema>

export const RegisterAVSDeviceRequestSchema = v.object({
  ClientId: v.intersect([
    ClientIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The client ID of the OEM used for code-based linking authorization on an AVS device.',
      ),
    ),
  ]),
  UserCode: v.intersect([
    UserCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The code that is obtained after your AVS device has made a POST request to LWA as a part of the Device Authorization Request component of the OAuth code-based linking specification.',
      ),
    ),
  ]),
  ProductId: v.intersect([
    ProductIdSchema,
    v.pipe(
      v.any(),
      v.description('The product ID used to identify your AVS device during authorization.'),
    ),
  ]),
  DeviceSerialNumber: v.optional(
    v.intersect([
      DeviceSerialNumberForAVSSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key generated by the OEM that uniquely identifies a specified instance of your AVS device.',
        ),
      ),
    ]),
  ),
  AmazonId: v.intersect([
    AmazonIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The device type ID for your AVS device generated by Amazon when the OEM creates a new product on Amazon's Developer Console.",
      ),
    ),
  ]),
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the room with which to associate your AVS device.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to be added to the specified resource. Do not provide system tags.',
        ),
      ),
    ]),
  ),
})

export type RegisterAVSDeviceRequest = v.InferOutput<typeof RegisterAVSDeviceRequestSchema>

export const InvalidDeviceExceptionSchema = v.any()

export type InvalidDeviceException = v.InferOutput<typeof InvalidDeviceExceptionSchema>

export const RejectSkillResponseSchema = v.partial(v.object({}))

export type RejectSkillResponse = v.InferOutput<typeof RejectSkillResponseSchema>

export const RejectSkillRequestSchema = v.object({
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The unique identifier of the skill.')),
  ]),
})

export type RejectSkillRequest = v.InferOutput<typeof RejectSkillRequestSchema>

export const RoomSkillParametersSchema = v.array(RoomSkillParameterSchema)

export type RoomSkillParameters = v.InferOutput<typeof RoomSkillParametersSchema>

export const ResolveRoomResponseSchema = v.partial(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room from which the skill request was invoked.'),
      ),
    ]),
    RoomName: v.intersect([
      RoomNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the room from which the skill request was invoked.'),
      ),
    ]),
    RoomSkillParameters: v.intersect([
      RoomSkillParametersSchema,
      v.pipe(v.any(), v.description('Response to get the room profile request. Required.')),
    ]),
  }),
)

export type ResolveRoomResponse = v.InferOutput<typeof ResolveRoomResponseSchema>

export const UserIdSchema = v.pipe(v.string(), v.regex(/amzn1\.[A-Za-z0-9+-\/=.]{1,300}/))

export type UserId = v.InferOutput<typeof UserIdSchema>

export const ResolveRoomRequestSchema = v.object({
  UserId: v.intersect([
    UserIdSchema,
    v.pipe(v.any(), v.description('The ARN of the user. Required.')),
  ]),
  SkillId: v.intersect([
    SkillIdSchema,
    v.pipe(v.any(), v.description('The ARN of the skill that was requested. Required.')),
  ]),
})

export type ResolveRoomRequest = v.InferOutput<typeof ResolveRoomRequestSchema>

export const RevokeInvitationResponseSchema = v.partial(v.object({}))

export type RevokeInvitationResponse = v.InferOutput<typeof RevokeInvitationResponseSchema>

export const RevokeInvitationRequestSchema = v.partial(
  v.object({
    UserArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the user for whom to revoke an enrollment invitation. Required.'),
      ),
    ]),
    EnrollmentId: v.intersect([
      EnrollmentIdSchema,
      v.pipe(v.any(), v.description('The ARN of the enrollment invitation to revoke. Required.')),
    ]),
  }),
)

export type RevokeInvitationRequest = v.InferOutput<typeof RevokeInvitationRequestSchema>

export const AddressBookDataSchema = v.pipe(
  v.partial(
    v.object({
      AddressBookArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the address book.')),
      ]),
      Name: v.intersect([
        AddressBookNameSchema,
        v.pipe(v.any(), v.description('The name of the address book.')),
      ]),
      Description: v.intersect([
        AddressBookDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the address book.')),
      ]),
    }),
  ),
  v.description('Information related to an address book.'),
)

export type AddressBookData = v.InferOutput<typeof AddressBookDataSchema>

export const AddressBookDataListSchema = v.array(AddressBookDataSchema)

export type AddressBookDataList = v.InferOutput<typeof AddressBookDataListSchema>

export const TotalCountSchema = v.pipe(v.number(), v.integer())

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const SearchAddressBooksResponseSchema = v.partial(
  v.object({
    AddressBooks: v.intersect([
      AddressBookDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The address books that meet the specified set of filter criteria, in sort order.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of address books returned.')),
    ]),
  }),
)

export type SearchAddressBooksResponse = v.InferOutput<typeof SearchAddressBooksResponseSchema>

export const FilterKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type FilterKey = v.InferOutput<typeof FilterKeySchema>

export const FilterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValueListSchema = v.pipe(v.array(FilterValueSchema), v.maxLength(50))

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.object({
    Key: v.intersect([FilterKeySchema, v.pipe(v.any(), v.description('The key of a filter.'))]),
    Values: v.intersect([
      FilterValueListSchema,
      v.pipe(v.any(), v.description('The values of a filter.')),
    ]),
  }),
  v.description(
    'A filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.maxLength(25))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const SortKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type SortKey = v.InferOutput<typeof SortKeySchema>

export const SortValueSchema = v.picklist(['ASC', 'DESC'])

export type SortValue = v.InferOutput<typeof SortValueSchema>

export const SortSchema = v.pipe(
  v.object({
    Key: v.intersect([
      SortKeySchema,
      v.pipe(v.any(), v.description('The sort key of a sort object.')),
    ]),
    Value: v.intersect([
      SortValueSchema,
      v.pipe(v.any(), v.description('The sort value of a sort object.')),
    ]),
  }),
  v.description('An object representing a sort criteria. '),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const SortListSchema = v.pipe(v.array(SortSchema), v.maxLength(25))

export type SortList = v.InferOutput<typeof SortListSchema>

export const SearchAddressBooksRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
  }),
)

export type SearchAddressBooksRequest = v.InferOutput<typeof SearchAddressBooksRequestSchema>

export const ContactDataSchema = v.pipe(
  v.partial(
    v.object({
      ContactArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the contact.')),
      ]),
      DisplayName: v.intersect([
        ContactNameSchema,
        v.pipe(v.any(), v.description('The name of the contact to display on the console.')),
      ]),
      FirstName: v.intersect([
        ContactNameSchema,
        v.pipe(
          v.any(),
          v.description('The first name of the contact, used to call the contact on the device.'),
        ),
      ]),
      LastName: v.intersect([
        ContactNameSchema,
        v.pipe(
          v.any(),
          v.description('The last name of the contact, used to call the contact on the device.'),
        ),
      ]),
      PhoneNumber: v.intersect([
        RawPhoneNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number of the contact. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
          ),
        ),
      ]),
      PhoneNumbers: v.intersect([
        PhoneNumberListSchema,
        v.pipe(v.any(), v.description('The list of phone numbers for the contact.')),
      ]),
      SipAddresses: v.intersect([
        SipAddressListSchema,
        v.pipe(v.any(), v.description('The list of SIP addresses for the contact.')),
      ]),
    }),
  ),
  v.description('Information related to a contact.'),
)

export type ContactData = v.InferOutput<typeof ContactDataSchema>

export const ContactDataListSchema = v.array(ContactDataSchema)

export type ContactDataList = v.InferOutput<typeof ContactDataListSchema>

export const SearchContactsResponseSchema = v.partial(
  v.object({
    Contacts: v.intersect([
      ContactDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The contacts that meet the specified set of filter criteria, in sort order.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of contacts returned.')),
    ]),
  }),
)

export type SearchContactsResponse = v.InferOutput<typeof SearchContactsResponseSchema>

export const SearchContactsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
  }),
)

export type SearchContactsRequest = v.InferOutput<typeof SearchContactsRequestSchema>

export const DeviceRoomNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type DeviceRoomName = v.InferOutput<typeof DeviceRoomNameSchema>

export const DeviceDataCreatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeviceDataCreatedTime = v.InferOutput<typeof DeviceDataCreatedTimeSchema>

export const DeviceDataSchema = v.pipe(
  v.partial(
    v.object({
      DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a device.'))]),
      DeviceSerialNumber: v.intersect([
        DeviceSerialNumberSchema,
        v.pipe(v.any(), v.description('The serial number of a device.')),
      ]),
      DeviceType: v.intersect([
        DeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of a device.')),
      ]),
      DeviceName: v.intersect([
        DeviceNameSchema,
        v.pipe(v.any(), v.description('The name of a device.')),
      ]),
      SoftwareVersion: v.intersect([
        SoftwareVersionSchema,
        v.pipe(v.any(), v.description('The software version of a device.')),
      ]),
      MacAddress: v.intersect([
        MacAddressSchema,
        v.pipe(v.any(), v.description('The MAC address of a device.')),
      ]),
      DeviceStatus: v.intersect([
        DeviceStatusSchema,
        v.pipe(v.any(), v.description('The status of a device.')),
      ]),
      NetworkProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
      ]),
      NetworkProfileName: v.intersect([
        NetworkProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the network profile associated with a device.')),
      ]),
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The room ARN associated with a device.')),
      ]),
      RoomName: v.intersect([
        DeviceRoomNameSchema,
        v.pipe(v.any(), v.description('The name of the room associated with a device.')),
      ]),
      DeviceStatusInfo: v.intersect([
        DeviceStatusInfoSchema,
        v.pipe(v.any(), v.description("Detailed information about a device's status.")),
      ]),
      CreatedTime: v.intersect([
        DeviceDataCreatedTimeSchema,
        v.pipe(v.any(), v.description('The time (in epoch) when the device data was created.')),
      ]),
    }),
  ),
  v.description('Device attributes.'),
)

export type DeviceData = v.InferOutput<typeof DeviceDataSchema>

export const DeviceDataListSchema = v.array(DeviceDataSchema)

export type DeviceDataList = v.InferOutput<typeof DeviceDataListSchema>

export const SearchDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([
      DeviceDataListSchema,
      v.pipe(
        v.any(),
        v.description('The devices that meet the specified set of filter criteria, in sort order.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of devices returned.')),
    ]),
  }),
)

export type SearchDevicesResponse = v.InferOutput<typeof SearchDevicesResponseSchema>

export const SearchDevicesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        ),
      ),
    ]),
  }),
)

export type SearchDevicesRequest = v.InferOutput<typeof SearchDevicesRequestSchema>

export const NetworkProfileDataSchema = v.pipe(
  v.partial(
    v.object({
      NetworkProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
      ]),
      NetworkProfileName: v.intersect([
        NetworkProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the network profile associated with a device.')),
      ]),
      Description: v.intersect([
        NetworkProfileDescriptionSchema,
        v.pipe(v.any(), v.description("Detailed information about a device's network profile.")),
      ]),
      Ssid: v.intersect([
        NetworkSsidSchema,
        v.pipe(v.any(), v.description('The SSID of the Wi-Fi network.')),
      ]),
      SecurityType: v.intersect([
        NetworkSecurityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
          ),
        ),
      ]),
      EapMethod: v.intersect([
        NetworkEapMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
          ),
        ),
      ]),
      CertificateAuthorityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The data associated with a network profile.'),
)

export type NetworkProfileData = v.InferOutput<typeof NetworkProfileDataSchema>

export const NetworkProfileDataListSchema = v.array(NetworkProfileDataSchema)

export type NetworkProfileDataList = v.InferOutput<typeof NetworkProfileDataListSchema>

export const SearchNetworkProfilesResponseSchema = v.partial(
  v.object({
    NetworkProfiles: v.intersect([
      NetworkProfileDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The network profiles that meet the specified set of filter criteria, in sort order. It is a list of NetworkProfileData objects. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults.',
        ),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of network profiles returned.')),
    ]),
  }),
)

export type SearchNetworkProfilesResponse = v.InferOutput<
  typeof SearchNetworkProfilesResponseSchema
>

export const SearchNetworkProfilesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
        ),
      ),
    ]),
  }),
)

export type SearchNetworkProfilesRequest = v.InferOutput<typeof SearchNetworkProfilesRequestSchema>

export const ProfileDataSchema = v.pipe(
  v.partial(
    v.object({
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of a room profile.')),
      ]),
      ProfileName: v.intersect([
        ProfileNameSchema,
        v.pipe(v.any(), v.description('The name of a room profile.')),
      ]),
      IsDefault: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Retrieves if the profile data is default or not.')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The address of a room profile.')),
      ]),
      Timezone: v.intersect([
        TimezoneSchema,
        v.pipe(v.any(), v.description('The time zone of a room profile.')),
      ]),
      DistanceUnit: v.intersect([
        DistanceUnitSchema,
        v.pipe(v.any(), v.description('The distance unit of a room profile.')),
      ]),
      TemperatureUnit: v.intersect([
        TemperatureUnitSchema,
        v.pipe(v.any(), v.description('The temperature unit of a room profile.')),
      ]),
      WakeWord: v.intersect([
        WakeWordSchema,
        v.pipe(v.any(), v.description('The wake word of a room profile.')),
      ]),
      Locale: v.intersect([
        DeviceLocaleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The locale of a room profile. (This is currently available only to a limited preview audience.)',
          ),
        ),
      ]),
    }),
  ),
  v.description('The data of a room profile.'),
)

export type ProfileData = v.InferOutput<typeof ProfileDataSchema>

export const ProfileDataListSchema = v.array(ProfileDataSchema)

export type ProfileDataList = v.InferOutput<typeof ProfileDataListSchema>

export const SearchProfilesResponseSchema = v.partial(
  v.object({
    Profiles: v.intersect([
      ProfileDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The profiles that meet the specified set of filter criteria, in sort order.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of room profiles returned.')),
    ]),
  }),
)

export type SearchProfilesResponse = v.InferOutput<typeof SearchProfilesResponseSchema>

export const SearchProfilesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
        ),
      ),
    ]),
  }),
)

export type SearchProfilesRequest = v.InferOutput<typeof SearchProfilesRequestSchema>

export const RoomDataSchema = v.pipe(
  v.partial(
    v.object({
      RoomArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a room.'))]),
      RoomName: v.intersect([
        RoomNameSchema,
        v.pipe(v.any(), v.description('The name of a room.')),
      ]),
      Description: v.intersect([
        RoomDescriptionSchema,
        v.pipe(v.any(), v.description('The description of a room.')),
      ]),
      ProviderCalendarId: v.intersect([
        ProviderCalendarIdSchema,
        v.pipe(v.any(), v.description('The provider calendar ARN of a room.')),
      ]),
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The profile ARN of a room.')),
      ]),
      ProfileName: v.intersect([
        ProfileNameSchema,
        v.pipe(v.any(), v.description('The profile name of a room.')),
      ]),
    }),
  ),
  v.description('The data of a room.'),
)

export type RoomData = v.InferOutput<typeof RoomDataSchema>

export const RoomDataListSchema = v.array(RoomDataSchema)

export type RoomDataList = v.InferOutput<typeof RoomDataListSchema>

export const SearchRoomsResponseSchema = v.partial(
  v.object({
    Rooms: v.intersect([
      RoomDataListSchema,
      v.pipe(
        v.any(),
        v.description('The rooms that meet the specified set of filter criteria, in sort order.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of rooms returned.')),
    ]),
  }),
)

export type SearchRoomsResponse = v.InferOutput<typeof SearchRoomsResponseSchema>

export const SearchRoomsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
        ),
      ),
    ]),
  }),
)

export type SearchRoomsRequest = v.InferOutput<typeof SearchRoomsRequestSchema>

export const SkillGroupDataSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The skill group ARN of a skill group.')),
      ]),
      SkillGroupName: v.intersect([
        SkillGroupNameSchema,
        v.pipe(v.any(), v.description('The skill group name of a skill group.')),
      ]),
      Description: v.intersect([
        SkillGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The description of a skill group.')),
      ]),
    }),
  ),
  v.description('The attributes of a skill group.'),
)

export type SkillGroupData = v.InferOutput<typeof SkillGroupDataSchema>

export const SkillGroupDataListSchema = v.array(SkillGroupDataSchema)

export type SkillGroupDataList = v.InferOutput<typeof SkillGroupDataListSchema>

export const SearchSkillGroupsResponseSchema = v.partial(
  v.object({
    SkillGroups: v.intersect([
      SkillGroupDataListSchema,
      v.pipe(
        v.any(),
        v.description('The skill groups that meet the filter criteria, in sort order.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of skill groups returned.')),
    ]),
  }),
)

export type SearchSkillGroupsResponse = v.InferOutput<typeof SearchSkillGroupsResponseSchema>

export const SearchSkillGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
        ),
      ),
    ]),
  }),
)

export type SearchSkillGroupsRequest = v.InferOutput<typeof SearchSkillGroupsRequestSchema>

export const EnrollmentStatusSchema = v.picklist([
  'INITIALIZED',
  'PENDING',
  'REGISTERED',
  'DISASSOCIATING',
  'DEREGISTERING',
])

export type EnrollmentStatus = v.InferOutput<typeof EnrollmentStatusSchema>

export const UserDataSchema = v.pipe(
  v.partial(
    v.object({
      UserArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a user.'))]),
      FirstName: v.intersect([
        UserFirstNameSchema,
        v.pipe(v.any(), v.description('The first name of a user.')),
      ]),
      LastName: v.intersect([
        UserLastNameSchema,
        v.pipe(v.any(), v.description('The last name of a user.')),
      ]),
      Email: v.intersect([EmailSchema, v.pipe(v.any(), v.description('The email of a user.'))]),
      EnrollmentStatus: v.intersect([
        EnrollmentStatusSchema,
        v.pipe(v.any(), v.description('The enrollment status of a user.')),
      ]),
      EnrollmentId: v.intersect([
        EnrollmentIdSchema,
        v.pipe(v.any(), v.description('The enrollment ARN of a user.')),
      ]),
    }),
  ),
  v.description('Information related to a user.'),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const UserDataListSchema = v.array(UserDataSchema)

export type UserDataList = v.InferOutput<typeof UserDataListSchema>

export const SearchUsersResponseSchema = v.partial(
  v.object({
    Users: v.intersect([
      UserDataListSchema,
      v.pipe(
        v.any(),
        v.description('The users that meet the specified set of filter criteria, in sort order.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token returned to indicate that there is more data available.'),
      ),
    ]),
    TotalCount: v.intersect([
      TotalCountSchema,
      v.pipe(v.any(), v.description('The total number of users returned.')),
    ]),
  }),
)

export type SearchUsersResponse = v.InferOutput<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. Required.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        ),
      ),
    ]),
  }),
)

export type SearchUsersRequest = v.InferOutput<typeof SearchUsersRequestSchema>

export const SendAnnouncementResponseSchema = v.partial(
  v.object({
    AnnouncementArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The identifier of the announcement.')),
    ]),
  }),
)

export type SendAnnouncementResponse = v.InferOutput<typeof SendAnnouncementResponseSchema>

export const LocaleSchema = v.literal('en-US')

export type Locale = v.InferOutput<typeof LocaleSchema>

export const TextValueSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type TextValue = v.InferOutput<typeof TextValueSchema>

export const TextSchema = v.pipe(
  v.object({
    Locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description('The locale of the text message. Currently, en-US is supported.'),
      ),
    ]),
    Value: v.intersect([
      TextValueSchema,
      v.pipe(v.any(), v.description('The value of the text message.')),
    ]),
  }),
  v.description('The text message.'),
)

export type Text = v.InferOutput<typeof TextSchema>

export const TextListSchema = v.pipe(v.array(TextSchema), v.maxLength(1))

export type TextList = v.InferOutput<typeof TextListSchema>

export const SsmlValueSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type SsmlValue = v.InferOutput<typeof SsmlValueSchema>

export const SsmlSchema = v.pipe(
  v.object({
    Locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description('The locale of the SSML message. Currently, en-US is supported.'),
      ),
    ]),
    Value: v.intersect([
      SsmlValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the SSML message in the correct SSML format. The audio tag is not supported.',
        ),
      ),
    ]),
  }),
  v.description(
    'The SSML message. For more information, see <a href="https://developer.amazon.com/docs/custom-skills/speech-synthesis-markup-language-ssml-reference.html">SSML Reference</a>.',
  ),
)

export type Ssml = v.InferOutput<typeof SsmlSchema>

export const SsmlListSchema = v.pipe(v.array(SsmlSchema), v.maxLength(1))

export type SsmlList = v.InferOutput<typeof SsmlListSchema>

export const AudioLocationSchema = v.pipe(
  v.string(),
  v.regex(
    /https:\/\/([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\.([A-Za-z0-9-])+|s3|s3.dualstack\.([A-Za-z0-9-])+)+.amazonaws.com\/.*/,
  ),
  v.minCodePoints(0),
  v.maxCodePoints(1200),
)

export type AudioLocation = v.InferOutput<typeof AudioLocationSchema>

export const AudioSchema = v.pipe(
  v.object({
    Locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description('The locale of the audio message. Currently, en-US is supported.'),
      ),
    ]),
    Location: v.intersect([
      AudioLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the audio file. Currently, S3 URLs are supported. Only S3 locations comprised of safe characters are valid. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html#Safe%20Characters">Safe Characters</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>The audio message. There is a 1 MB limit on the audio file input and the only supported format is MP3. To convert your MP3 audio files to an Alexa-friendly, </p> <p>required codec version (MPEG version 2) and bit rate (48 kbps), you might use converter software. One option for this is a command-line tool, FFmpeg. For more information, see <a href="https://www.ffmpeg.org/">FFmpeg</a>. The following command converts the provided &lt;input-file&gt; to an MP3 file that is played in the announcement:</p> <p> <code>ffmpeg -i &lt;input-file&gt; -ac 2 -codec:a libmp3lame -b:a 48k -ar 16000 &lt;output-file.mp3&gt;</code> </p>',
  ),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const AudioListSchema = v.pipe(v.array(AudioSchema), v.maxLength(1))

export type AudioList = v.InferOutput<typeof AudioListSchema>

export const ContentSchema = v.pipe(
  v.partial(
    v.object({
      TextList: v.intersect([
        TextListSchema,
        v.pipe(v.any(), v.description('The list of text messages.')),
      ]),
      SsmlList: v.intersect([
        SsmlListSchema,
        v.pipe(v.any(), v.description('The list of SSML messages.')),
      ]),
      AudioList: v.intersect([
        AudioListSchema,
        v.pipe(v.any(), v.description('The list of audio messages.')),
      ]),
    }),
  ),
  v.description(
    'The content definition. This can contain only one text, SSML, or audio list object.',
  ),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const TimeToLiveInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(3600),
)

export type TimeToLiveInSeconds = v.InferOutput<typeof TimeToLiveInSecondsSchema>

export const SendAnnouncementRequestSchema = v.object({
  RoomFilters: v.intersect([
    FilterListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The filters to use to send an announcement to a specified list of rooms. The supported filter keys are RoomName, ProfileName, RoomArn, and ProfileArn. To send to all rooms, specify an empty RoomFilters list.',
      ),
    ),
  ]),
  Content: v.intersect([
    ContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The announcement content. This can contain only one of the three possible announcement types (text, SSML or audio).',
      ),
    ),
  ]),
  TimeToLiveInSeconds: v.optional(
    v.intersect([
      TimeToLiveInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time to live for an announcement. Default is 300. If delivery doesn't occur within this time, the announcement is not delivered.",
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique, user-specified identifier for the request that ensures idempotency.',
      ),
    ),
  ]),
})

export type SendAnnouncementRequest = v.InferOutput<typeof SendAnnouncementRequestSchema>

export const SendInvitationResponseSchema = v.partial(v.object({}))

export type SendInvitationResponse = v.InferOutput<typeof SendInvitationResponseSchema>

export const SendInvitationRequestSchema = v.partial(
  v.object({
    UserArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the user to whom to send an invitation. Required.'),
      ),
    ]),
  }),
)

export type SendInvitationRequest = v.InferOutput<typeof SendInvitationRequestSchema>

export const InvalidUserStatusExceptionSchema = v.any()

export type InvalidUserStatusException = v.InferOutput<typeof InvalidUserStatusExceptionSchema>

export const StartDeviceSyncResponseSchema = v.partial(v.object({}))

export type StartDeviceSyncResponse = v.InferOutput<typeof StartDeviceSyncResponseSchema>

export const FeaturesSchema = v.array(FeatureSchema)

export type Features = v.InferOutput<typeof FeaturesSchema>

export const StartDeviceSyncRequestSchema = v.object({
  RoomArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the room with which the device to sync is associated. Required.'),
      ),
    ]),
  ),
  DeviceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device to sync. Required.')),
    ]),
  ),
  Features: v.intersect([
    FeaturesSchema,
    v.pipe(v.any(), v.description('Request structure to start the device sync. Required.')),
  ]),
})

export type StartDeviceSyncRequest = v.InferOutput<typeof StartDeviceSyncRequestSchema>

export const StartSmartHomeApplianceDiscoveryResponseSchema = v.partial(v.object({}))

export type StartSmartHomeApplianceDiscoveryResponse = v.InferOutput<
  typeof StartSmartHomeApplianceDiscoveryResponseSchema
>

export const StartSmartHomeApplianceDiscoveryRequestSchema = v.object({
  RoomArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The room where smart home appliance discovery was initiated.')),
  ]),
})

export type StartSmartHomeApplianceDiscoveryRequest = v.InferOutput<
  typeof StartSmartHomeApplianceDiscoveryRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the resource to which to add metadata tags. Required. '),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to be added to the specified resource. Do not provide system tags. Required. ',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the resource from which to remove metadata tags. Required. '),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to be removed from the specified resource. Do not provide system tags. Required. ',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAddressBookResponseSchema = v.partial(v.object({}))

export type UpdateAddressBookResponse = v.InferOutput<typeof UpdateAddressBookResponseSchema>

export const UpdateAddressBookRequestSchema = v.object({
  AddressBookArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the room to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      AddressBookNameSchema,
      v.pipe(v.any(), v.description('The updated name of the room.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      AddressBookDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description of the room.')),
    ]),
  ),
})

export type UpdateAddressBookRequest = v.InferOutput<typeof UpdateAddressBookRequestSchema>

export const NameInUseExceptionSchema = v.any()

export type NameInUseException = v.InferOutput<typeof NameInUseExceptionSchema>

export const UpdateBusinessReportScheduleResponseSchema = v.partial(v.object({}))

export type UpdateBusinessReportScheduleResponse = v.InferOutput<
  typeof UpdateBusinessReportScheduleResponseSchema
>

export const UpdateBusinessReportScheduleRequestSchema = v.object({
  ScheduleArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
  ]),
  S3BucketName: v.optional(
    v.intersect([
      CustomerS3BucketNameSchema,
      v.pipe(v.any(), v.description('The S3 location of the output reports.')),
    ]),
  ),
  S3KeyPrefix: v.optional(
    v.intersect([
      S3KeyPrefixSchema,
      v.pipe(v.any(), v.description('The S3 key where the report is delivered.')),
    ]),
  ),
  Format: v.optional(
    v.intersect([
      BusinessReportFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The format of the generated report (individual CSV files or zipped files of individual files).',
        ),
      ),
    ]),
  ),
  ScheduleName: v.optional(
    v.intersect([
      BusinessReportScheduleNameSchema,
      v.pipe(v.any(), v.description('The name identifier of the schedule.')),
    ]),
  ),
  Recurrence: v.optional(
    v.intersect([
      BusinessReportRecurrenceSchema,
      v.pipe(v.any(), v.description('The recurrence of the reports.')),
    ]),
  ),
})

export type UpdateBusinessReportScheduleRequest = v.InferOutput<
  typeof UpdateBusinessReportScheduleRequestSchema
>

export const UpdateConferenceProviderResponseSchema = v.partial(v.object({}))

export type UpdateConferenceProviderResponse = v.InferOutput<
  typeof UpdateConferenceProviderResponseSchema
>

export const UpdateConferenceProviderRequestSchema = v.object({
  ConferenceProviderArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the conference provider.')),
  ]),
  ConferenceProviderType: v.intersect([
    ConferenceProviderTypeSchema,
    v.pipe(v.any(), v.description('The type of the conference provider.')),
  ]),
  IPDialIn: v.optional(
    v.intersect([
      IPDialInSchema,
      v.pipe(v.any(), v.description('The IP endpoint and protocol for calling.')),
    ]),
  ),
  PSTNDialIn: v.optional(
    v.intersect([
      PSTNDialInSchema,
      v.pipe(v.any(), v.description('The information for PSTN conferencing.')),
    ]),
  ),
  MeetingSetting: v.intersect([
    MeetingSettingSchema,
    v.pipe(v.any(), v.description('The meeting settings for the conference provider.')),
  ]),
})

export type UpdateConferenceProviderRequest = v.InferOutput<
  typeof UpdateConferenceProviderRequestSchema
>

export const UpdateContactResponseSchema = v.partial(v.object({}))

export type UpdateContactResponse = v.InferOutput<typeof UpdateContactResponseSchema>

export const UpdateContactRequestSchema = v.object({
  ContactArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the contact to update.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The updated display name of the contact.')),
    ]),
  ),
  FirstName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The updated first name of the contact.')),
    ]),
  ),
  LastName: v.optional(
    v.intersect([
      ContactNameSchema,
      v.pipe(v.any(), v.description('The updated last name of the contact.')),
    ]),
  ),
  PhoneNumber: v.optional(
    v.intersect([
      RawPhoneNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        ),
      ),
    ]),
  ),
  PhoneNumbers: v.optional(
    v.intersect([
      PhoneNumberListSchema,
      v.pipe(v.any(), v.description('The list of phone numbers for the contact.')),
    ]),
  ),
  SipAddresses: v.optional(
    v.intersect([
      SipAddressListSchema,
      v.pipe(v.any(), v.description('The list of SIP addresses for the contact.')),
    ]),
  ),
})

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateDeviceResponseSchema = v.partial(v.object({}))

export type UpdateDeviceResponse = v.InferOutput<typeof UpdateDeviceResponseSchema>

export const UpdateDeviceRequestSchema = v.partial(
  v.object({
    DeviceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device to update. Required.')),
    ]),
    DeviceName: v.intersect([
      DeviceNameSchema,
      v.pipe(v.any(), v.description('The updated device name. Required.')),
    ]),
  }),
)

export type UpdateDeviceRequest = v.InferOutput<typeof UpdateDeviceRequestSchema>

export const UpdateGatewayResponseSchema = v.partial(v.object({}))

export type UpdateGatewayResponse = v.InferOutput<typeof UpdateGatewayResponseSchema>

export const UpdateGatewayRequestSchema = v.object({
  GatewayArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the gateway to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      GatewayNameSchema,
      v.pipe(v.any(), v.description('The updated name of the gateway.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      GatewayDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description of the gateway.')),
    ]),
  ),
  SoftwareVersion: v.optional(
    v.intersect([
      GatewayVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated software version of the gateway. The gateway automatically updates its software version during normal operation.',
        ),
      ),
    ]),
  ),
})

export type UpdateGatewayRequest = v.InferOutput<typeof UpdateGatewayRequestSchema>

export const UpdateGatewayGroupResponseSchema = v.partial(v.object({}))

export type UpdateGatewayGroupResponse = v.InferOutput<typeof UpdateGatewayGroupResponseSchema>

export const UpdateGatewayGroupRequestSchema = v.object({
  GatewayGroupArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the gateway group to update.')),
  ]),
  Name: v.optional(
    v.intersect([
      GatewayGroupNameSchema,
      v.pipe(v.any(), v.description('The updated name of the gateway group.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      GatewayGroupDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description of the gateway group.')),
    ]),
  ),
})

export type UpdateGatewayGroupRequest = v.InferOutput<typeof UpdateGatewayGroupRequestSchema>

export const UpdateNetworkProfileResponseSchema = v.partial(v.object({}))

export type UpdateNetworkProfileResponse = v.InferOutput<typeof UpdateNetworkProfileResponseSchema>

export const UpdateNetworkProfileRequestSchema = v.object({
  NetworkProfileArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
  ]),
  NetworkProfileName: v.optional(
    v.intersect([
      NetworkProfileNameSchema,
      v.pipe(v.any(), v.description('The name of the network profile associated with a device.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      NetworkProfileDescriptionSchema,
      v.pipe(v.any(), v.description("Detailed information about a device's network profile.")),
    ]),
  ),
  CurrentPassword: v.optional(
    v.intersect([
      CurrentWiFiPasswordSchema,
      v.pipe(v.any(), v.description('The current password of the Wi-Fi network.')),
    ]),
  ),
  NextPassword: v.optional(
    v.intersect([
      NextWiFiPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
        ),
      ),
    ]),
  ),
  CertificateAuthorityArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
        ),
      ),
    ]),
  ),
  TrustAnchors: v.optional(
    v.intersect([
      TrustAnchorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The root certificate(s) of your authentication server that will be installed on your devices and used to trust your authentication server during EAP negotiation. ',
        ),
      ),
    ]),
  ),
})

export type UpdateNetworkProfileRequest = v.InferOutput<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProfileResponseSchema = v.partial(v.object({}))

export type UpdateProfileResponse = v.InferOutput<typeof UpdateProfileResponseSchema>

export const UpdateEndOfMeetingReminderSchema = v.pipe(
  v.partial(
    v.object({
      ReminderAtMinutes: v.intersect([
        EndOfMeetingReminderMinutesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          ),
        ),
      ]),
      ReminderType: v.intersect([
        EndOfMeetingReminderTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of sound that users hear during the end of meeting reminder. '),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether an end of meeting reminder is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  ),
)

export type UpdateEndOfMeetingReminder = v.InferOutput<typeof UpdateEndOfMeetingReminderSchema>

export const UpdateInstantBookingSchema = v.pipe(
  v.partial(
    v.object({
      DurationInMinutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether instant booking is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Updates settings for the instant booking feature that are applied to a room profile. If instant booking is enabled, Alexa automatically reserves a room if it is free when a user joins a meeting with Alexa.',
  ),
)

export type UpdateInstantBooking = v.InferOutput<typeof UpdateInstantBookingSchema>

export const UpdateRequireCheckInSchema = v.pipe(
  v.partial(
    v.object({
      ReleaseAfterMinutes: v.intersect([
        MinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether require check in is enabled or not.')),
      ]),
    }),
  ),
  v.description(
    'Updates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  ),
)

export type UpdateRequireCheckIn = v.InferOutput<typeof UpdateRequireCheckInSchema>

export const UpdateMeetingRoomConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RoomUtilizationMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether room utilization metrics are enabled or not.')),
      ]),
      EndOfMeetingReminder: v.intersect([
        UpdateEndOfMeetingReminderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          ),
        ),
      ]),
      InstantBooking: v.intersect([
        UpdateInstantBookingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings to automatically book an available room available for a configured duration when joining a meeting with Alexa.',
          ),
        ),
      ]),
      RequireCheckIn: v.intersect([
        UpdateRequireCheckInSchema,
        v.pipe(
          v.any(),
          v.description(
            "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates meeting room settings of a room profile.'),
)

export type UpdateMeetingRoomConfiguration = v.InferOutput<
  typeof UpdateMeetingRoomConfigurationSchema
>

export const UpdateProfileRequestSchema = v.partial(
  v.object({
    ProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the room profile to update. Required.')),
    ]),
    ProfileName: v.intersect([
      ProfileNameSchema,
      v.pipe(v.any(), v.description('The updated name for the room profile.')),
    ]),
    IsDefault: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the profile as default if selected. If this is missing, no update is done to the default status.',
        ),
      ),
    ]),
    Timezone: v.intersect([
      TimezoneSchema,
      v.pipe(v.any(), v.description('The updated timezone for the room profile.')),
    ]),
    Address: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The updated address for the room profile.')),
    ]),
    DistanceUnit: v.intersect([
      DistanceUnitSchema,
      v.pipe(v.any(), v.description('The updated distance unit for the room profile.')),
    ]),
    TemperatureUnit: v.intersect([
      TemperatureUnitSchema,
      v.pipe(v.any(), v.description('The updated temperature unit for the room profile.')),
    ]),
    WakeWord: v.intersect([
      WakeWordSchema,
      v.pipe(v.any(), v.description('The updated wake word for the room profile.')),
    ]),
    Locale: v.intersect([
      DeviceLocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated locale for the room profile. (This is currently only available to a limited preview audience.)',
        ),
      ),
    ]),
    SetupModeDisabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the setup mode of the profile is enabled.')),
    ]),
    MaxVolumeLimit: v.intersect([
      MaxVolumeLimitSchema,
      v.pipe(v.any(), v.description('The updated maximum volume limit for the room profile.')),
    ]),
    PSTNEnabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether the PSTN setting of the room profile is enabled.')),
    ]),
    DataRetentionOptIn: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether data retention of the profile is enabled.')),
    ]),
    MeetingRoomConfiguration: v.intersect([
      UpdateMeetingRoomConfigurationSchema,
      v.pipe(v.any(), v.description('The updated meeting room settings of a room profile.')),
    ]),
  }),
)

export type UpdateProfileRequest = v.InferOutput<typeof UpdateProfileRequestSchema>

export const UpdateRoomResponseSchema = v.partial(v.object({}))

export type UpdateRoomResponse = v.InferOutput<typeof UpdateRoomResponseSchema>

export const UpdateRoomRequestSchema = v.partial(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the room to update. ')),
    ]),
    RoomName: v.intersect([
      RoomNameSchema,
      v.pipe(v.any(), v.description('The updated name for the room.')),
    ]),
    Description: v.intersect([
      RoomDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description for the room.')),
    ]),
    ProviderCalendarId: v.intersect([
      ProviderCalendarIdSchema,
      v.pipe(v.any(), v.description('The updated provider calendar ARN for the room.')),
    ]),
    ProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The updated profile ARN for the room.')),
    ]),
  }),
)

export type UpdateRoomRequest = v.InferOutput<typeof UpdateRoomRequestSchema>

export const UpdateSkillGroupResponseSchema = v.partial(v.object({}))

export type UpdateSkillGroupResponse = v.InferOutput<typeof UpdateSkillGroupResponseSchema>

export const UpdateSkillGroupRequestSchema = v.partial(
  v.object({
    SkillGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the skill group to update. ')),
    ]),
    SkillGroupName: v.intersect([
      SkillGroupNameSchema,
      v.pipe(v.any(), v.description('The updated name for the skill group.')),
    ]),
    Description: v.intersect([
      SkillGroupDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description for the skill group.')),
    ]),
  }),
)

export type UpdateSkillGroupRequest = v.InferOutput<typeof UpdateSkillGroupRequestSchema>

export const KeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type Key = v.InferOutput<typeof KeySchema>

export const ReviewKeySchema = v.string()

export type ReviewKey = v.InferOutput<typeof ReviewKeySchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAlexaForBusinessApproveSkillHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ApproveSkill'),
  }),
  json: ApproveSkillRequestSchema,
  response: ApproveSkillResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.AssociateContactWithAddressBook'),
  }),
  json: AssociateContactWithAddressBookRequestSchema,
  response: AssociateContactWithAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.AssociateDeviceWithNetworkProfile'),
    }),
    json: AssociateDeviceWithNetworkProfileRequestSchema,
    response: AssociateDeviceWithNetworkProfileResponseSchema,
  },
)

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.AssociateDeviceWithRoom'),
  }),
  json: AssociateDeviceWithRoomRequestSchema,
  response: AssociateDeviceWithRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.AssociateSkillGroupWithRoom'),
  }),
  json: AssociateSkillGroupWithRoomRequestSchema,
  response: AssociateSkillGroupWithRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.AssociateSkillWithSkillGroup'),
  }),
  json: AssociateSkillWithSkillGroupRequestSchema,
  response: AssociateSkillWithSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.AssociateSkillWithUsers'),
  }),
  json: AssociateSkillWithUsersRequestSchema,
  response: AssociateSkillWithUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateAddressBookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateAddressBook'),
  }),
  json: CreateAddressBookRequestSchema,
  response: CreateAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateBusinessReportSchedule'),
  }),
  json: CreateBusinessReportScheduleRequestSchema,
  response: CreateBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateConferenceProviderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateConferenceProvider'),
  }),
  json: CreateConferenceProviderRequestSchema,
  response: CreateConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateContact'),
  }),
  json: CreateContactRequestSchema,
  response: CreateContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateGatewayGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateGatewayGroup'),
  }),
  json: CreateGatewayGroupRequestSchema,
  response: CreateGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateNetworkProfile'),
  }),
  json: CreateNetworkProfileRequestSchema,
  response: CreateNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateProfile'),
  }),
  json: CreateProfileRequestSchema,
  response: CreateProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateRoom'),
  }),
  json: CreateRoomRequestSchema,
  response: CreateRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateSkillGroup'),
  }),
  json: CreateSkillGroupRequestSchema,
  response: CreateSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteAddressBookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteAddressBook'),
  }),
  json: DeleteAddressBookRequestSchema,
  response: DeleteAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteBusinessReportSchedule'),
  }),
  json: DeleteBusinessReportScheduleRequestSchema,
  response: DeleteBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteConferenceProvider'),
  }),
  json: DeleteConferenceProviderRequestSchema,
  response: DeleteConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteContact'),
  }),
  json: DeleteContactRequestSchema,
  response: DeleteContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteDevice'),
  }),
  json: DeleteDeviceRequestSchema,
  response: DeleteDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteDeviceUsageData'),
  }),
  json: DeleteDeviceUsageDataRequestSchema,
  response: DeleteDeviceUsageDataResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteGatewayGroup'),
  }),
  json: DeleteGatewayGroupRequestSchema,
  response: DeleteGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteNetworkProfile'),
  }),
  json: DeleteNetworkProfileRequestSchema,
  response: DeleteNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteProfile'),
  }),
  json: DeleteProfileRequestSchema,
  response: DeleteProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteRoom'),
  }),
  json: DeleteRoomRequestSchema,
  response: DeleteRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteRoomSkillParameter'),
  }),
  json: DeleteRoomSkillParameterRequestSchema,
  response: DeleteRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteSkillAuthorization'),
  }),
  json: DeleteSkillAuthorizationRequestSchema,
  response: DeleteSkillAuthorizationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteSkillGroup'),
  }),
  json: DeleteSkillGroupRequestSchema,
  response: DeleteSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
  response: DeleteUserResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.DisassociateContactFromAddressBook'),
    }),
    json: DisassociateContactFromAddressBookRequestSchema,
    response: DisassociateContactFromAddressBookResponseSchema,
  })

export const postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DisassociateDeviceFromRoom'),
  }),
  json: DisassociateDeviceFromRoomRequestSchema,
  response: DisassociateDeviceFromRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillFromSkillGroup'),
  }),
  json: DisassociateSkillFromSkillGroupRequestSchema,
  response: DisassociateSkillFromSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillFromUsers'),
  }),
  json: DisassociateSkillFromUsersRequestSchema,
  response: DisassociateSkillFromUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillGroupFromRoom'),
  }),
  json: DisassociateSkillGroupFromRoomRequestSchema,
  response: DisassociateSkillGroupFromRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ForgetSmartHomeAppliances'),
  }),
  json: ForgetSmartHomeAppliancesRequestSchema,
  response: ForgetSmartHomeAppliancesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetAddressBookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetAddressBook'),
  }),
  json: GetAddressBookRequestSchema,
  response: GetAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetConferencePreferenceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetConferencePreference'),
  }),
  json: GetConferencePreferenceRequestSchema,
  response: GetConferencePreferenceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetConferenceProviderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetConferenceProvider'),
  }),
  json: GetConferenceProviderRequestSchema,
  response: GetConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetContact'),
  }),
  json: GetContactRequestSchema,
  response: GetContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetGateway'),
  }),
  json: GetGatewayRequestSchema,
  response: GetGatewayResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetGatewayGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetGatewayGroup'),
  }),
  json: GetGatewayGroupRequestSchema,
  response: GetGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetInvitationConfiguration'),
  }),
  json: GetInvitationConfigurationRequestSchema,
  response: GetInvitationConfigurationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetNetworkProfile'),
  }),
  json: GetNetworkProfileRequestSchema,
  response: GetNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetProfile'),
  }),
  json: GetProfileRequestSchema,
  response: GetProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetRoom'),
  }),
  json: GetRoomRequestSchema,
  response: GetRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetRoomSkillParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetRoomSkillParameter'),
  }),
  json: GetRoomSkillParameterRequestSchema,
  response: GetRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.GetSkillGroup'),
  }),
  json: GetSkillGroupRequestSchema,
  response: GetSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListBusinessReportSchedules'),
  }),
  json: ListBusinessReportSchedulesRequestSchema,
  response: ListBusinessReportSchedulesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListConferenceProvidersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListConferenceProviders'),
  }),
  json: ListConferenceProvidersRequestSchema,
  response: ListConferenceProvidersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListDeviceEventsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListDeviceEvents'),
  }),
  json: ListDeviceEventsRequestSchema,
  response: ListDeviceEventsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListGatewayGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListGatewayGroups'),
  }),
  json: ListGatewayGroupsRequestSchema,
  response: ListGatewayGroupsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListGatewaysHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListGateways'),
  }),
  json: ListGatewaysRequestSchema,
  response: ListGatewaysResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListSkills'),
  }),
  json: ListSkillsRequestSchema,
  response: ListSkillsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListSkillsStoreCategories'),
  }),
  json: ListSkillsStoreCategoriesRequestSchema,
  response: ListSkillsStoreCategoriesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListSkillsStoreSkillsByCategory'),
  }),
  json: ListSkillsStoreSkillsByCategoryRequestSchema,
  response: ListSkillsStoreSkillsByCategoryResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListSmartHomeAppliances'),
  }),
  json: ListSmartHomeAppliancesRequestSchema,
  response: ListSmartHomeAppliancesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutConferencePreferenceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.PutConferencePreference'),
  }),
  json: PutConferencePreferenceRequestSchema,
  response: PutConferencePreferenceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutInvitationConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.PutInvitationConfiguration'),
  }),
  json: PutInvitationConfigurationRequestSchema,
  response: PutInvitationConfigurationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.PutRoomSkillParameter'),
  }),
  json: PutRoomSkillParameterRequestSchema,
  response: PutRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.PutSkillAuthorization'),
  }),
  json: PutSkillAuthorizationRequestSchema,
  response: PutSkillAuthorizationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRegisterAVSDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.RegisterAVSDevice'),
  }),
  json: RegisterAVSDeviceRequestSchema,
  response: RegisterAVSDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRejectSkillHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.RejectSkill'),
  }),
  json: RejectSkillRequestSchema,
  response: RejectSkillResponseSchema,
})

export const postXAmzTargetAlexaForBusinessResolveRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.ResolveRoom'),
  }),
  json: ResolveRoomRequestSchema,
  response: ResolveRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRevokeInvitationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.RevokeInvitation'),
  }),
  json: RevokeInvitationRequestSchema,
  response: RevokeInvitationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchAddressBooksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchAddressBooks'),
  }),
  json: SearchAddressBooksRequestSchema,
  response: SearchAddressBooksResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchContactsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchContacts'),
  }),
  json: SearchContactsRequestSchema,
  response: SearchContactsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchDevicesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchDevices'),
  }),
  json: SearchDevicesRequestSchema,
  response: SearchDevicesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchNetworkProfiles'),
  }),
  json: SearchNetworkProfilesRequestSchema,
  response: SearchNetworkProfilesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchProfilesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchProfiles'),
  }),
  json: SearchProfilesRequestSchema,
  response: SearchProfilesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchRoomsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchRooms'),
  }),
  json: SearchRoomsRequestSchema,
  response: SearchRoomsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchSkillGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchSkillGroups'),
  }),
  json: SearchSkillGroupsRequestSchema,
  response: SearchSkillGroupsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchUsersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SearchUsers'),
  }),
  json: SearchUsersRequestSchema,
  response: SearchUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSendAnnouncementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SendAnnouncement'),
  }),
  json: SendAnnouncementRequestSchema,
  response: SendAnnouncementResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSendInvitationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.SendInvitation'),
  }),
  json: SendInvitationRequestSchema,
  response: SendInvitationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessStartDeviceSyncHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.StartDeviceSync'),
  }),
  json: StartDeviceSyncRequestSchema,
  response: StartDeviceSyncResponseSchema,
})

export const postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.StartSmartHomeApplianceDiscovery'),
  }),
  json: StartSmartHomeApplianceDiscoveryRequestSchema,
  response: StartSmartHomeApplianceDiscoveryResponseSchema,
})

export const postXAmzTargetAlexaForBusinessTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateAddressBookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateAddressBook'),
  }),
  json: UpdateAddressBookRequestSchema,
  response: UpdateAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateBusinessReportSchedule'),
  }),
  json: UpdateBusinessReportScheduleRequestSchema,
  response: UpdateBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateConferenceProvider'),
  }),
  json: UpdateConferenceProviderRequestSchema,
  response: UpdateConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateContact'),
  }),
  json: UpdateContactRequestSchema,
  response: UpdateContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateDevice'),
  }),
  json: UpdateDeviceRequestSchema,
  response: UpdateDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateGateway'),
  }),
  json: UpdateGatewayRequestSchema,
  response: UpdateGatewayResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateGatewayGroup'),
  }),
  json: UpdateGatewayGroupRequestSchema,
  response: UpdateGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateNetworkProfile'),
  }),
  json: UpdateNetworkProfileRequestSchema,
  response: UpdateNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateProfile'),
  }),
  json: UpdateProfileRequestSchema,
  response: UpdateProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateRoomHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateRoom'),
  }),
  json: UpdateRoomRequestSchema,
  response: UpdateRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateSkillGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AlexaForBusiness.UpdateSkillGroup'),
  }),
  json: UpdateSkillGroupRequestSchema,
  response: UpdateSkillGroupResponseSchema,
})
