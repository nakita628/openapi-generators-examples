import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApproveSkillResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ApproveSkillResponse' }),
)

export type ApproveSkillResponse = v.InferOutput<typeof ApproveSkillResponseSchema>

export const SkillIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^amzn1\.ask\.skill\.[0-9a-f\-]{1,200})|(^amzn1\.echo-sdk-ams\.app\.[0-9a-f\-]{1,200})/,
    ),
  ),
  v.metadata({ ref: 'SkillId' }),
)

export type SkillId = v.InferOutput<typeof SkillIdSchema>

export const ApproveSkillRequestSchema = v.pipe(
  v.object({
    SkillId: v.intersect([
      SkillIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the skill.')),
    ]),
  }),
  v.metadata({ ref: 'ApproveSkillRequest' }),
)

export type ApproveSkillRequest = v.InferOutput<typeof ApproveSkillRequestSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AssociateContactWithAddressBookResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateContactWithAddressBookResponse' }),
)

export type AssociateContactWithAddressBookResponse = v.InferOutput<
  typeof AssociateContactWithAddressBookResponseSchema
>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const AssociateContactWithAddressBookRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssociateContactWithAddressBookRequest' }),
)

export type AssociateContactWithAddressBookRequest = v.InferOutput<
  typeof AssociateContactWithAddressBookRequestSchema
>

export const AssociateDeviceWithNetworkProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateDeviceWithNetworkProfileResponse' }),
)

export type AssociateDeviceWithNetworkProfileResponse = v.InferOutput<
  typeof AssociateDeviceWithNetworkProfileResponseSchema
>

export const AssociateDeviceWithNetworkProfileRequestSchema = v.pipe(
  v.object({
    DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The device ARN.'))]),
    NetworkProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the network profile to associate with a device.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateDeviceWithNetworkProfileRequest' }),
)

export type AssociateDeviceWithNetworkProfileRequest = v.InferOutput<
  typeof AssociateDeviceWithNetworkProfileRequestSchema
>

export const DeviceNotRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeviceNotRegisteredException' }),
)

export type DeviceNotRegisteredException = v.InferOutput<typeof DeviceNotRegisteredExceptionSchema>

export const AssociateDeviceWithRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateDeviceWithRoomResponse' }),
)

export type AssociateDeviceWithRoomResponse = v.InferOutput<
  typeof AssociateDeviceWithRoomResponseSchema
>

export const AssociateDeviceWithRoomRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AssociateDeviceWithRoomRequest' }),
)

export type AssociateDeviceWithRoomRequest = v.InferOutput<
  typeof AssociateDeviceWithRoomRequestSchema
>

export const AssociateSkillGroupWithRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateSkillGroupWithRoomResponse' }),
)

export type AssociateSkillGroupWithRoomResponse = v.InferOutput<
  typeof AssociateSkillGroupWithRoomResponseSchema
>

export const AssociateSkillGroupWithRoomRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AssociateSkillGroupWithRoomRequest' }),
)

export type AssociateSkillGroupWithRoomRequest = v.InferOutput<
  typeof AssociateSkillGroupWithRoomRequestSchema
>

export const AssociateSkillWithSkillGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateSkillWithSkillGroupResponse' }),
)

export type AssociateSkillWithSkillGroupResponse = v.InferOutput<
  typeof AssociateSkillWithSkillGroupResponseSchema
>

export const AssociateSkillWithSkillGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssociateSkillWithSkillGroupRequest' }),
)

export type AssociateSkillWithSkillGroupRequest = v.InferOutput<
  typeof AssociateSkillWithSkillGroupRequestSchema
>

export const SkillNotLinkedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SkillNotLinkedException' }),
)

export type SkillNotLinkedException = v.InferOutput<typeof SkillNotLinkedExceptionSchema>

export const AssociateSkillWithUsersResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateSkillWithUsersResponse' }),
)

export type AssociateSkillWithUsersResponse = v.InferOutput<
  typeof AssociateSkillWithUsersResponseSchema
>

export const AssociateSkillWithUsersRequestSchema = v.pipe(
  v.object({
    SkillId: v.intersect([
      SkillIdSchema,
      v.pipe(
        v.any(),
        v.description('The private skill ID you want to make available to enrolled users.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateSkillWithUsersRequest' }),
)

export type AssociateSkillWithUsersRequest = v.InferOutput<
  typeof AssociateSkillWithUsersRequestSchema
>

export const CreateAddressBookResponseSchema = v.pipe(
  v.partial(
    v.object({
      AddressBookArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created address book.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAddressBookResponse' }),
)

export type CreateAddressBookResponse = v.InferOutput<typeof CreateAddressBookResponseSchema>

export const AddressBookNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'AddressBookName' }),
)

export type AddressBookName = v.InferOutput<typeof AddressBookNameSchema>

export const AddressBookDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'AddressBookDescription' }),
)

export type AddressBookDescription = v.InferOutput<typeof AddressBookDescriptionSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
      v.minCodePoints(10),
      v.maxCodePoints(150),
    ),
    v.description('A unique, user-specified identifier for the request that ensures idempotency.'),
  ),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateAddressBookRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateAddressBookRequest' }),
)

export type CreateAddressBookRequest = v.InferOutput<typeof CreateAddressBookRequestSchema>

export const AlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyExistsException' }),
)

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const CreateBusinessReportScheduleResponseSchema = v.pipe(
  v.partial(
    v.object({
      ScheduleArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBusinessReportScheduleResponse' }),
)

export type CreateBusinessReportScheduleResponse = v.InferOutput<
  typeof CreateBusinessReportScheduleResponseSchema
>

export const BusinessReportScheduleNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'BusinessReportScheduleName' }),
)

export type BusinessReportScheduleName = v.InferOutput<typeof BusinessReportScheduleNameSchema>

export const CustomerS3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9-\.]{3,63}/)),
  v.metadata({ ref: 'CustomerS3BucketName' }),
)

export type CustomerS3BucketName = v.InferOutput<typeof CustomerS3BucketNameSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[A-Za-z0-9!_\-\.\*'()\/]*/),
    v.minCodePoints(0),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'S3KeyPrefix' }),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const BusinessReportFormatSchema = v.pipe(
  v.picklist(['CSV', 'CSV_ZIP']),
  v.metadata({ ref: 'BusinessReportFormat' }),
)

export type BusinessReportFormat = v.InferOutput<typeof BusinessReportFormatSchema>

export const BusinessReportIntervalSchema = v.pipe(
  v.picklist(['ONE_DAY', 'ONE_WEEK', 'THIRTY_DAYS']),
  v.metadata({ ref: 'BusinessReportInterval' }),
)

export type BusinessReportInterval = v.InferOutput<typeof BusinessReportIntervalSchema>

export const BusinessReportContentRangeSchema = v.pipe(
  v.pipe(
    v.object({
      Interval: v.intersect([
        BusinessReportIntervalSchema,
        v.pipe(v.any(), v.description('The interval of the content range.')),
      ]),
    }),
    v.description('The content range of the report.'),
  ),
  v.metadata({ ref: 'BusinessReportContentRange' }),
)

export type BusinessReportContentRange = v.InferOutput<typeof BusinessReportContentRangeSchema>

export const DateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{4}\-(0?[1-9]|1[012])\-(0?[1-9]|[12][0-9]|3[01])$/)),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BusinessReportRecurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartDate: v.intersect([DateSchema, v.pipe(v.any(), v.description('The start date.'))]),
      }),
    ),
    v.description('The recurrence of the reports.'),
  ),
  v.metadata({ ref: 'BusinessReportRecurrence' }),
)

export type BusinessReportRecurrence = v.InferOutput<typeof BusinessReportRecurrenceSchema>

export const CreateBusinessReportScheduleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateBusinessReportScheduleRequest' }),
)

export type CreateBusinessReportScheduleRequest = v.InferOutput<
  typeof CreateBusinessReportScheduleRequestSchema
>

export const CreateConferenceProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConferenceProviderArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly-created conference provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConferenceProviderResponse' }),
)

export type CreateConferenceProviderResponse = v.InferOutput<
  typeof CreateConferenceProviderResponseSchema
>

export const ConferenceProviderNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'ConferenceProviderName' }),
)

export type ConferenceProviderName = v.InferOutput<typeof ConferenceProviderNameSchema>

export const ConferenceProviderTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ConferenceProviderType' }),
)

export type ConferenceProviderType = v.InferOutput<typeof ConferenceProviderTypeSchema>

export const EndpointSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const CommsProtocolSchema = v.pipe(
  v.picklist(['SIP', 'SIPS', 'H323']),
  v.metadata({ ref: 'CommsProtocol' }),
)

export type CommsProtocol = v.InferOutput<typeof CommsProtocolSchema>

export const IPDialInSchema = v.pipe(
  v.pipe(
    v.object({
      Endpoint: v.intersect([EndpointSchema, v.pipe(v.any(), v.description('The IP address.'))]),
      CommsProtocol: v.intersect([
        CommsProtocolSchema,
        v.pipe(v.any(), v.description('The protocol, including SIP, SIPS, and H323.')),
      ]),
    }),
    v.description('The IP endpoint and protocol for calling.'),
  ),
  v.metadata({ ref: 'IPDialIn' }),
)

export type IPDialIn = v.InferOutput<typeof IPDialInSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{1,3}/)),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const OutboundPhoneNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{10}/)),
  v.metadata({ ref: 'OutboundPhoneNumber' }),
)

export type OutboundPhoneNumber = v.InferOutput<typeof OutboundPhoneNumberSchema>

export const OneClickIdDelaySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
  v.metadata({ ref: 'OneClickIdDelay' }),
)

export type OneClickIdDelay = v.InferOutput<typeof OneClickIdDelaySchema>

export const OneClickPinDelaySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
  v.metadata({ ref: 'OneClickPinDelay' }),
)

export type OneClickPinDelay = v.InferOutput<typeof OneClickPinDelaySchema>

export const PSTNDialInSchema = v.pipe(
  v.pipe(
    v.object({
      CountryCode: v.intersect([
        CountryCodeSchema,
        v.pipe(v.any(), v.description('The zip code.')),
      ]),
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
  ),
  v.metadata({ ref: 'PSTNDialIn' }),
)

export type PSTNDialIn = v.InferOutput<typeof PSTNDialInSchema>

export const RequirePinSchema = v.pipe(
  v.picklist(['YES', 'NO', 'OPTIONAL']),
  v.metadata({ ref: 'RequirePin' }),
)

export type RequirePin = v.InferOutput<typeof RequirePinSchema>

export const MeetingSettingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MeetingSetting' }),
)

export type MeetingSetting = v.InferOutput<typeof MeetingSettingSchema>

export const CreateConferenceProviderRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateConferenceProviderRequest' }),
)

export type CreateConferenceProviderRequest = v.InferOutput<
  typeof CreateConferenceProviderRequestSchema
>

export const CreateContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContactArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created address book.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateContactResponse' }),
)

export type CreateContactResponse = v.InferOutput<typeof CreateContactResponseSchema>

export const ContactNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ContactName' }),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const RawPhoneNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/),
    v.minCodePoints(0),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'RawPhoneNumber' }),
)

export type RawPhoneNumber = v.InferOutput<typeof RawPhoneNumberSchema>

export const PhoneNumberTypeSchema = v.pipe(
  v.picklist(['MOBILE', 'WORK', 'HOME']),
  v.metadata({ ref: 'PhoneNumberType' }),
)

export type PhoneNumberType = v.InferOutput<typeof PhoneNumberTypeSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = v.pipe(
  v.pipe(v.array(PhoneNumberSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'PhoneNumberList' }),
)

export type PhoneNumberList = v.InferOutput<typeof PhoneNumberListSchema>

export const SipUriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^sip[s]?:([^@:]+)\@([^@]+)$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'SipUri' }),
)

export type SipUri = v.InferOutput<typeof SipUriSchema>

export const SipTypeSchema = v.pipe(v.literal('WORK'), v.metadata({ ref: 'SipType' }))

export type SipType = v.InferOutput<typeof SipTypeSchema>

export const SipAddressSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SipAddress' }),
)

export type SipAddress = v.InferOutput<typeof SipAddressSchema>

export const SipAddressListSchema = v.pipe(
  v.pipe(v.array(SipAddressSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'SipAddressList' }),
)

export type SipAddressList = v.InferOutput<typeof SipAddressListSchema>

export const CreateContactRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateContactRequest' }),
)

export type CreateContactRequest = v.InferOutput<typeof CreateContactRequestSchema>

export const CreateGatewayGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      GatewayGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the created gateway group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGatewayGroupResponse' }),
)

export type CreateGatewayGroupResponse = v.InferOutput<typeof CreateGatewayGroupResponseSchema>

export const GatewayGroupNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'GatewayGroupName' }),
)

export type GatewayGroupName = v.InferOutput<typeof GatewayGroupNameSchema>

export const GatewayGroupDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
  v.metadata({ ref: 'GatewayGroupDescription' }),
)

export type GatewayGroupDescription = v.InferOutput<typeof GatewayGroupDescriptionSchema>

export const CreateGatewayGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateGatewayGroupRequest' }),
)

export type CreateGatewayGroupRequest = v.InferOutput<typeof CreateGatewayGroupRequestSchema>

export const CreateNetworkProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      NetworkProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateNetworkProfileResponse' }),
)

export type CreateNetworkProfileResponse = v.InferOutput<typeof CreateNetworkProfileResponseSchema>

export const NetworkProfileNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'NetworkProfileName' }),
)

export type NetworkProfileName = v.InferOutput<typeof NetworkProfileNameSchema>

export const NetworkProfileDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'NetworkProfileDescription' }),
)

export type NetworkProfileDescription = v.InferOutput<typeof NetworkProfileDescriptionSchema>

export const NetworkSsidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'NetworkSsid' }),
)

export type NetworkSsid = v.InferOutput<typeof NetworkSsidSchema>

export const NetworkSecurityTypeSchema = v.pipe(
  v.picklist(['OPEN', 'WEP', 'WPA_PSK', 'WPA2_PSK', 'WPA2_ENTERPRISE']),
  v.metadata({ ref: 'NetworkSecurityType' }),
)

export type NetworkSecurityType = v.InferOutput<typeof NetworkSecurityTypeSchema>

export const NetworkEapMethodSchema = v.pipe(
  v.literal('EAP_TLS'),
  v.metadata({ ref: 'NetworkEapMethod' }),
)

export type NetworkEapMethod = v.InferOutput<typeof NetworkEapMethodSchema>

export const CurrentWiFiPasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\x00-\x7F]*/), v.minCodePoints(5), v.maxCodePoints(128)),
  v.metadata({ ref: 'CurrentWiFiPassword' }),
)

export type CurrentWiFiPassword = v.InferOutput<typeof CurrentWiFiPasswordSchema>

export const NextWiFiPasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^$)|([\x00-\x7F]{5,})/), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'NextWiFiPassword' }),
)

export type NextWiFiPassword = v.InferOutput<typeof NextWiFiPasswordSchema>

export const TrustAnchorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
    ),
  ),
  v.metadata({ ref: 'TrustAnchor' }),
)

export type TrustAnchor = v.InferOutput<typeof TrustAnchorSchema>

export const TrustAnchorListSchema = v.pipe(
  v.pipe(v.array(TrustAnchorSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'TrustAnchorList' }),
)

export type TrustAnchorList = v.InferOutput<typeof TrustAnchorListSchema>

export const CreateNetworkProfileRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateNetworkProfileRequest' }),
)

export type CreateNetworkProfileRequest = v.InferOutput<typeof CreateNetworkProfileRequestSchema>

export const InvalidCertificateAuthorityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCertificateAuthorityException' }),
)

export type InvalidCertificateAuthorityException = v.InferOutput<
  typeof InvalidCertificateAuthorityExceptionSchema
>

export const InvalidServiceLinkedRoleStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidServiceLinkedRoleStateException' }),
)

export type InvalidServiceLinkedRoleStateException = v.InferOutput<
  typeof InvalidServiceLinkedRoleStateExceptionSchema
>

export const CreateProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the newly created room profile in the response.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProfileResponse' }),
)

export type CreateProfileResponse = v.InferOutput<typeof CreateProfileResponseSchema>

export const ProfileNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ProfileName' }),
)

export type ProfileName = v.InferOutput<typeof ProfileNameSchema>

export const TimezoneSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Timezone' }),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const AddressSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const DistanceUnitSchema = v.pipe(
  v.picklist(['METRIC', 'IMPERIAL']),
  v.metadata({ ref: 'DistanceUnit' }),
)

export type DistanceUnit = v.InferOutput<typeof DistanceUnitSchema>

export const TemperatureUnitSchema = v.pipe(
  v.picklist(['FAHRENHEIT', 'CELSIUS']),
  v.metadata({ ref: 'TemperatureUnit' }),
)

export type TemperatureUnit = v.InferOutput<typeof TemperatureUnitSchema>

export const WakeWordSchema = v.pipe(
  v.picklist(['ALEXA', 'AMAZON', 'ECHO', 'COMPUTER']),
  v.metadata({ ref: 'WakeWord' }),
)

export type WakeWord = v.InferOutput<typeof WakeWordSchema>

export const DeviceLocaleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceLocale' }),
)

export type DeviceLocale = v.InferOutput<typeof DeviceLocaleSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const MaxVolumeLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxVolumeLimit' }),
)

export type MaxVolumeLimit = v.InferOutput<typeof MaxVolumeLimitSchema>

export const MinutesSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Minutes' }))

export type Minutes = v.InferOutput<typeof MinutesSchema>

export const EndOfMeetingReminderMinutesListSchema = v.pipe(
  v.pipe(v.array(MinutesSchema), v.length(1)),
  v.metadata({ ref: 'EndOfMeetingReminderMinutesList' }),
)

export type EndOfMeetingReminderMinutesList = v.InferOutput<
  typeof EndOfMeetingReminderMinutesListSchema
>

export const EndOfMeetingReminderTypeSchema = v.pipe(
  v.picklist(['ANNOUNCEMENT_TIME_CHECK', 'ANNOUNCEMENT_VARIABLE_TIME_LEFT', 'CHIME', 'KNOCK']),
  v.metadata({ ref: 'EndOfMeetingReminderType' }),
)

export type EndOfMeetingReminderType = v.InferOutput<typeof EndOfMeetingReminderTypeSchema>

export const CreateEndOfMeetingReminderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateEndOfMeetingReminder' }),
)

export type CreateEndOfMeetingReminder = v.InferOutput<typeof CreateEndOfMeetingReminderSchema>

export const CreateInstantBookingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateInstantBooking' }),
)

export type CreateInstantBooking = v.InferOutput<typeof CreateInstantBookingSchema>

export const CreateRequireCheckInSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateRequireCheckIn' }),
)

export type CreateRequireCheckIn = v.InferOutput<typeof CreateRequireCheckInSchema>

export const CreateMeetingRoomConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateMeetingRoomConfiguration' }),
)

export type CreateMeetingRoomConfiguration = v.InferOutput<
  typeof CreateMeetingRoomConfigurationSchema
>

export const CreateProfileRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateProfileRequest' }),
)

export type CreateProfileRequest = v.InferOutput<typeof CreateProfileRequestSchema>

export const CreateRoomResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created room in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRoomResponse' }),
)

export type CreateRoomResponse = v.InferOutput<typeof CreateRoomResponseSchema>

export const RoomNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'RoomName' }),
)

export type RoomName = v.InferOutput<typeof RoomNameSchema>

export const RoomDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'RoomDescription' }),
)

export type RoomDescription = v.InferOutput<typeof RoomDescriptionSchema>

export const ProviderCalendarIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'ProviderCalendarId' }),
)

export type ProviderCalendarId = v.InferOutput<typeof ProviderCalendarIdSchema>

export const CreateRoomRequestSchema = v.pipe(
  v.object({
    RoomName: v.intersect([
      RoomNameSchema,
      v.pipe(v.any(), v.description('The name for the room.')),
    ]),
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
  }),
  v.metadata({ ref: 'CreateRoomRequest' }),
)

export type CreateRoomRequest = v.InferOutput<typeof CreateRoomRequestSchema>

export const CreateSkillGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created skill group in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSkillGroupResponse' }),
)

export type CreateSkillGroupResponse = v.InferOutput<typeof CreateSkillGroupResponseSchema>

export const SkillGroupNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'SkillGroupName' }),
)

export type SkillGroupName = v.InferOutput<typeof SkillGroupNameSchema>

export const SkillGroupDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'SkillGroupDescription' }),
)

export type SkillGroupDescription = v.InferOutput<typeof SkillGroupDescriptionSchema>

export const CreateSkillGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSkillGroupRequest' }),
)

export type CreateSkillGroupRequest = v.InferOutput<typeof CreateSkillGroupRequestSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the newly created user in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUserResponse' }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const UserUserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9@_+.-]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'user_UserId' }),
)

export type UserUserId = v.InferOutput<typeof UserUserIdSchema>

export const UserFirstNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u),
    v.minCodePoints(0),
    v.maxCodePoints(30),
  ),
  v.metadata({ ref: 'user_FirstName' }),
)

export type UserFirstName = v.InferOutput<typeof UserFirstNameSchema>

export const UserLastNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u),
    v.minCodePoints(0),
    v.maxCodePoints(30),
  ),
  v.metadata({ ref: 'user_LastName' }),
)

export type UserLastName = v.InferOutput<typeof UserLastNameSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /([0-9a-zA-Z]([+-.\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\w]*[0-9a-zA-Z]+)*\.)+[a-zA-Z]{2,9})/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    UserId: v.intersect([
      UserUserIdSchema,
      v.pipe(v.any(), v.description('The ARN for the user.')),
    ]),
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
  }),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteAddressBookResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAddressBookResponse' }),
)

export type DeleteAddressBookResponse = v.InferOutput<typeof DeleteAddressBookResponseSchema>

export const DeleteAddressBookRequestSchema = v.pipe(
  v.object({
    AddressBookArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the address book to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteAddressBookRequest' }),
)

export type DeleteAddressBookRequest = v.InferOutput<typeof DeleteAddressBookRequestSchema>

export const DeleteBusinessReportScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBusinessReportScheduleResponse' }),
)

export type DeleteBusinessReportScheduleResponse = v.InferOutput<
  typeof DeleteBusinessReportScheduleResponseSchema
>

export const DeleteBusinessReportScheduleRequestSchema = v.pipe(
  v.object({
    ScheduleArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the business report schedule.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteBusinessReportScheduleRequest' }),
)

export type DeleteBusinessReportScheduleRequest = v.InferOutput<
  typeof DeleteBusinessReportScheduleRequestSchema
>

export const DeleteConferenceProviderResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConferenceProviderResponse' }),
)

export type DeleteConferenceProviderResponse = v.InferOutput<
  typeof DeleteConferenceProviderResponseSchema
>

export const DeleteConferenceProviderRequestSchema = v.pipe(
  v.object({
    ConferenceProviderArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the conference provider.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConferenceProviderRequest' }),
)

export type DeleteConferenceProviderRequest = v.InferOutput<
  typeof DeleteConferenceProviderRequestSchema
>

export const DeleteContactResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContactResponse' }),
)

export type DeleteContactResponse = v.InferOutput<typeof DeleteContactResponseSchema>

export const DeleteContactRequestSchema = v.pipe(
  v.object({
    ContactArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteContactRequest' }),
)

export type DeleteContactRequest = v.InferOutput<typeof DeleteContactRequestSchema>

export const DeleteDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceResponse' }),
)

export type DeleteDeviceResponse = v.InferOutput<typeof DeleteDeviceResponseSchema>

export const DeleteDeviceRequestSchema = v.pipe(
  v.object({
    DeviceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device for which to request details.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDeviceRequest' }),
)

export type DeleteDeviceRequest = v.InferOutput<typeof DeleteDeviceRequestSchema>

export const DeleteDeviceUsageDataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceUsageDataResponse' }),
)

export type DeleteDeviceUsageDataResponse = v.InferOutput<
  typeof DeleteDeviceUsageDataResponseSchema
>

export const DeviceUsageTypeSchema = v.pipe(
  v.literal('VOICE'),
  v.metadata({ ref: 'DeviceUsageType' }),
)

export type DeviceUsageType = v.InferOutput<typeof DeviceUsageTypeSchema>

export const DeleteDeviceUsageDataRequestSchema = v.pipe(
  v.object({
    DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
    DeviceUsageType: v.intersect([
      DeviceUsageTypeSchema,
      v.pipe(v.any(), v.description('The type of usage data to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDeviceUsageDataRequest' }),
)

export type DeleteDeviceUsageDataRequest = v.InferOutput<typeof DeleteDeviceUsageDataRequestSchema>

export const DeleteGatewayGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGatewayGroupResponse' }),
)

export type DeleteGatewayGroupResponse = v.InferOutput<typeof DeleteGatewayGroupResponseSchema>

export const DeleteGatewayGroupRequestSchema = v.pipe(
  v.object({
    GatewayGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the gateway group to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteGatewayGroupRequest' }),
)

export type DeleteGatewayGroupRequest = v.InferOutput<typeof DeleteGatewayGroupRequestSchema>

export const ResourceAssociatedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAssociatedException' }),
)

export type ResourceAssociatedException = v.InferOutput<typeof ResourceAssociatedExceptionSchema>

export const DeleteNetworkProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNetworkProfileResponse' }),
)

export type DeleteNetworkProfileResponse = v.InferOutput<typeof DeleteNetworkProfileResponseSchema>

export const DeleteNetworkProfileRequestSchema = v.pipe(
  v.object({
    NetworkProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteNetworkProfileRequest' }),
)

export type DeleteNetworkProfileRequest = v.InferOutput<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProfileResponse' }),
)

export type DeleteProfileResponse = v.InferOutput<typeof DeleteProfileResponseSchema>

export const DeleteProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the room profile to delete. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteProfileRequest' }),
)

export type DeleteProfileRequest = v.InferOutput<typeof DeleteProfileRequestSchema>

export const DeleteRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRoomResponse' }),
)

export type DeleteRoomResponse = v.InferOutput<typeof DeleteRoomResponseSchema>

export const DeleteRoomRequestSchema = v.pipe(
  v.partial(
    v.object({
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the room to delete. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRoomRequest' }),
)

export type DeleteRoomRequest = v.InferOutput<typeof DeleteRoomRequestSchema>

export const DeleteRoomSkillParameterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRoomSkillParameterResponse' }),
)

export type DeleteRoomSkillParameterResponse = v.InferOutput<
  typeof DeleteRoomSkillParameterResponseSchema
>

export const RoomSkillParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'RoomSkillParameterKey' }),
)

export type RoomSkillParameterKey = v.InferOutput<typeof RoomSkillParameterKeySchema>

export const DeleteRoomSkillParameterRequestSchema = v.pipe(
  v.object({
    RoomArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the room from which to remove the room skill parameter details.',
          ),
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
  }),
  v.metadata({ ref: 'DeleteRoomSkillParameterRequest' }),
)

export type DeleteRoomSkillParameterRequest = v.InferOutput<
  typeof DeleteRoomSkillParameterRequestSchema
>

export const DeleteSkillAuthorizationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSkillAuthorizationResponse' }),
)

export type DeleteSkillAuthorizationResponse = v.InferOutput<
  typeof DeleteSkillAuthorizationResponseSchema
>

export const DeleteSkillAuthorizationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteSkillAuthorizationRequest' }),
)

export type DeleteSkillAuthorizationRequest = v.InferOutput<
  typeof DeleteSkillAuthorizationRequestSchema
>

export const DeleteSkillGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSkillGroupResponse' }),
)

export type DeleteSkillGroupResponse = v.InferOutput<typeof DeleteSkillGroupResponseSchema>

export const DeleteSkillGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the skill group to delete. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSkillGroupRequest' }),
)

export type DeleteSkillGroupRequest = v.InferOutput<typeof DeleteSkillGroupRequestSchema>

export const DeleteUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserResponse' }),
)

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const EnrollmentIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'EnrollmentId' }),
)

export type EnrollmentId = v.InferOutput<typeof EnrollmentIdSchema>

export const DeleteUserRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeleteUserRequest' }),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DisassociateContactFromAddressBookResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateContactFromAddressBookResponse' }),
)

export type DisassociateContactFromAddressBookResponse = v.InferOutput<
  typeof DisassociateContactFromAddressBookResponseSchema
>

export const DisassociateContactFromAddressBookRequestSchema = v.pipe(
  v.object({
    ContactArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the contact to disassociate from an address book.'),
      ),
    ]),
    AddressBookArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the address from which to disassociate the contact.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateContactFromAddressBookRequest' }),
)

export type DisassociateContactFromAddressBookRequest = v.InferOutput<
  typeof DisassociateContactFromAddressBookRequestSchema
>

export const DisassociateDeviceFromRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateDeviceFromRoomResponse' }),
)

export type DisassociateDeviceFromRoomResponse = v.InferOutput<
  typeof DisassociateDeviceFromRoomResponseSchema
>

export const DisassociateDeviceFromRoomRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeviceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the device to disassociate from a room. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateDeviceFromRoomRequest' }),
)

export type DisassociateDeviceFromRoomRequest = v.InferOutput<
  typeof DisassociateDeviceFromRoomRequestSchema
>

export const DisassociateSkillFromSkillGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSkillFromSkillGroupResponse' }),
)

export type DisassociateSkillFromSkillGroupResponse = v.InferOutput<
  typeof DisassociateSkillFromSkillGroupResponseSchema
>

export const DisassociateSkillFromSkillGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DisassociateSkillFromSkillGroupRequest' }),
)

export type DisassociateSkillFromSkillGroupRequest = v.InferOutput<
  typeof DisassociateSkillFromSkillGroupRequestSchema
>

export const DisassociateSkillFromUsersResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSkillFromUsersResponse' }),
)

export type DisassociateSkillFromUsersResponse = v.InferOutput<
  typeof DisassociateSkillFromUsersResponseSchema
>

export const DisassociateSkillFromUsersRequestSchema = v.pipe(
  v.object({
    SkillId: v.intersect([
      SkillIdSchema,
      v.pipe(
        v.any(),
        v.description(' The private skill ID you want to make unavailable for enrolled users.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateSkillFromUsersRequest' }),
)

export type DisassociateSkillFromUsersRequest = v.InferOutput<
  typeof DisassociateSkillFromUsersRequestSchema
>

export const DisassociateSkillGroupFromRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSkillGroupFromRoomResponse' }),
)

export type DisassociateSkillGroupFromRoomResponse = v.InferOutput<
  typeof DisassociateSkillGroupFromRoomResponseSchema
>

export const DisassociateSkillGroupFromRoomRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DisassociateSkillGroupFromRoomRequest' }),
)

export type DisassociateSkillGroupFromRoomRequest = v.InferOutput<
  typeof DisassociateSkillGroupFromRoomRequestSchema
>

export const ForgetSmartHomeAppliancesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ForgetSmartHomeAppliancesResponse' }),
)

export type ForgetSmartHomeAppliancesResponse = v.InferOutput<
  typeof ForgetSmartHomeAppliancesResponseSchema
>

export const ForgetSmartHomeAppliancesRequestSchema = v.pipe(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The room that the appliances are associated with.')),
    ]),
  }),
  v.metadata({ ref: 'ForgetSmartHomeAppliancesRequest' }),
)

export type ForgetSmartHomeAppliancesRequest = v.InferOutput<
  typeof ForgetSmartHomeAppliancesRequestSchema
>

export const AddressBookSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AddressBook' }),
)

export type AddressBook = v.InferOutput<typeof AddressBookSchema>

export const GetAddressBookResponseSchema = v.pipe(
  v.partial(
    v.object({
      AddressBook: v.intersect([
        AddressBookSchema,
        v.pipe(v.any(), v.description('The details of the requested address book.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAddressBookResponse' }),
)

export type GetAddressBookResponse = v.InferOutput<typeof GetAddressBookResponseSchema>

export const GetAddressBookRequestSchema = v.pipe(
  v.object({
    AddressBookArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the address book for which to request details.')),
    ]),
  }),
  v.metadata({ ref: 'GetAddressBookRequest' }),
)

export type GetAddressBookRequest = v.InferOutput<typeof GetAddressBookRequestSchema>

export const ConferencePreferenceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ConferencePreference' }),
)

export type ConferencePreference = v.InferOutput<typeof ConferencePreferenceSchema>

export const GetConferencePreferenceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Preference: v.intersect([
        ConferencePreferenceSchema,
        v.pipe(v.any(), v.description('The conference preference.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConferencePreferenceResponse' }),
)

export type GetConferencePreferenceResponse = v.InferOutput<
  typeof GetConferencePreferenceResponseSchema
>

export const GetConferencePreferenceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConferencePreferenceRequest' }),
)

export type GetConferencePreferenceRequest = v.InferOutput<
  typeof GetConferencePreferenceRequestSchema
>

export const ConferenceProviderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ConferenceProvider' }),
)

export type ConferenceProvider = v.InferOutput<typeof ConferenceProviderSchema>

export const GetConferenceProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConferenceProvider: v.intersect([
        ConferenceProviderSchema,
        v.pipe(v.any(), v.description('The conference provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConferenceProviderResponse' }),
)

export type GetConferenceProviderResponse = v.InferOutput<
  typeof GetConferenceProviderResponseSchema
>

export const GetConferenceProviderRequestSchema = v.pipe(
  v.object({
    ConferenceProviderArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the newly created conference provider.')),
    ]),
  }),
  v.metadata({ ref: 'GetConferenceProviderRequest' }),
)

export type GetConferenceProviderRequest = v.InferOutput<typeof GetConferenceProviderRequestSchema>

export const ContactSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const GetContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      Contact: v.intersect([
        ContactSchema,
        v.pipe(v.any(), v.description('The details of the requested contact.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetContactResponse' }),
)

export type GetContactResponse = v.InferOutput<typeof GetContactResponseSchema>

export const GetContactRequestSchema = v.pipe(
  v.object({
    ContactArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the contact for which to request details.')),
    ]),
  }),
  v.metadata({ ref: 'GetContactRequest' }),
)

export type GetContactRequest = v.InferOutput<typeof GetContactRequestSchema>

export const DeviceSerialNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,200}/)),
  v.metadata({ ref: 'DeviceSerialNumber' }),
)

export type DeviceSerialNumber = v.InferOutput<typeof DeviceSerialNumberSchema>

export const DeviceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,200}/)),
  v.metadata({ ref: 'DeviceType' }),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(2),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'DeviceName' }),
)

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const SoftwareVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'SoftwareVersion' }))

export type SoftwareVersion = v.InferOutput<typeof SoftwareVersionSchema>

export const MacAddressSchema = v.pipe(v.string(), v.metadata({ ref: 'MacAddress' }))

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const DeviceStatusSchema = v.pipe(
  v.picklist(['READY', 'PENDING', 'WAS_OFFLINE', 'DEREGISTERED', 'FAILED']),
  v.metadata({ ref: 'DeviceStatus' }),
)

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const FeatureSchema = v.pipe(
  v.picklist([
    'BLUETOOTH',
    'VOLUME',
    'NOTIFICATIONS',
    'LISTS',
    'SKILLS',
    'NETWORK_PROFILE',
    'SETTINGS',
    'ALL',
  ]),
  v.metadata({ ref: 'Feature' }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const DeviceStatusDetailCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DeviceStatusDetailCode' }),
)

export type DeviceStatusDetailCode = v.InferOutput<typeof DeviceStatusDetailCodeSchema>

export const DeviceStatusDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeviceStatusDetail' }),
)

export type DeviceStatusDetail = v.InferOutput<typeof DeviceStatusDetailSchema>

export const DeviceStatusDetailsSchema = v.pipe(
  v.array(DeviceStatusDetailSchema),
  v.metadata({ ref: 'DeviceStatusDetails' }),
)

export type DeviceStatusDetails = v.InferOutput<typeof DeviceStatusDetailsSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['ONLINE', 'OFFLINE']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionStatusUpdatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ConnectionStatusUpdatedTime' }),
)

export type ConnectionStatusUpdatedTime = v.InferOutput<typeof ConnectionStatusUpdatedTimeSchema>

export const DeviceStatusInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeviceStatusInfo' }),
)

export type DeviceStatusInfo = v.InferOutput<typeof DeviceStatusInfoSchema>

export const CertificateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CertificateTime' }),
)

export type CertificateTime = v.InferOutput<typeof CertificateTimeSchema>

export const DeviceNetworkProfileInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkProfileArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the network profile associated with a device.'),
          ),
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
  ),
  v.metadata({ ref: 'DeviceNetworkProfileInfo' }),
)

export type DeviceNetworkProfileInfo = v.InferOutput<typeof DeviceNetworkProfileInfoSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const GetDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('The details of the device requested. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceResponse' }),
)

export type GetDeviceResponse = v.InferOutput<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeviceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the device for which to request details. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceRequest' }),
)

export type GetDeviceRequest = v.InferOutput<typeof GetDeviceRequestSchema>

export const GatewayNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(253),
  ),
  v.metadata({ ref: 'GatewayName' }),
)

export type GatewayName = v.InferOutput<typeof GatewayNameSchema>

export const GatewayDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'GatewayDescription' }),
)

export type GatewayDescription = v.InferOutput<typeof GatewayDescriptionSchema>

export const GatewayVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'GatewayVersion' }),
)

export type GatewayVersion = v.InferOutput<typeof GatewayVersionSchema>

export const GatewaySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Gateway' }),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const GetGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      Gateway: v.intersect([
        GatewaySchema,
        v.pipe(v.any(), v.description('The details of the gateway.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGatewayResponse' }),
)

export type GetGatewayResponse = v.InferOutput<typeof GetGatewayResponseSchema>

export const GetGatewayRequestSchema = v.pipe(
  v.object({
    GatewayArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the gateway to get.')),
    ]),
  }),
  v.metadata({ ref: 'GetGatewayRequest' }),
)

export type GetGatewayRequest = v.InferOutput<typeof GetGatewayRequestSchema>

export const GatewayGroupSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GatewayGroup' }),
)

export type GatewayGroup = v.InferOutput<typeof GatewayGroupSchema>

export const GetGatewayGroupResponseSchema = v.pipe(
  v.partial(v.object({ GatewayGroup: GatewayGroupSchema })),
  v.metadata({ ref: 'GetGatewayGroupResponse' }),
)

export type GetGatewayGroupResponse = v.InferOutput<typeof GetGatewayGroupResponseSchema>

export const GetGatewayGroupRequestSchema = v.pipe(
  v.object({
    GatewayGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the gateway group to get.')),
    ]),
  }),
  v.metadata({ ref: 'GetGatewayGroupRequest' }),
)

export type GetGatewayGroupRequest = v.InferOutput<typeof GetGatewayGroupRequestSchema>

export const OrganizationNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'OrganizationName' }),
)

export type OrganizationName = v.InferOutput<typeof OrganizationNameSchema>

export const ShortSkillIdListSchema = v.pipe(
  v.pipe(v.array(SkillIdSchema), v.minLength(0), v.maxLength(3)),
  v.metadata({ ref: 'ShortSkillIdList' }),
)

export type ShortSkillIdList = v.InferOutput<typeof ShortSkillIdListSchema>

export const GetInvitationConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetInvitationConfigurationResponse' }),
)

export type GetInvitationConfigurationResponse = v.InferOutput<
  typeof GetInvitationConfigurationResponseSchema
>

export const GetInvitationConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetInvitationConfigurationRequest' }),
)

export type GetInvitationConfigurationRequest = v.InferOutput<
  typeof GetInvitationConfigurationRequestSchema
>

export const NetworkProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkProfileArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the network profile associated with a device.'),
          ),
        ]),
        NetworkProfileName: v.intersect([
          NetworkProfileNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the network profile associated with a device.'),
          ),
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
  ),
  v.metadata({ ref: 'NetworkProfile' }),
)

export type NetworkProfile = v.InferOutput<typeof NetworkProfileSchema>

export const GetNetworkProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      NetworkProfile: v.intersect([
        NetworkProfileSchema,
        v.pipe(v.any(), v.description('The network profile associated with a device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetNetworkProfileResponse' }),
)

export type GetNetworkProfileResponse = v.InferOutput<typeof GetNetworkProfileResponseSchema>

export const GetNetworkProfileRequestSchema = v.pipe(
  v.object({
    NetworkProfileArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the network profile associated with a device.')),
    ]),
  }),
  v.metadata({ ref: 'GetNetworkProfileRequest' }),
)

export type GetNetworkProfileRequest = v.InferOutput<typeof GetNetworkProfileRequestSchema>

export const InvalidSecretsManagerResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSecretsManagerResourceException' }),
)

export type InvalidSecretsManagerResourceException = v.InferOutput<
  typeof InvalidSecretsManagerResourceExceptionSchema
>

export const EndOfMeetingReminderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EndOfMeetingReminder' }),
)

export type EndOfMeetingReminder = v.InferOutput<typeof EndOfMeetingReminderSchema>

export const InstantBookingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstantBooking' }),
)

export type InstantBooking = v.InferOutput<typeof InstantBookingSchema>

export const RequireCheckInSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RequireCheckIn' }),
)

export type RequireCheckIn = v.InferOutput<typeof RequireCheckInSchema>

export const MeetingRoomConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MeetingRoomConfiguration' }),
)

export type MeetingRoomConfiguration = v.InferOutput<typeof MeetingRoomConfigurationSchema>

export const ProfileSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const GetProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      Profile: v.intersect([
        ProfileSchema,
        v.pipe(v.any(), v.description('The details of the room profile requested. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProfileResponse' }),
)

export type GetProfileResponse = v.InferOutput<typeof GetProfileResponseSchema>

export const GetProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      ProfileArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the room profile for which to request details. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProfileRequest' }),
)

export type GetProfileRequest = v.InferOutput<typeof GetProfileRequestSchema>

export const RoomSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const GetRoomResponseSchema = v.pipe(
  v.partial(
    v.object({
      Room: v.intersect([
        RoomSchema,
        v.pipe(v.any(), v.description('The details of the room requested.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRoomResponse' }),
)

export type GetRoomResponse = v.InferOutput<typeof GetRoomResponseSchema>

export const GetRoomRequestSchema = v.pipe(
  v.partial(
    v.object({
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the room for which to request details. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRoomRequest' }),
)

export type GetRoomRequest = v.InferOutput<typeof GetRoomRequestSchema>

export const RoomSkillParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'RoomSkillParameterValue' }),
)

export type RoomSkillParameterValue = v.InferOutput<typeof RoomSkillParameterValueSchema>

export const RoomSkillParameterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RoomSkillParameter' }),
)

export type RoomSkillParameter = v.InferOutput<typeof RoomSkillParameterSchema>

export const GetRoomSkillParameterResponseSchema = v.pipe(
  v.partial(
    v.object({
      RoomSkillParameter: v.intersect([
        RoomSkillParameterSchema,
        v.pipe(
          v.any(),
          v.description('The details of the room skill parameter requested. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRoomSkillParameterResponse' }),
)

export type GetRoomSkillParameterResponse = v.InferOutput<
  typeof GetRoomSkillParameterResponseSchema
>

export const GetRoomSkillParameterRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetRoomSkillParameterRequest' }),
)

export type GetRoomSkillParameterRequest = v.InferOutput<typeof GetRoomSkillParameterRequestSchema>

export const SkillGroupSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkillGroup' }),
)

export type SkillGroup = v.InferOutput<typeof SkillGroupSchema>

export const GetSkillGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroup: v.intersect([
        SkillGroupSchema,
        v.pipe(v.any(), v.description('The details of the skill group requested. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSkillGroupResponse' }),
)

export type GetSkillGroupResponse = v.InferOutput<typeof GetSkillGroupResponseSchema>

export const GetSkillGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      SkillGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the skill group for which to get details. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSkillGroupRequest' }),
)

export type GetSkillGroupRequest = v.InferOutput<typeof GetSkillGroupRequestSchema>

export const BusinessReportStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'BusinessReportStatus' }),
)

export type BusinessReportStatus = v.InferOutput<typeof BusinessReportStatusSchema>

export const BusinessReportFailureCodeSchema = v.pipe(
  v.picklist(['ACCESS_DENIED', 'NO_SUCH_BUCKET', 'INTERNAL_FAILURE']),
  v.metadata({ ref: 'BusinessReportFailureCode' }),
)

export type BusinessReportFailureCode = v.InferOutput<typeof BusinessReportFailureCodeSchema>

export const BusinessReportS3PathSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'BusinessReportS3Path' }),
)

export type BusinessReportS3Path = v.InferOutput<typeof BusinessReportS3PathSchema>

export const BusinessReportS3LocationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BusinessReportS3Location' }),
)

export type BusinessReportS3Location = v.InferOutput<typeof BusinessReportS3LocationSchema>

export const BusinessReportDeliveryTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'BusinessReportDeliveryTime' }),
)

export type BusinessReportDeliveryTime = v.InferOutput<typeof BusinessReportDeliveryTimeSchema>

export const BusinessReportDownloadUrlSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'BusinessReportDownloadUrl' }),
)

export type BusinessReportDownloadUrl = v.InferOutput<typeof BusinessReportDownloadUrlSchema>

export const BusinessReportSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BusinessReport' }),
)

export type BusinessReport = v.InferOutput<typeof BusinessReportSchema>

export const BusinessReportScheduleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BusinessReportSchedule' }),
)

export type BusinessReportSchedule = v.InferOutput<typeof BusinessReportScheduleSchema>

export const BusinessReportScheduleListSchema = v.pipe(
  v.array(BusinessReportScheduleSchema),
  v.metadata({ ref: 'BusinessReportScheduleList' }),
)

export type BusinessReportScheduleList = v.InferOutput<typeof BusinessReportScheduleListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1100)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListBusinessReportSchedulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      BusinessReportSchedules: v.intersect([
        BusinessReportScheduleListSchema,
        v.pipe(v.any(), v.description('The schedule of the reports.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used to list the remaining schedules from the previous API call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBusinessReportSchedulesResponse' }),
)

export type ListBusinessReportSchedulesResponse = v.InferOutput<
  typeof ListBusinessReportSchedulesResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBusinessReportSchedulesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used to list the remaining schedules from the previous API call.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of schedules listed in the call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBusinessReportSchedulesRequest' }),
)

export type ListBusinessReportSchedulesRequest = v.InferOutput<
  typeof ListBusinessReportSchedulesRequestSchema
>

export const ConferenceProvidersListSchema = v.pipe(
  v.array(ConferenceProviderSchema),
  v.metadata({ ref: 'ConferenceProvidersList' }),
)

export type ConferenceProvidersList = v.InferOutput<typeof ConferenceProvidersListSchema>

export const ListConferenceProvidersResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListConferenceProvidersResponse' }),
)

export type ListConferenceProvidersResponse = v.InferOutput<
  typeof ListConferenceProvidersResponseSchema
>

export const ListConferenceProvidersRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListConferenceProvidersRequest' }),
)

export type ListConferenceProvidersRequest = v.InferOutput<
  typeof ListConferenceProvidersRequestSchema
>

export const DeviceEventTypeSchema = v.pipe(
  v.picklist(['CONNECTION_STATUS', 'DEVICE_STATUS']),
  v.metadata({ ref: 'DeviceEventType' }),
)

export type DeviceEventType = v.InferOutput<typeof DeviceEventTypeSchema>

export const DeviceEventValueSchema = v.pipe(v.string(), v.metadata({ ref: 'DeviceEventValue' }))

export type DeviceEventValue = v.InferOutput<typeof DeviceEventValueSchema>

export const DeviceEventTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DeviceEventTime' }),
)

export type DeviceEventTime = v.InferOutput<typeof DeviceEventTimeSchema>

export const DeviceEventSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeviceEvent' }),
)

export type DeviceEvent = v.InferOutput<typeof DeviceEventSchema>

export const DeviceEventListSchema = v.pipe(
  v.array(DeviceEventSchema),
  v.metadata({ ref: 'DeviceEventList' }),
)

export type DeviceEventList = v.InferOutput<typeof DeviceEventListSchema>

export const ListDeviceEventsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDeviceEventsResponse' }),
)

export type ListDeviceEventsResponse = v.InferOutput<typeof ListDeviceEventsResponseSchema>

export const ListDeviceEventsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListDeviceEventsRequest' }),
)

export type ListDeviceEventsRequest = v.InferOutput<typeof ListDeviceEventsRequestSchema>

export const GatewayGroupSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GatewayGroupSummary' }),
)

export type GatewayGroupSummary = v.InferOutput<typeof GatewayGroupSummarySchema>

export const GatewayGroupSummariesSchema = v.pipe(
  v.array(GatewayGroupSummarySchema),
  v.metadata({ ref: 'GatewayGroupSummaries' }),
)

export type GatewayGroupSummaries = v.InferOutput<typeof GatewayGroupSummariesSchema>

export const ListGatewayGroupsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListGatewayGroupsResponse' }),
)

export type ListGatewayGroupsResponse = v.InferOutput<typeof ListGatewayGroupsResponseSchema>

export const ListGatewayGroupsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListGatewayGroupsRequest' }),
)

export type ListGatewayGroupsRequest = v.InferOutput<typeof ListGatewayGroupsRequestSchema>

export const GatewaySummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GatewaySummary' }),
)

export type GatewaySummary = v.InferOutput<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = v.pipe(
  v.array(GatewaySummarySchema),
  v.metadata({ ref: 'GatewaySummaries' }),
)

export type GatewaySummaries = v.InferOutput<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListGatewaysResponse' }),
)

export type ListGatewaysResponse = v.InferOutput<typeof ListGatewaysResponseSchema>

export const ListGatewaysRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListGatewaysRequest' }),
)

export type ListGatewaysRequest = v.InferOutput<typeof ListGatewaysRequestSchema>

export const SkillNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'SkillName' }),
)

export type SkillName = v.InferOutput<typeof SkillNameSchema>

export const Boolean2Schema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean2 = v.InferOutput<typeof Boolean2Schema>

export const EnablementTypeSchema = v.pipe(
  v.picklist(['ENABLED', 'PENDING']),
  v.metadata({ ref: 'EnablementType' }),
)

export type EnablementType = v.InferOutput<typeof EnablementTypeSchema>

export const SkillTypeSchema = v.pipe(
  v.picklist(['PUBLIC', 'PRIVATE']),
  v.metadata({ ref: 'SkillType' }),
)

export type SkillType = v.InferOutput<typeof SkillTypeSchema>

export const SkillSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkillSummary' }),
)

export type SkillSummary = v.InferOutput<typeof SkillSummarySchema>

export const SkillSummaryListSchema = v.pipe(
  v.array(SkillSummarySchema),
  v.metadata({ ref: 'SkillSummaryList' }),
)

export type SkillSummaryList = v.InferOutput<typeof SkillSummaryListSchema>

export const ListSkillsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSkillsResponse' }),
)

export type ListSkillsResponse = v.InferOutput<typeof ListSkillsResponseSchema>

export const EnablementTypeFilterSchema = v.pipe(
  v.picklist(['ENABLED', 'PENDING']),
  v.metadata({ ref: 'EnablementTypeFilter' }),
)

export type EnablementTypeFilter = v.InferOutput<typeof EnablementTypeFilterSchema>

export const SkillTypeFilterSchema = v.pipe(
  v.picklist(['PUBLIC', 'PRIVATE', 'ALL']),
  v.metadata({ ref: 'SkillTypeFilter' }),
)

export type SkillTypeFilter = v.InferOutput<typeof SkillTypeFilterSchema>

export const SkillListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'SkillListMaxResults' }),
)

export type SkillListMaxResults = v.InferOutput<typeof SkillListMaxResultsSchema>

export const ListSkillsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSkillsRequest' }),
)

export type ListSkillsRequest = v.InferOutput<typeof ListSkillsRequestSchema>

export const CategoryIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'CategoryId' }),
)

export type CategoryId = v.InferOutput<typeof CategoryIdSchema>

export const CategoryNameSchema = v.pipe(v.string(), v.metadata({ ref: 'CategoryName' }))

export type CategoryName = v.InferOutput<typeof CategoryNameSchema>

export const CategorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.pipe(
  v.array(CategorySchema),
  v.metadata({ ref: 'CategoryList' }),
)

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const ListSkillsStoreCategoriesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSkillsStoreCategoriesResponse' }),
)

export type ListSkillsStoreCategoriesResponse = v.InferOutput<
  typeof ListSkillsStoreCategoriesResponseSchema
>

export const ListSkillsStoreCategoriesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSkillsStoreCategoriesRequest' }),
)

export type ListSkillsStoreCategoriesRequest = v.InferOutput<
  typeof ListSkillsStoreCategoriesRequestSchema
>

export const ShortDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'ShortDescription' }))

export type ShortDescription = v.InferOutput<typeof ShortDescriptionSchema>

export const IconUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'IconUrl' }))

export type IconUrl = v.InferOutput<typeof IconUrlSchema>

export const UtteranceSchema = v.pipe(v.string(), v.metadata({ ref: 'Utterance' }))

export type Utterance = v.InferOutput<typeof UtteranceSchema>

export const SampleUtterancesSchema = v.pipe(
  v.array(UtteranceSchema),
  v.metadata({ ref: 'SampleUtterances' }),
)

export type SampleUtterances = v.InferOutput<typeof SampleUtterancesSchema>

export const ProductDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProductDescription' }),
)

export type ProductDescription = v.InferOutput<typeof ProductDescriptionSchema>

export const InvocationPhraseSchema = v.pipe(v.string(), v.metadata({ ref: 'InvocationPhrase' }))

export type InvocationPhrase = v.InferOutput<typeof InvocationPhraseSchema>

export const ReleaseDateSchema = v.pipe(v.string(), v.metadata({ ref: 'ReleaseDate' }))

export type ReleaseDate = v.InferOutput<typeof ReleaseDateSchema>

export const EndUserLicenseAgreementSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EndUserLicenseAgreement' }),
)

export type EndUserLicenseAgreement = v.InferOutput<typeof EndUserLicenseAgreementSchema>

export const GenericKeywordSchema = v.pipe(v.string(), v.metadata({ ref: 'GenericKeyword' }))

export type GenericKeyword = v.InferOutput<typeof GenericKeywordSchema>

export const GenericKeywordsSchema = v.pipe(
  v.array(GenericKeywordSchema),
  v.metadata({ ref: 'GenericKeywords' }),
)

export type GenericKeywords = v.InferOutput<typeof GenericKeywordsSchema>

export const BulletPointSchema = v.pipe(v.string(), v.metadata({ ref: 'BulletPoint' }))

export type BulletPoint = v.InferOutput<typeof BulletPointSchema>

export const BulletPointsSchema = v.pipe(
  v.array(BulletPointSchema),
  v.metadata({ ref: 'BulletPoints' }),
)

export type BulletPoints = v.InferOutput<typeof BulletPointsSchema>

export const NewInThisVersionBulletPointsSchema = v.pipe(
  v.array(BulletPointSchema),
  v.metadata({ ref: 'NewInThisVersionBulletPoints' }),
)

export type NewInThisVersionBulletPoints = v.InferOutput<typeof NewInThisVersionBulletPointsSchema>

export const SkillStoreTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'SkillStoreType' }))

export type SkillStoreType = v.InferOutput<typeof SkillStoreTypeSchema>

export const SkillTypesSchema = v.pipe(
  v.array(SkillStoreTypeSchema),
  v.metadata({ ref: 'SkillTypes' }),
)

export type SkillTypes = v.InferOutput<typeof SkillTypesSchema>

export const ReviewValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ReviewValue' }))

export type ReviewValue = v.InferOutput<typeof ReviewValueSchema>

export const ReviewsSchema = v.pipe(
  v.record(v.string(), ReviewValueSchema),
  v.metadata({ ref: 'Reviews' }),
)

export type Reviews = v.InferOutput<typeof ReviewsSchema>

export const DeveloperNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DeveloperName' }))

export type DeveloperName = v.InferOutput<typeof DeveloperNameSchema>

export const PrivacyPolicySchema = v.pipe(v.string(), v.metadata({ ref: 'PrivacyPolicy' }))

export type PrivacyPolicy = v.InferOutput<typeof PrivacyPolicySchema>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const DeveloperInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeveloperInfo' }),
)

export type DeveloperInfo = v.InferOutput<typeof DeveloperInfoSchema>

export const SkillDetailsSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The details about the developer that published the skill.'),
          ),
        ]),
      }),
    ),
    v.description('Granular information about the skill.'),
  ),
  v.metadata({ ref: 'SkillDetails' }),
)

export type SkillDetails = v.InferOutput<typeof SkillDetailsSchema>

export const SkillsStoreSkillSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkillsStoreSkill' }),
)

export type SkillsStoreSkill = v.InferOutput<typeof SkillsStoreSkillSchema>

export const SkillsStoreSkillListSchema = v.pipe(
  v.array(SkillsStoreSkillSchema),
  v.metadata({ ref: 'SkillsStoreSkillList' }),
)

export type SkillsStoreSkillList = v.InferOutput<typeof SkillsStoreSkillListSchema>

export const ListSkillsStoreSkillsByCategoryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSkillsStoreSkillsByCategoryResponse' }),
)

export type ListSkillsStoreSkillsByCategoryResponse = v.InferOutput<
  typeof ListSkillsStoreSkillsByCategoryResponseSchema
>

export const ListSkillsStoreSkillsByCategoryRequestSchema = v.pipe(
  v.object({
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
        v.pipe(
          v.any(),
          v.description('The maximum number of skills returned per paginated calls.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListSkillsStoreSkillsByCategoryRequest' }),
)

export type ListSkillsStoreSkillsByCategoryRequest = v.InferOutput<
  typeof ListSkillsStoreSkillsByCategoryRequestSchema
>

export const ApplianceFriendlyNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ApplianceFriendlyName' }),
)

export type ApplianceFriendlyName = v.InferOutput<typeof ApplianceFriendlyNameSchema>

export const ApplianceDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ApplianceDescription' }),
)

export type ApplianceDescription = v.InferOutput<typeof ApplianceDescriptionSchema>

export const ApplianceManufacturerNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ApplianceManufacturerName' }),
)

export type ApplianceManufacturerName = v.InferOutput<typeof ApplianceManufacturerNameSchema>

export const SmartHomeApplianceSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The name of the manufacturer of the smart home appliance.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
    ),
  ),
  v.metadata({ ref: 'SmartHomeAppliance' }),
)

export type SmartHomeAppliance = v.InferOutput<typeof SmartHomeApplianceSchema>

export const SmartHomeApplianceListSchema = v.pipe(
  v.array(SmartHomeApplianceSchema),
  v.metadata({ ref: 'SmartHomeApplianceList' }),
)

export type SmartHomeApplianceList = v.InferOutput<typeof SmartHomeApplianceListSchema>

export const ListSmartHomeAppliancesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSmartHomeAppliancesResponse' }),
)

export type ListSmartHomeAppliancesResponse = v.InferOutput<
  typeof ListSmartHomeAppliancesResponseSchema
>

export const ListSmartHomeAppliancesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListSmartHomeAppliancesRequest' }),
)

export type ListSmartHomeAppliancesRequest = v.InferOutput<
  typeof ListSmartHomeAppliancesRequestSchema
>

export const ListTagsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListTagsResponse' }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListTagsRequest' }),
)

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const PutConferencePreferenceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutConferencePreferenceResponse' }),
)

export type PutConferencePreferenceResponse = v.InferOutput<
  typeof PutConferencePreferenceResponseSchema
>

export const PutConferencePreferenceRequestSchema = v.pipe(
  v.object({
    ConferencePreference: v.intersect([
      ConferencePreferenceSchema,
      v.pipe(
        v.any(),
        v.description('The conference preference of a specific conference provider.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutConferencePreferenceRequest' }),
)

export type PutConferencePreferenceRequest = v.InferOutput<
  typeof PutConferencePreferenceRequestSchema
>

export const PutInvitationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutInvitationConfigurationResponse' }),
)

export type PutInvitationConfigurationResponse = v.InferOutput<
  typeof PutInvitationConfigurationResponseSchema
>

export const PutInvitationConfigurationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutInvitationConfigurationRequest' }),
)

export type PutInvitationConfigurationRequest = v.InferOutput<
  typeof PutInvitationConfigurationRequestSchema
>

export const PutRoomSkillParameterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutRoomSkillParameterResponse' }),
)

export type PutRoomSkillParameterResponse = v.InferOutput<
  typeof PutRoomSkillParameterResponseSchema
>

export const PutRoomSkillParameterRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutRoomSkillParameterRequest' }),
)

export type PutRoomSkillParameterRequest = v.InferOutput<typeof PutRoomSkillParameterRequestSchema>

export const PutSkillAuthorizationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutSkillAuthorizationResponse' }),
)

export type PutSkillAuthorizationResponse = v.InferOutput<
  typeof PutSkillAuthorizationResponseSchema
>

export const ValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const AuthorizationResultSchema = v.pipe(
  v.record(v.string(), ValueSchema),
  v.metadata({ ref: 'AuthorizationResult' }),
)

export type AuthorizationResult = v.InferOutput<typeof AuthorizationResultSchema>

export const PutSkillAuthorizationRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PutSkillAuthorizationRequest' }),
)

export type PutSkillAuthorizationRequest = v.InferOutput<typeof PutSkillAuthorizationRequestSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const RegisterAVSDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
    }),
  ),
  v.metadata({ ref: 'RegisterAVSDeviceResponse' }),
)

export type RegisterAVSDeviceResponse = v.InferOutput<typeof RegisterAVSDeviceResponseSchema>

export const ClientIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S\+\{1,256\}$/)),
  v.metadata({ ref: 'ClientId' }),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const UserCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'UserCode' }),
)

export type UserCode = v.InferOutput<typeof UserCodeSchema>

export const ProductIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{1,256}$/)),
  v.metadata({ ref: 'ProductId' }),
)

export type ProductId = v.InferOutput<typeof ProductIdSchema>

export const DeviceSerialNumberForAVSSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,50}$/)),
  v.metadata({ ref: 'DeviceSerialNumberForAVS' }),
)

export type DeviceSerialNumberForAVS = v.InferOutput<typeof DeviceSerialNumberForAVSSchema>

export const AmazonIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,18}/)),
  v.metadata({ ref: 'AmazonId' }),
)

export type AmazonId = v.InferOutput<typeof AmazonIdSchema>

export const RegisterAVSDeviceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RegisterAVSDeviceRequest' }),
)

export type RegisterAVSDeviceRequest = v.InferOutput<typeof RegisterAVSDeviceRequestSchema>

export const InvalidDeviceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeviceException' }),
)

export type InvalidDeviceException = v.InferOutput<typeof InvalidDeviceExceptionSchema>

export const RejectSkillResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectSkillResponse' }),
)

export type RejectSkillResponse = v.InferOutput<typeof RejectSkillResponseSchema>

export const RejectSkillRequestSchema = v.pipe(
  v.object({
    SkillId: v.intersect([
      SkillIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the skill.')),
    ]),
  }),
  v.metadata({ ref: 'RejectSkillRequest' }),
)

export type RejectSkillRequest = v.InferOutput<typeof RejectSkillRequestSchema>

export const RoomSkillParametersSchema = v.pipe(
  v.array(RoomSkillParameterSchema),
  v.metadata({ ref: 'RoomSkillParameters' }),
)

export type RoomSkillParameters = v.InferOutput<typeof RoomSkillParametersSchema>

export const ResolveRoomResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ResolveRoomResponse' }),
)

export type ResolveRoomResponse = v.InferOutput<typeof ResolveRoomResponseSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/amzn1\.[A-Za-z0-9+-\/=.]{1,300}/)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const ResolveRoomRequestSchema = v.pipe(
  v.object({
    UserId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The ARN of the user. Required.')),
    ]),
    SkillId: v.intersect([
      SkillIdSchema,
      v.pipe(v.any(), v.description('The ARN of the skill that was requested. Required.')),
    ]),
  }),
  v.metadata({ ref: 'ResolveRoomRequest' }),
)

export type ResolveRoomRequest = v.InferOutput<typeof ResolveRoomRequestSchema>

export const RevokeInvitationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RevokeInvitationResponse' }),
)

export type RevokeInvitationResponse = v.InferOutput<typeof RevokeInvitationResponseSchema>

export const RevokeInvitationRequestSchema = v.pipe(
  v.partial(
    v.object({
      UserArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the user for whom to revoke an enrollment invitation. Required.',
          ),
        ),
      ]),
      EnrollmentId: v.intersect([
        EnrollmentIdSchema,
        v.pipe(v.any(), v.description('The ARN of the enrollment invitation to revoke. Required.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RevokeInvitationRequest' }),
)

export type RevokeInvitationRequest = v.InferOutput<typeof RevokeInvitationRequestSchema>

export const AddressBookDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AddressBookData' }),
)

export type AddressBookData = v.InferOutput<typeof AddressBookDataSchema>

export const AddressBookDataListSchema = v.pipe(
  v.array(AddressBookDataSchema),
  v.metadata({ ref: 'AddressBookDataList' }),
)

export type AddressBookDataList = v.InferOutput<typeof AddressBookDataListSchema>

export const TotalCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalCount' }),
)

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const SearchAddressBooksResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchAddressBooksResponse' }),
)

export type SearchAddressBooksResponse = v.InferOutput<typeof SearchAddressBooksResponseSchema>

export const FilterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'FilterKey' }),
)

export type FilterKey = v.InferOutput<typeof FilterKeySchema>

export const FilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValueListSchema = v.pipe(
  v.pipe(v.array(FilterValueSchema), v.maxLength(50)),
  v.metadata({ ref: 'FilterValueList' }),
)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.pipe(
  v.pipe(v.array(FilterSchema), v.maxLength(25)),
  v.metadata({ ref: 'FilterList' }),
)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const SortKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'SortKey' }),
)

export type SortKey = v.InferOutput<typeof SortKeySchema>

export const SortValueSchema = v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ ref: 'SortValue' }))

export type SortValue = v.InferOutput<typeof SortValueSchema>

export const SortSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Sort' }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const SortListSchema = v.pipe(
  v.pipe(v.array(SortSchema), v.maxLength(25)),
  v.metadata({ ref: 'SortList' }),
)

export type SortList = v.InferOutput<typeof SortListSchema>

export const SearchAddressBooksRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchAddressBooksRequest' }),
)

export type SearchAddressBooksRequest = v.InferOutput<typeof SearchAddressBooksRequestSchema>

export const ContactDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContactData' }),
)

export type ContactData = v.InferOutput<typeof ContactDataSchema>

export const ContactDataListSchema = v.pipe(
  v.array(ContactDataSchema),
  v.metadata({ ref: 'ContactDataList' }),
)

export type ContactDataList = v.InferOutput<typeof ContactDataListSchema>

export const SearchContactsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchContactsResponse' }),
)

export type SearchContactsResponse = v.InferOutput<typeof SearchContactsResponseSchema>

export const SearchContactsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchContactsRequest' }),
)

export type SearchContactsRequest = v.InferOutput<typeof SearchContactsRequestSchema>

export const DeviceRoomNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'DeviceRoomName' }),
)

export type DeviceRoomName = v.InferOutput<typeof DeviceRoomNameSchema>

export const DeviceDataCreatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DeviceDataCreatedTime' }),
)

export type DeviceDataCreatedTime = v.InferOutput<typeof DeviceDataCreatedTimeSchema>

export const DeviceDataSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The ARN of the network profile associated with a device.'),
          ),
        ]),
        NetworkProfileName: v.intersect([
          NetworkProfileNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the network profile associated with a device.'),
          ),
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
  ),
  v.metadata({ ref: 'DeviceData' }),
)

export type DeviceData = v.InferOutput<typeof DeviceDataSchema>

export const DeviceDataListSchema = v.pipe(
  v.array(DeviceDataSchema),
  v.metadata({ ref: 'DeviceDataList' }),
)

export type DeviceDataList = v.InferOutput<typeof DeviceDataListSchema>

export const SearchDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([
        DeviceDataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The devices that meet the specified set of filter criteria, in sort order.',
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
        v.pipe(v.any(), v.description('The total number of devices returned.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchDevicesResponse' }),
)

export type SearchDevicesResponse = v.InferOutput<typeof SearchDevicesResponseSchema>

export const SearchDevicesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchDevicesRequest' }),
)

export type SearchDevicesRequest = v.InferOutput<typeof SearchDevicesRequestSchema>

export const NetworkProfileDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkProfileArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the network profile associated with a device.'),
          ),
        ]),
        NetworkProfileName: v.intersect([
          NetworkProfileNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the network profile associated with a device.'),
          ),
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
  ),
  v.metadata({ ref: 'NetworkProfileData' }),
)

export type NetworkProfileData = v.InferOutput<typeof NetworkProfileDataSchema>

export const NetworkProfileDataListSchema = v.pipe(
  v.array(NetworkProfileDataSchema),
  v.metadata({ ref: 'NetworkProfileDataList' }),
)

export type NetworkProfileDataList = v.InferOutput<typeof NetworkProfileDataListSchema>

export const SearchNetworkProfilesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchNetworkProfilesResponse' }),
)

export type SearchNetworkProfilesResponse = v.InferOutput<
  typeof SearchNetworkProfilesResponseSchema
>

export const SearchNetworkProfilesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchNetworkProfilesRequest' }),
)

export type SearchNetworkProfilesRequest = v.InferOutput<typeof SearchNetworkProfilesRequestSchema>

export const ProfileDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProfileData' }),
)

export type ProfileData = v.InferOutput<typeof ProfileDataSchema>

export const ProfileDataListSchema = v.pipe(
  v.array(ProfileDataSchema),
  v.metadata({ ref: 'ProfileDataList' }),
)

export type ProfileDataList = v.InferOutput<typeof ProfileDataListSchema>

export const SearchProfilesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchProfilesResponse' }),
)

export type SearchProfilesResponse = v.InferOutput<typeof SearchProfilesResponseSchema>

export const SearchProfilesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchProfilesRequest' }),
)

export type SearchProfilesRequest = v.InferOutput<typeof SearchProfilesRequestSchema>

export const RoomDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RoomData' }),
)

export type RoomData = v.InferOutput<typeof RoomDataSchema>

export const RoomDataListSchema = v.pipe(
  v.array(RoomDataSchema),
  v.metadata({ ref: 'RoomDataList' }),
)

export type RoomDataList = v.InferOutput<typeof RoomDataListSchema>

export const SearchRoomsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchRoomsResponse' }),
)

export type SearchRoomsResponse = v.InferOutput<typeof SearchRoomsResponseSchema>

export const SearchRoomsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchRoomsRequest' }),
)

export type SearchRoomsRequest = v.InferOutput<typeof SearchRoomsRequestSchema>

export const SkillGroupDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SkillGroupData' }),
)

export type SkillGroupData = v.InferOutput<typeof SkillGroupDataSchema>

export const SkillGroupDataListSchema = v.pipe(
  v.array(SkillGroupDataSchema),
  v.metadata({ ref: 'SkillGroupDataList' }),
)

export type SkillGroupDataList = v.InferOutput<typeof SkillGroupDataListSchema>

export const SearchSkillGroupsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSkillGroupsResponse' }),
)

export type SearchSkillGroupsResponse = v.InferOutput<typeof SearchSkillGroupsResponseSchema>

export const SearchSkillGroupsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSkillGroupsRequest' }),
)

export type SearchSkillGroupsRequest = v.InferOutput<typeof SearchSkillGroupsRequestSchema>

export const EnrollmentStatusSchema = v.pipe(
  v.picklist(['INITIALIZED', 'PENDING', 'REGISTERED', 'DISASSOCIATING', 'DEREGISTERING']),
  v.metadata({ ref: 'EnrollmentStatus' }),
)

export type EnrollmentStatus = v.InferOutput<typeof EnrollmentStatusSchema>

export const UserDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserData' }),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const UserDataListSchema = v.pipe(
  v.array(UserDataSchema),
  v.metadata({ ref: 'UserDataList' }),
)

export type UserDataList = v.InferOutput<typeof UserDataListSchema>

export const SearchUsersResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchUsersResponse' }),
)

export type SearchUsersResponse = v.InferOutput<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchUsersRequest' }),
)

export type SearchUsersRequest = v.InferOutput<typeof SearchUsersRequestSchema>

export const SendAnnouncementResponseSchema = v.pipe(
  v.partial(
    v.object({
      AnnouncementArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The identifier of the announcement.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendAnnouncementResponse' }),
)

export type SendAnnouncementResponse = v.InferOutput<typeof SendAnnouncementResponseSchema>

export const LocaleSchema = v.pipe(v.literal('en-US'), v.metadata({ ref: 'Locale' }))

export type Locale = v.InferOutput<typeof LocaleSchema>

export const TextValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(4096),
  ),
  v.metadata({ ref: 'TextValue' }),
)

export type TextValue = v.InferOutput<typeof TextValueSchema>

export const TextSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Text' }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const TextListSchema = v.pipe(
  v.pipe(v.array(TextSchema), v.maxLength(1)),
  v.metadata({ ref: 'TextList' }),
)

export type TextList = v.InferOutput<typeof TextListSchema>

export const SsmlValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/),
    v.minCodePoints(0),
    v.maxCodePoints(4096),
  ),
  v.metadata({ ref: 'SsmlValue' }),
)

export type SsmlValue = v.InferOutput<typeof SsmlValueSchema>

export const SsmlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Ssml' }),
)

export type Ssml = v.InferOutput<typeof SsmlSchema>

export const SsmlListSchema = v.pipe(
  v.pipe(v.array(SsmlSchema), v.maxLength(1)),
  v.metadata({ ref: 'SsmlList' }),
)

export type SsmlList = v.InferOutput<typeof SsmlListSchema>

export const AudioLocationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /https:\/\/([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\.([A-Za-z0-9-])+|s3|s3.dualstack\.([A-Za-z0-9-])+)+.amazonaws.com\/.*/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(1200),
  ),
  v.metadata({ ref: 'AudioLocation' }),
)

export type AudioLocation = v.InferOutput<typeof AudioLocationSchema>

export const AudioSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Audio' }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const AudioListSchema = v.pipe(
  v.pipe(v.array(AudioSchema), v.maxLength(1)),
  v.metadata({ ref: 'AudioList' }),
)

export type AudioList = v.InferOutput<typeof AudioListSchema>

export const ContentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Content' }),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const TimeToLiveInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)),
  v.metadata({ ref: 'TimeToLiveInSeconds' }),
)

export type TimeToLiveInSeconds = v.InferOutput<typeof TimeToLiveInSecondsSchema>

export const SendAnnouncementRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SendAnnouncementRequest' }),
)

export type SendAnnouncementRequest = v.InferOutput<typeof SendAnnouncementRequestSchema>

export const SendInvitationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SendInvitationResponse' }),
)

export type SendInvitationResponse = v.InferOutput<typeof SendInvitationResponseSchema>

export const SendInvitationRequestSchema = v.pipe(
  v.partial(
    v.object({
      UserArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the user to whom to send an invitation. Required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendInvitationRequest' }),
)

export type SendInvitationRequest = v.InferOutput<typeof SendInvitationRequestSchema>

export const InvalidUserStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidUserStatusException' }),
)

export type InvalidUserStatusException = v.InferOutput<typeof InvalidUserStatusExceptionSchema>

export const StartDeviceSyncResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartDeviceSyncResponse' }),
)

export type StartDeviceSyncResponse = v.InferOutput<typeof StartDeviceSyncResponseSchema>

export const FeaturesSchema = v.pipe(v.array(FeatureSchema), v.metadata({ ref: 'Features' }))

export type Features = v.InferOutput<typeof FeaturesSchema>

export const StartDeviceSyncRequestSchema = v.pipe(
  v.object({
    RoomArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the room with which the device to sync is associated. Required.',
          ),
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
  }),
  v.metadata({ ref: 'StartDeviceSyncRequest' }),
)

export type StartDeviceSyncRequest = v.InferOutput<typeof StartDeviceSyncRequestSchema>

export const StartSmartHomeApplianceDiscoveryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartSmartHomeApplianceDiscoveryResponse' }),
)

export type StartSmartHomeApplianceDiscoveryResponse = v.InferOutput<
  typeof StartSmartHomeApplianceDiscoveryResponseSchema
>

export const StartSmartHomeApplianceDiscoveryRequestSchema = v.pipe(
  v.object({
    RoomArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The room where smart home appliance discovery was initiated.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartSmartHomeApplianceDiscoveryRequest' }),
)

export type StartSmartHomeApplianceDiscoveryRequest = v.InferOutput<
  typeof StartSmartHomeApplianceDiscoveryRequestSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAddressBookResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateAddressBookResponse' }),
)

export type UpdateAddressBookResponse = v.InferOutput<typeof UpdateAddressBookResponseSchema>

export const UpdateAddressBookRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateAddressBookRequest' }),
)

export type UpdateAddressBookRequest = v.InferOutput<typeof UpdateAddressBookRequestSchema>

export const NameInUseExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NameInUseException' }))

export type NameInUseException = v.InferOutput<typeof NameInUseExceptionSchema>

export const UpdateBusinessReportScheduleResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateBusinessReportScheduleResponse' }),
)

export type UpdateBusinessReportScheduleResponse = v.InferOutput<
  typeof UpdateBusinessReportScheduleResponseSchema
>

export const UpdateBusinessReportScheduleRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateBusinessReportScheduleRequest' }),
)

export type UpdateBusinessReportScheduleRequest = v.InferOutput<
  typeof UpdateBusinessReportScheduleRequestSchema
>

export const UpdateConferenceProviderResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateConferenceProviderResponse' }),
)

export type UpdateConferenceProviderResponse = v.InferOutput<
  typeof UpdateConferenceProviderResponseSchema
>

export const UpdateConferenceProviderRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateConferenceProviderRequest' }),
)

export type UpdateConferenceProviderRequest = v.InferOutput<
  typeof UpdateConferenceProviderRequestSchema
>

export const UpdateContactResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateContactResponse' }),
)

export type UpdateContactResponse = v.InferOutput<typeof UpdateContactResponseSchema>

export const UpdateContactRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateContactRequest' }),
)

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDeviceResponse' }),
)

export type UpdateDeviceResponse = v.InferOutput<typeof UpdateDeviceResponseSchema>

export const UpdateDeviceRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateDeviceRequest' }),
)

export type UpdateDeviceRequest = v.InferOutput<typeof UpdateDeviceRequestSchema>

export const UpdateGatewayResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateGatewayResponse' }),
)

export type UpdateGatewayResponse = v.InferOutput<typeof UpdateGatewayResponseSchema>

export const UpdateGatewayRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateGatewayRequest' }),
)

export type UpdateGatewayRequest = v.InferOutput<typeof UpdateGatewayRequestSchema>

export const UpdateGatewayGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateGatewayGroupResponse' }),
)

export type UpdateGatewayGroupResponse = v.InferOutput<typeof UpdateGatewayGroupResponseSchema>

export const UpdateGatewayGroupRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateGatewayGroupRequest' }),
)

export type UpdateGatewayGroupRequest = v.InferOutput<typeof UpdateGatewayGroupRequestSchema>

export const UpdateNetworkProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateNetworkProfileResponse' }),
)

export type UpdateNetworkProfileResponse = v.InferOutput<typeof UpdateNetworkProfileResponseSchema>

export const UpdateNetworkProfileRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateNetworkProfileRequest' }),
)

export type UpdateNetworkProfileRequest = v.InferOutput<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateProfileResponse' }),
)

export type UpdateProfileResponse = v.InferOutput<typeof UpdateProfileResponseSchema>

export const UpdateEndOfMeetingReminderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateEndOfMeetingReminder' }),
)

export type UpdateEndOfMeetingReminder = v.InferOutput<typeof UpdateEndOfMeetingReminderSchema>

export const UpdateInstantBookingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateInstantBooking' }),
)

export type UpdateInstantBooking = v.InferOutput<typeof UpdateInstantBookingSchema>

export const UpdateRequireCheckInSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateRequireCheckIn' }),
)

export type UpdateRequireCheckIn = v.InferOutput<typeof UpdateRequireCheckInSchema>

export const UpdateMeetingRoomConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateMeetingRoomConfiguration' }),
)

export type UpdateMeetingRoomConfiguration = v.InferOutput<
  typeof UpdateMeetingRoomConfigurationSchema
>

export const UpdateProfileRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateProfileRequest' }),
)

export type UpdateProfileRequest = v.InferOutput<typeof UpdateProfileRequestSchema>

export const UpdateRoomResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateRoomResponse' }),
)

export type UpdateRoomResponse = v.InferOutput<typeof UpdateRoomResponseSchema>

export const UpdateRoomRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateRoomRequest' }),
)

export type UpdateRoomRequest = v.InferOutput<typeof UpdateRoomRequestSchema>

export const UpdateSkillGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateSkillGroupResponse' }),
)

export type UpdateSkillGroupResponse = v.InferOutput<typeof UpdateSkillGroupResponseSchema>

export const UpdateSkillGroupRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateSkillGroupRequest' }),
)

export type UpdateSkillGroupRequest = v.InferOutput<typeof UpdateSkillGroupRequestSchema>

export const KeySchema = v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ ref: 'Key' }))

export type Key = v.InferOutput<typeof KeySchema>

export const ReviewKeySchema = v.pipe(v.string(), v.metadata({ ref: 'ReviewKey' }))

export type ReviewKey = v.InferOutput<typeof ReviewKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
