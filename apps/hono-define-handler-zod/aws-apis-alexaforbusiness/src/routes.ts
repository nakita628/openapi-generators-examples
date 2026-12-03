import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApproveSkillResponseSchema = z.object({})

export type ApproveSkillResponse = z.infer<typeof ApproveSkillResponseSchema>

export const SkillIdSchema = z
  .string()
  .regex(/(^amzn1\.ask\.skill\.[0-9a-f\-]{1,200})|(^amzn1\.echo-sdk-ams\.app\.[0-9a-f\-]{1,200})/)

export type SkillId = z.infer<typeof SkillIdSchema>

export const ApproveSkillRequestSchema = z.object({
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The unique identifier of the skill.' }),
  ),
})

export type ApproveSkillRequest = z.infer<typeof ApproveSkillRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const AssociateContactWithAddressBookResponseSchema = z.object({})

export type AssociateContactWithAddressBookResponse = z.infer<
  typeof AssociateContactWithAddressBookResponseSchema
>

export const ArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )

export type Arn = z.infer<typeof ArnSchema>

export const AssociateContactWithAddressBookRequestSchema = z.object({
  ContactArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the contact to associate with an address book.' }),
  ),
  AddressBookArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the address book with which to associate the contact.' }),
  ),
})

export type AssociateContactWithAddressBookRequest = z.infer<
  typeof AssociateContactWithAddressBookRequestSchema
>

export const AssociateDeviceWithNetworkProfileResponseSchema = z.object({})

export type AssociateDeviceWithNetworkProfileResponse = z.infer<
  typeof AssociateDeviceWithNetworkProfileResponseSchema
>

export const AssociateDeviceWithNetworkProfileRequestSchema = z.object({
  DeviceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The device ARN.' })),
  NetworkProfileArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the network profile to associate with a device.' }),
  ),
})

export type AssociateDeviceWithNetworkProfileRequest = z.infer<
  typeof AssociateDeviceWithNetworkProfileRequestSchema
>

export const DeviceNotRegisteredExceptionSchema = z.any()

export type DeviceNotRegisteredException = z.infer<typeof DeviceNotRegisteredExceptionSchema>

export const AssociateDeviceWithRoomResponseSchema = z.object({})

export type AssociateDeviceWithRoomResponse = z.infer<typeof AssociateDeviceWithRoomResponseSchema>

export const AssociateDeviceWithRoomRequestSchema = z.object({
  DeviceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the device to associate to a room. Required.' }),
    )
    .exactOptional(),
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the room with which to associate the device. Required.' }),
    )
    .exactOptional(),
})

export type AssociateDeviceWithRoomRequest = z.infer<typeof AssociateDeviceWithRoomRequestSchema>

export const AssociateSkillGroupWithRoomResponseSchema = z.object({})

export type AssociateSkillGroupWithRoomResponse = z.infer<
  typeof AssociateSkillGroupWithRoomResponseSchema
>

export const AssociateSkillGroupWithRoomRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the skill group to associate with a room. Required.' }),
    )
    .exactOptional(),
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room with which to associate the skill group. Required.',
        }),
    )
    .exactOptional(),
})

export type AssociateSkillGroupWithRoomRequest = z.infer<
  typeof AssociateSkillGroupWithRoomRequestSchema
>

export const AssociateSkillWithSkillGroupResponseSchema = z.object({})

export type AssociateSkillWithSkillGroupResponse = z.infer<
  typeof AssociateSkillWithSkillGroupResponseSchema
>

export const AssociateSkillWithSkillGroupRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the skill group to associate the skill to. Required.' }),
    )
    .exactOptional(),
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The unique identifier of the skill.' }),
  ),
})

export type AssociateSkillWithSkillGroupRequest = z.infer<
  typeof AssociateSkillWithSkillGroupRequestSchema
>

export const SkillNotLinkedExceptionSchema = z.any()

export type SkillNotLinkedException = z.infer<typeof SkillNotLinkedExceptionSchema>

export const AssociateSkillWithUsersResponseSchema = z.object({})

export type AssociateSkillWithUsersResponse = z.infer<typeof AssociateSkillWithUsersResponseSchema>

export const AssociateSkillWithUsersRequestSchema = z.object({
  SkillId: z.intersection(
    SkillIdSchema,
    z
      .any()
      .meta({ description: 'The private skill ID you want to make available to enrolled users.' }),
  ),
})

export type AssociateSkillWithUsersRequest = z.infer<typeof AssociateSkillWithUsersRequestSchema>

export const CreateAddressBookResponseSchema = z.object({
  AddressBookArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created address book.' }),
    )
    .exactOptional(),
})

export type CreateAddressBookResponse = z.infer<typeof CreateAddressBookResponseSchema>

export const AddressBookNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type AddressBookName = z.infer<typeof AddressBookNameSchema>

export const AddressBookDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(200)

export type AddressBookDescription = z.infer<typeof AddressBookDescriptionSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(10)
  .max(150)
  .meta({
    description: 'A unique, user-specified identifier for the request that ensures idempotency.',
  })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of a tag. Tag keys are case-sensitive. ' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description: 'The value of a tag. Tag values are case sensitive and can be null.',
        }),
    ),
  })
  .meta({ description: 'A key-value pair that can be associated with a resource. ' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateAddressBookRequestSchema = z.object({
  Name: z.intersection(
    AddressBookNameSchema,
    z.any().meta({ description: 'The name of the address book.' }),
  ),
  Description: z
    .intersection(
      AddressBookDescriptionSchema,
      z.any().meta({ description: 'The description of the address book.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, user-specified identifier for the request that ensures idempotency.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags.',
        }),
    )
    .exactOptional(),
})

export type CreateAddressBookRequest = z.infer<typeof CreateAddressBookRequestSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const CreateBusinessReportScheduleResponseSchema = z.object({
  ScheduleArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the business report schedule.' }),
    )
    .exactOptional(),
})

export type CreateBusinessReportScheduleResponse = z.infer<
  typeof CreateBusinessReportScheduleResponseSchema
>

export const BusinessReportScheduleNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(64)

export type BusinessReportScheduleName = z.infer<typeof BusinessReportScheduleNameSchema>

export const CustomerS3BucketNameSchema = z.string().regex(/[a-z0-9-\.]{3,63}/)

export type CustomerS3BucketName = z.infer<typeof CustomerS3BucketNameSchema>

export const S3KeyPrefixSchema = z
  .string()
  .regex(/[A-Za-z0-9!_\-\.\*'()\/]*/)
  .min(0)
  .max(100)

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const BusinessReportFormatSchema = z.enum(['CSV', 'CSV_ZIP'])

export type BusinessReportFormat = z.infer<typeof BusinessReportFormatSchema>

export const BusinessReportIntervalSchema = z.enum(['ONE_DAY', 'ONE_WEEK', 'THIRTY_DAYS'])

export type BusinessReportInterval = z.infer<typeof BusinessReportIntervalSchema>

export const BusinessReportContentRangeSchema = z
  .object({
    Interval: z.intersection(
      BusinessReportIntervalSchema,
      z.any().meta({ description: 'The interval of the content range.' }),
    ),
  })
  .meta({ description: 'The content range of the report.' })

export type BusinessReportContentRange = z.infer<typeof BusinessReportContentRangeSchema>

export const DateSchema = z.string().regex(/^\d{4}\-(0?[1-9]|1[012])\-(0?[1-9]|[12][0-9]|3[01])$/)

export type Date = z.infer<typeof DateSchema>

export const BusinessReportRecurrenceSchema = z
  .object({
    StartDate: z
      .intersection(DateSchema, z.any().meta({ description: 'The start date.' }))
      .exactOptional(),
  })
  .meta({ description: 'The recurrence of the reports.' })

export type BusinessReportRecurrence = z.infer<typeof BusinessReportRecurrenceSchema>

export const CreateBusinessReportScheduleRequestSchema = z.object({
  ScheduleName: z
    .intersection(
      BusinessReportScheduleNameSchema,
      z.any().meta({ description: 'The name identifier of the schedule.' }),
    )
    .exactOptional(),
  S3BucketName: z
    .intersection(
      CustomerS3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            "The S3 bucket name of the output reports. If this isn't specified, the report can be retrieved from a download link by calling ListBusinessReportSchedule. ",
        }),
    )
    .exactOptional(),
  S3KeyPrefix: z
    .intersection(
      S3KeyPrefixSchema,
      z.any().meta({ description: 'The S3 key where the report is delivered.' }),
    )
    .exactOptional(),
  Format: z.intersection(
    BusinessReportFormatSchema,
    z
      .any()
      .meta({
        description:
          'The format of the generated report (individual CSV files or zipped files of individual files).',
      }),
  ),
  ContentRange: z.intersection(
    BusinessReportContentRangeSchema,
    z.any().meta({ description: 'The content range of the reports.' }),
  ),
  Recurrence: z
    .intersection(
      BusinessReportRecurrenceSchema,
      z
        .any()
        .meta({
          description:
            "The recurrence of the reports. If this isn't specified, the report will only be delivered one time when the API is called. ",
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The client request token.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags for the business report schedule.' }),
    )
    .exactOptional(),
})

export type CreateBusinessReportScheduleRequest = z.infer<
  typeof CreateBusinessReportScheduleRequestSchema
>

export const CreateConferenceProviderResponseSchema = z.object({
  ConferenceProviderArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly-created conference provider.' }),
    )
    .exactOptional(),
})

export type CreateConferenceProviderResponse = z.infer<
  typeof CreateConferenceProviderResponseSchema
>

export const ConferenceProviderNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(50)

export type ConferenceProviderName = z.infer<typeof ConferenceProviderNameSchema>

export const ConferenceProviderTypeSchema = z.enum([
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

export type ConferenceProviderType = z.infer<typeof ConferenceProviderTypeSchema>

export const EndpointSchema = z.string().min(1).max(256)

export type Endpoint = z.infer<typeof EndpointSchema>

export const CommsProtocolSchema = z.enum(['SIP', 'SIPS', 'H323'])

export type CommsProtocol = z.infer<typeof CommsProtocolSchema>

export const IPDialInSchema = z
  .object({
    Endpoint: z.intersection(EndpointSchema, z.any().meta({ description: 'The IP address.' })),
    CommsProtocol: z.intersection(
      CommsProtocolSchema,
      z.any().meta({ description: 'The protocol, including SIP, SIPS, and H323.' }),
    ),
  })
  .meta({ description: 'The IP endpoint and protocol for calling.' })

export type IPDialIn = z.infer<typeof IPDialInSchema>

export const CountryCodeSchema = z.string().regex(/\d{1,3}/)

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const OutboundPhoneNumberSchema = z.string().regex(/\d{10}/)

export type OutboundPhoneNumber = z.infer<typeof OutboundPhoneNumberSchema>

export const OneClickIdDelaySchema = z.string().min(1).max(2)

export type OneClickIdDelay = z.infer<typeof OneClickIdDelaySchema>

export const OneClickPinDelaySchema = z.string().min(1).max(2)

export type OneClickPinDelay = z.infer<typeof OneClickPinDelaySchema>

export const PSTNDialInSchema = z
  .object({
    CountryCode: z.intersection(CountryCodeSchema, z.any().meta({ description: 'The zip code.' })),
    PhoneNumber: z.intersection(
      OutboundPhoneNumberSchema,
      z.any().meta({ description: 'The phone number to call to join the conference.' }),
    ),
    OneClickIdDelay: z.intersection(
      OneClickIdDelaySchema,
      z
        .any()
        .meta({
          description:
            'The delay duration before Alexa enters the conference ID with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
        }),
    ),
    OneClickPinDelay: z.intersection(
      OneClickPinDelaySchema,
      z
        .any()
        .meta({
          description:
            'The delay duration before Alexa enters the conference pin with dual-tone multi-frequency (DTMF). Each number on the dial pad corresponds to a DTMF tone, which is how we send data over the telephone network.',
        }),
    ),
  })
  .meta({
    description: 'The information for public switched telephone network (PSTN) conferencing.',
  })

export type PSTNDialIn = z.infer<typeof PSTNDialInSchema>

export const RequirePinSchema = z.enum(['YES', 'NO', 'OPTIONAL'])

export type RequirePin = z.infer<typeof RequirePinSchema>

export const MeetingSettingSchema = z
  .object({
    RequirePin: z.intersection(
      RequirePinSchema,
      z.any().meta({ description: 'The values that indicate whether the pin is always required.' }),
    ),
  })
  .meta({
    description:
      '<p>The values that indicate whether a pin is always required (YES), never required (NO), or OPTIONAL.</p> <ul> <li> <p>If YES, Alexa will always ask for a meeting pin.</p> </li> <li> <p>If NO, Alexa will never ask for a meeting pin.</p> </li> <li> <p>If OPTIONAL, Alexa will ask if you have a meeting pin and if the customer responds with yes, it will ask for the meeting pin.</p> </li> </ul>',
  })

export type MeetingSetting = z.infer<typeof MeetingSettingSchema>

export const CreateConferenceProviderRequestSchema = z.object({
  ConferenceProviderName: z.intersection(
    ConferenceProviderNameSchema,
    z.any().meta({ description: 'The name of the conference provider.' }),
  ),
  ConferenceProviderType: z.intersection(
    ConferenceProviderTypeSchema,
    z.any().meta({ description: 'Represents a type within a list of predefined types.' }),
  ),
  IPDialIn: z
    .intersection(
      IPDialInSchema,
      z.any().meta({ description: 'The IP endpoint and protocol for calling.' }),
    )
    .exactOptional(),
  PSTNDialIn: z
    .intersection(
      PSTNDialInSchema,
      z.any().meta({ description: 'The information for PSTN conferencing.' }),
    )
    .exactOptional(),
  MeetingSetting: z.intersection(
    MeetingSettingSchema,
    z.any().meta({ description: 'The meeting settings for the conference provider.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z.any().meta({ description: 'The request token of the client.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags.',
        }),
    )
    .exactOptional(),
})

export type CreateConferenceProviderRequest = z.infer<typeof CreateConferenceProviderRequestSchema>

export const CreateContactResponseSchema = z.object({
  ContactArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created address book.' }),
    )
    .exactOptional(),
})

export type CreateContactResponse = z.infer<typeof CreateContactResponseSchema>

export const ContactNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type ContactName = z.infer<typeof ContactNameSchema>

export const RawPhoneNumberSchema = z
  .string()
  .regex(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/)
  .min(0)
  .max(50)

export type RawPhoneNumber = z.infer<typeof RawPhoneNumberSchema>

export const PhoneNumberTypeSchema = z.enum(['MOBILE', 'WORK', 'HOME'])

export type PhoneNumberType = z.infer<typeof PhoneNumberTypeSchema>

export const PhoneNumberSchema = z
  .object({
    Number: z.intersection(
      RawPhoneNumberSchema,
      z.any().meta({ description: 'The raw value of the phone number.' }),
    ),
    Type: z.intersection(
      PhoneNumberTypeSchema,
      z.any().meta({ description: 'The type of the phone number.' }),
    ),
  })
  .meta({
    description:
      'The phone number for the contact containing the raw number and phone number type.',
  })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhoneNumberListSchema = z.array(PhoneNumberSchema).min(0).max(3)

export type PhoneNumberList = z.infer<typeof PhoneNumberListSchema>

export const SipUriSchema = z
  .string()
  .regex(/^sip[s]?:([^@:]+)\@([^@]+)$/)
  .min(1)
  .max(256)

export type SipUri = z.infer<typeof SipUriSchema>

export const SipTypeSchema = z.literal('WORK')

export type SipType = z.infer<typeof SipTypeSchema>

export const SipAddressSchema = z
  .object({
    Uri: z.intersection(
      SipUriSchema,
      z.any().meta({ description: 'The URI for the SIP address.' }),
    ),
    Type: z.intersection(
      SipTypeSchema,
      z.any().meta({ description: 'The type of the SIP address.' }),
    ),
  })
  .meta({ description: 'The SIP address for the contact containing the URI and SIP address type.' })

export type SipAddress = z.infer<typeof SipAddressSchema>

export const SipAddressListSchema = z.array(SipAddressSchema).min(0).max(1)

export type SipAddressList = z.infer<typeof SipAddressListSchema>

export const CreateContactRequestSchema = z.object({
  DisplayName: z
    .intersection(
      ContactNameSchema,
      z.any().meta({ description: 'The name of the contact to display on the console.' }),
    )
    .exactOptional(),
  FirstName: z.intersection(
    ContactNameSchema,
    z
      .any()
      .meta({
        description:
          'The first name of the contact that is used to call the contact on the device.',
      }),
  ),
  LastName: z
    .intersection(
      ContactNameSchema,
      z
        .any()
        .meta({
          description:
            'The last name of the contact that is used to call the contact on the device.',
        }),
    )
    .exactOptional(),
  PhoneNumber: z
    .intersection(
      RawPhoneNumberSchema,
      z
        .any()
        .meta({
          description:
            'The phone number of the contact in E.164 format. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        }),
    )
    .exactOptional(),
  PhoneNumbers: z
    .intersection(
      PhoneNumberListSchema,
      z.any().meta({ description: 'The list of phone numbers for the contact.' }),
    )
    .exactOptional(),
  SipAddresses: z
    .intersection(
      SipAddressListSchema,
      z.any().meta({ description: 'The list of SIP addresses for the contact.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, user-specified identifier for this request that ensures idempotency.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags.',
        }),
    )
    .exactOptional(),
})

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>

export const CreateGatewayGroupResponseSchema = z.object({
  GatewayGroupArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the created gateway group.' }))
    .exactOptional(),
})

export type CreateGatewayGroupResponse = z.infer<typeof CreateGatewayGroupResponseSchema>

export const GatewayGroupNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type GatewayGroupName = z.infer<typeof GatewayGroupNameSchema>

export const GatewayGroupDescriptionSchema = z.string().min(0).max(200)

export type GatewayGroupDescription = z.infer<typeof GatewayGroupDescriptionSchema>

export const CreateGatewayGroupRequestSchema = z.object({
  Name: z.intersection(
    GatewayGroupNameSchema,
    z.any().meta({ description: 'The name of the gateway group.' }),
  ),
  Description: z
    .intersection(
      GatewayGroupDescriptionSchema,
      z.any().meta({ description: 'The description of the gateway group.' }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          ' A unique, user-specified identifier for the request that ensures idempotency.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags.',
        }),
    )
    .exactOptional(),
})

export type CreateGatewayGroupRequest = z.infer<typeof CreateGatewayGroupRequestSchema>

export const CreateNetworkProfileResponseSchema = z.object({
  NetworkProfileArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
    )
    .exactOptional(),
})

export type CreateNetworkProfileResponse = z.infer<typeof CreateNetworkProfileResponseSchema>

export const NetworkProfileNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type NetworkProfileName = z.infer<typeof NetworkProfileNameSchema>

export const NetworkProfileDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(200)

export type NetworkProfileDescription = z.infer<typeof NetworkProfileDescriptionSchema>

export const NetworkSsidSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(32)

export type NetworkSsid = z.infer<typeof NetworkSsidSchema>

export const NetworkSecurityTypeSchema = z.enum([
  'OPEN',
  'WEP',
  'WPA_PSK',
  'WPA2_PSK',
  'WPA2_ENTERPRISE',
])

export type NetworkSecurityType = z.infer<typeof NetworkSecurityTypeSchema>

export const NetworkEapMethodSchema = z.literal('EAP_TLS')

export type NetworkEapMethod = z.infer<typeof NetworkEapMethodSchema>

export const CurrentWiFiPasswordSchema = z
  .string()
  .regex(/[\x00-\x7F]*/)
  .min(5)
  .max(128)

export type CurrentWiFiPassword = z.infer<typeof CurrentWiFiPasswordSchema>

export const NextWiFiPasswordSchema = z
  .string()
  .regex(/(^$)|([\x00-\x7F]{5,})/)
  .min(0)
  .max(128)

export type NextWiFiPassword = z.infer<typeof NextWiFiPasswordSchema>

export const TrustAnchorSchema = z
  .string()
  .regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )

export type TrustAnchor = z.infer<typeof TrustAnchorSchema>

export const TrustAnchorListSchema = z.array(TrustAnchorSchema).min(1).max(5)

export type TrustAnchorList = z.infer<typeof TrustAnchorListSchema>

export const CreateNetworkProfileRequestSchema = z.object({
  NetworkProfileName: z.intersection(
    NetworkProfileNameSchema,
    z.any().meta({ description: 'The name of the network profile associated with a device.' }),
  ),
  Description: z
    .intersection(
      NetworkProfileDescriptionSchema,
      z.any().meta({ description: "Detailed information about a device's network profile." }),
    )
    .exactOptional(),
  Ssid: z.intersection(
    NetworkSsidSchema,
    z.any().meta({ description: 'The SSID of the Wi-Fi network.' }),
  ),
  SecurityType: z.intersection(
    NetworkSecurityTypeSchema,
    z
      .any()
      .meta({
        description:
          'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
      }),
  ),
  EapMethod: z
    .intersection(
      NetworkEapMethodSchema,
      z
        .any()
        .meta({
          description:
            'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
        }),
    )
    .exactOptional(),
  CurrentPassword: z
    .intersection(
      CurrentWiFiPasswordSchema,
      z.any().meta({ description: 'The current password of the Wi-Fi network.' }),
    )
    .exactOptional(),
  NextPassword: z
    .intersection(
      NextWiFiPasswordSchema,
      z
        .any()
        .meta({
          description:
            'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
        }),
    )
    .exactOptional(),
  CertificateAuthorityArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
        }),
    )
    .exactOptional(),
  TrustAnchors: z
    .intersection(
      TrustAnchorListSchema,
      z
        .any()
        .meta({
          description:
            'The root certificates of your authentication server that is installed on your devices and used to trust your authentication server during EAP negotiation. ',
        }),
    )
    .exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags. ',
        }),
    )
    .exactOptional(),
})

export type CreateNetworkProfileRequest = z.infer<typeof CreateNetworkProfileRequestSchema>

export const InvalidCertificateAuthorityExceptionSchema = z.any()

export type InvalidCertificateAuthorityException = z.infer<
  typeof InvalidCertificateAuthorityExceptionSchema
>

export const InvalidServiceLinkedRoleStateExceptionSchema = z.any()

export type InvalidServiceLinkedRoleStateException = z.infer<
  typeof InvalidServiceLinkedRoleStateExceptionSchema
>

export const CreateProfileResponseSchema = z.object({
  ProfileArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created room profile in the response.' }),
    )
    .exactOptional(),
})

export type CreateProfileResponse = z.infer<typeof CreateProfileResponseSchema>

export const ProfileNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type ProfileName = z.infer<typeof ProfileNameSchema>

export const TimezoneSchema = z.string().min(1).max(100)

export type Timezone = z.infer<typeof TimezoneSchema>

export const AddressSchema = z.string().min(1).max(500)

export type Address = z.infer<typeof AddressSchema>

export const DistanceUnitSchema = z.enum(['METRIC', 'IMPERIAL'])

export type DistanceUnit = z.infer<typeof DistanceUnitSchema>

export const TemperatureUnitSchema = z.enum(['FAHRENHEIT', 'CELSIUS'])

export type TemperatureUnit = z.infer<typeof TemperatureUnitSchema>

export const WakeWordSchema = z.enum(['ALEXA', 'AMAZON', 'ECHO', 'COMPUTER'])

export type WakeWord = z.infer<typeof WakeWordSchema>

export const DeviceLocaleSchema = z.string().min(1).max(256)

export type DeviceLocale = z.infer<typeof DeviceLocaleSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const MaxVolumeLimitSchema = z.int()

export type MaxVolumeLimit = z.infer<typeof MaxVolumeLimitSchema>

export const MinutesSchema = z.int()

export type Minutes = z.infer<typeof MinutesSchema>

export const EndOfMeetingReminderMinutesListSchema = z.array(MinutesSchema).length(1)

export type EndOfMeetingReminderMinutesList = z.infer<typeof EndOfMeetingReminderMinutesListSchema>

export const EndOfMeetingReminderTypeSchema = z.enum([
  'ANNOUNCEMENT_TIME_CHECK',
  'ANNOUNCEMENT_VARIABLE_TIME_LEFT',
  'CHIME',
  'KNOCK',
])

export type EndOfMeetingReminderType = z.infer<typeof EndOfMeetingReminderTypeSchema>

export const CreateEndOfMeetingReminderSchema = z
  .object({
    ReminderAtMinutes: z.intersection(
      EndOfMeetingReminderMinutesListSchema,
      z
        .any()
        .meta({
          description: ' A range of 3 to 15 minutes that determines when the reminder begins.',
        }),
    ),
    ReminderType: z.intersection(
      EndOfMeetingReminderTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of sound that users hear during the end of meeting reminder. ',
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether an end of meeting reminder is enabled or not.' }),
    ),
  })
  .meta({
    description:
      'Creates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending.',
  })

export type CreateEndOfMeetingReminder = z.infer<typeof CreateEndOfMeetingReminderSchema>

export const CreateInstantBookingSchema = z
  .object({
    DurationInMinutes: z.intersection(
      MinutesSchema,
      z
        .any()
        .meta({
          description:
            'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether instant booking is enabled or not.' }),
    ),
  })
  .meta({
    description:
      'Creates settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  })

export type CreateInstantBooking = z.infer<typeof CreateInstantBookingSchema>

export const CreateRequireCheckInSchema = z
  .object({
    ReleaseAfterMinutes: z.intersection(
      MinutesSchema,
      z
        .any()
        .meta({
          description:
            "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into.",
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether require check in is enabled or not.' }),
    ),
  })
  .meta({
    description:
      'Creates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released.',
  })

export type CreateRequireCheckIn = z.infer<typeof CreateRequireCheckInSchema>

export const CreateMeetingRoomConfigurationSchema = z
  .object({
    RoomUtilizationMetricsEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether room utilization metrics are enabled or not.' }),
      )
      .exactOptional(),
    EndOfMeetingReminder: CreateEndOfMeetingReminderSchema.exactOptional(),
    InstantBooking: z
      .intersection(
        CreateInstantBookingSchema,
        z
          .any()
          .meta({
            description:
              "Settings to automatically book a room for a configured duration if it's free when joining a meeting with Alexa.",
          }),
      )
      .exactOptional(),
    RequireCheckIn: z
      .intersection(
        CreateRequireCheckInSchema,
        z
          .any()
          .meta({
            description:
              "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.”",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates meeting room settings of a room profile.' })

export type CreateMeetingRoomConfiguration = z.infer<typeof CreateMeetingRoomConfigurationSchema>

export const CreateProfileRequestSchema = z.object({
  ProfileName: z.intersection(
    ProfileNameSchema,
    z.any().meta({ description: 'The name of a room profile.' }),
  ),
  Timezone: z.intersection(
    TimezoneSchema,
    z.any().meta({ description: 'The time zone used by a room profile.' }),
  ),
  Address: z.intersection(
    AddressSchema,
    z.any().meta({ description: 'The valid address for the room.' }),
  ),
  DistanceUnit: z.intersection(
    DistanceUnitSchema,
    z.any().meta({ description: 'The distance unit to be used by devices in the profile.' }),
  ),
  TemperatureUnit: z.intersection(
    TemperatureUnitSchema,
    z.any().meta({ description: 'The temperature unit to be used by devices in the profile.' }),
  ),
  WakeWord: z.intersection(
    WakeWordSchema,
    z.any().meta({ description: 'A wake word for Alexa, Echo, Amazon, or a computer.' }),
  ),
  Locale: z
    .intersection(
      DeviceLocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale of the room profile. (This is currently only available to a limited preview audience.)',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description: 'The user-specified token that is used during the creation of a profile.',
        }),
    )
    .exactOptional(),
  SetupModeDisabled: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether room profile setup is enabled.' }),
    )
    .exactOptional(),
  MaxVolumeLimit: z
    .intersection(
      MaxVolumeLimitSchema,
      z.any().meta({ description: 'The maximum volume limit for a room profile.' }),
    )
    .exactOptional(),
  PSTNEnabled: z
    .intersection(BooleanSchema, z.any().meta({ description: 'Whether PSTN calling is enabled.' }))
    .exactOptional(),
  DataRetentionOptIn: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether data retention of the profile is enabled.' }),
    )
    .exactOptional(),
  MeetingRoomConfiguration: z
    .intersection(
      CreateMeetingRoomConfigurationSchema,
      z.any().meta({ description: 'The meeting room settings of a room profile.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the profile.' }))
    .exactOptional(),
})

export type CreateProfileRequest = z.infer<typeof CreateProfileRequestSchema>

export const CreateRoomResponseSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created room in the response.' }),
    )
    .exactOptional(),
})

export type CreateRoomResponse = z.infer<typeof CreateRoomResponseSchema>

export const RoomNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type RoomName = z.infer<typeof RoomNameSchema>

export const RoomDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(200)

export type RoomDescription = z.infer<typeof RoomDescriptionSchema>

export const ProviderCalendarIdSchema = z.string().min(0).max(100)

export type ProviderCalendarId = z.infer<typeof ProviderCalendarIdSchema>

export const CreateRoomRequestSchema = z.object({
  RoomName: z.intersection(RoomNameSchema, z.any().meta({ description: 'The name for the room.' })),
  Description: z
    .intersection(
      RoomDescriptionSchema,
      z.any().meta({ description: 'The description for the room.' }),
    )
    .exactOptional(),
  ProfileArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The profile ARN for the room. This is required.' }),
    )
    .exactOptional(),
  ProviderCalendarId: z
    .intersection(
      ProviderCalendarIdSchema,
      z.any().meta({ description: 'The calendar ARN for the room.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, user-specified identifier for this request that ensures idempotency. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the room.' }))
    .exactOptional(),
})

export type CreateRoomRequest = z.infer<typeof CreateRoomRequestSchema>

export const CreateSkillGroupResponseSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created skill group in the response.' }),
    )
    .exactOptional(),
})

export type CreateSkillGroupResponse = z.infer<typeof CreateSkillGroupResponseSchema>

export const SkillGroupNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type SkillGroupName = z.infer<typeof SkillGroupNameSchema>

export const SkillGroupDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(200)

export type SkillGroupDescription = z.infer<typeof SkillGroupDescriptionSchema>

export const CreateSkillGroupRequestSchema = z.object({
  SkillGroupName: z.intersection(
    SkillGroupNameSchema,
    z.any().meta({ description: 'The name for the skill group.' }),
  ),
  Description: z
    .intersection(
      SkillGroupDescriptionSchema,
      z.any().meta({ description: 'The description for the skill group.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, user-specified identifier for this request that ensures idempotency. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the skill group.' }))
    .exactOptional(),
})

export type CreateSkillGroupRequest = z.infer<typeof CreateSkillGroupRequestSchema>

export const CreateUserResponseSchema = z.object({
  UserArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the newly created user in the response.' }),
    )
    .exactOptional(),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const UserUserIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9@_+.-]*/)
  .min(1)
  .max(128)

export type UserUserId = z.infer<typeof UserUserIdSchema>

export const UserFirstNameSchema = z
  .string()
  .regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u)
  .min(0)
  .max(30)

export type UserFirstName = z.infer<typeof UserFirstNameSchema>

export const UserLastNameSchema = z
  .string()
  .regex(/([A-Za-z\-' 0-9._]|\p{IsLetter})*/u)
  .min(0)
  .max(30)

export type UserLastName = z.infer<typeof UserLastNameSchema>

export const EmailSchema = z
  .string()
  .regex(/([0-9a-zA-Z]([+-.\w]*[0-9a-zA-Z])*@([0-9a-zA-Z]([-\w]*[0-9a-zA-Z]+)*\.)+[a-zA-Z]{2,9})/)
  .min(1)
  .max(128)

export type Email = z.infer<typeof EmailSchema>

export const CreateUserRequestSchema = z.object({
  UserId: z.intersection(UserUserIdSchema, z.any().meta({ description: 'The ARN for the user.' })),
  FirstName: z
    .intersection(
      UserFirstNameSchema,
      z.any().meta({ description: 'The first name for the user.' }),
    )
    .exactOptional(),
  LastName: z
    .intersection(UserLastNameSchema, z.any().meta({ description: 'The last name for the user.' }))
    .exactOptional(),
  Email: z
    .intersection(EmailSchema, z.any().meta({ description: 'The email address for the user.' }))
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, user-specified identifier for this request that ensures idempotency. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'The tags for the user.' }))
    .exactOptional(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteAddressBookResponseSchema = z.object({})

export type DeleteAddressBookResponse = z.infer<typeof DeleteAddressBookResponseSchema>

export const DeleteAddressBookRequestSchema = z.object({
  AddressBookArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the address book to delete.' }),
  ),
})

export type DeleteAddressBookRequest = z.infer<typeof DeleteAddressBookRequestSchema>

export const DeleteBusinessReportScheduleResponseSchema = z.object({})

export type DeleteBusinessReportScheduleResponse = z.infer<
  typeof DeleteBusinessReportScheduleResponseSchema
>

export const DeleteBusinessReportScheduleRequestSchema = z.object({
  ScheduleArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the business report schedule.' }),
  ),
})

export type DeleteBusinessReportScheduleRequest = z.infer<
  typeof DeleteBusinessReportScheduleRequestSchema
>

export const DeleteConferenceProviderResponseSchema = z.object({})

export type DeleteConferenceProviderResponse = z.infer<
  typeof DeleteConferenceProviderResponseSchema
>

export const DeleteConferenceProviderRequestSchema = z.object({
  ConferenceProviderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the conference provider.' }),
  ),
})

export type DeleteConferenceProviderRequest = z.infer<typeof DeleteConferenceProviderRequestSchema>

export const DeleteContactResponseSchema = z.object({})

export type DeleteContactResponse = z.infer<typeof DeleteContactResponseSchema>

export const DeleteContactRequestSchema = z.object({
  ContactArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the contact to delete.' }),
  ),
})

export type DeleteContactRequest = z.infer<typeof DeleteContactRequestSchema>

export const DeleteDeviceResponseSchema = z.object({})

export type DeleteDeviceResponse = z.infer<typeof DeleteDeviceResponseSchema>

export const DeleteDeviceRequestSchema = z.object({
  DeviceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the device for which to request details.' }),
  ),
})

export type DeleteDeviceRequest = z.infer<typeof DeleteDeviceRequestSchema>

export const DeleteDeviceUsageDataResponseSchema = z.object({})

export type DeleteDeviceUsageDataResponse = z.infer<typeof DeleteDeviceUsageDataResponseSchema>

export const DeviceUsageTypeSchema = z.literal('VOICE')

export type DeviceUsageType = z.infer<typeof DeviceUsageTypeSchema>

export const DeleteDeviceUsageDataRequestSchema = z.object({
  DeviceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the device.' })),
  DeviceUsageType: z.intersection(
    DeviceUsageTypeSchema,
    z.any().meta({ description: 'The type of usage data to delete.' }),
  ),
})

export type DeleteDeviceUsageDataRequest = z.infer<typeof DeleteDeviceUsageDataRequestSchema>

export const DeleteGatewayGroupResponseSchema = z.object({})

export type DeleteGatewayGroupResponse = z.infer<typeof DeleteGatewayGroupResponseSchema>

export const DeleteGatewayGroupRequestSchema = z.object({
  GatewayGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the gateway group to delete.' }),
  ),
})

export type DeleteGatewayGroupRequest = z.infer<typeof DeleteGatewayGroupRequestSchema>

export const ResourceAssociatedExceptionSchema = z.any()

export type ResourceAssociatedException = z.infer<typeof ResourceAssociatedExceptionSchema>

export const DeleteNetworkProfileResponseSchema = z.object({})

export type DeleteNetworkProfileResponse = z.infer<typeof DeleteNetworkProfileResponseSchema>

export const DeleteNetworkProfileRequestSchema = z.object({
  NetworkProfileArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
  ),
})

export type DeleteNetworkProfileRequest = z.infer<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProfileResponseSchema = z.object({})

export type DeleteProfileResponse = z.infer<typeof DeleteProfileResponseSchema>

export const DeleteProfileRequestSchema = z.object({
  ProfileArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the room profile to delete. Required.' }),
    )
    .exactOptional(),
})

export type DeleteProfileRequest = z.infer<typeof DeleteProfileRequestSchema>

export const DeleteRoomResponseSchema = z.object({})

export type DeleteRoomResponse = z.infer<typeof DeleteRoomResponseSchema>

export const DeleteRoomRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the room to delete. Required.' }),
    )
    .exactOptional(),
})

export type DeleteRoomRequest = z.infer<typeof DeleteRoomRequestSchema>

export const DeleteRoomSkillParameterResponseSchema = z.object({})

export type DeleteRoomSkillParameterResponse = z.infer<
  typeof DeleteRoomSkillParameterResponseSchema
>

export const RoomSkillParameterKeySchema = z.string().min(1).max(256)

export type RoomSkillParameterKey = z.infer<typeof RoomSkillParameterKeySchema>

export const DeleteRoomSkillParameterRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room from which to remove the room skill parameter details.',
        }),
    )
    .exactOptional(),
  SkillId: z.intersection(
    SkillIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the skill from which to remove the room skill parameter details.',
      }),
  ),
  ParameterKey: z.intersection(
    RoomSkillParameterKeySchema,
    z.any().meta({ description: 'The room skill parameter key for which to remove details.' }),
  ),
})

export type DeleteRoomSkillParameterRequest = z.infer<typeof DeleteRoomSkillParameterRequestSchema>

export const DeleteSkillAuthorizationResponseSchema = z.object({})

export type DeleteSkillAuthorizationResponse = z.infer<
  typeof DeleteSkillAuthorizationResponseSchema
>

export const DeleteSkillAuthorizationRequestSchema = z.object({
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The unique identifier of a skill.' }),
  ),
  RoomArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The room that the skill is authorized for.' }),
    )
    .exactOptional(),
})

export type DeleteSkillAuthorizationRequest = z.infer<typeof DeleteSkillAuthorizationRequestSchema>

export const DeleteSkillGroupResponseSchema = z.object({})

export type DeleteSkillGroupResponse = z.infer<typeof DeleteSkillGroupResponseSchema>

export const DeleteSkillGroupRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the skill group to delete. Required.' }),
    )
    .exactOptional(),
})

export type DeleteSkillGroupRequest = z.infer<typeof DeleteSkillGroupRequestSchema>

export const DeleteUserResponseSchema = z.object({})

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const EnrollmentIdSchema = z.string().min(0).max(128)

export type EnrollmentId = z.infer<typeof EnrollmentIdSchema>

export const DeleteUserRequestSchema = z.object({
  UserArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the user to delete in the organization. Required.' }),
    )
    .exactOptional(),
  EnrollmentId: z.intersection(
    EnrollmentIdSchema,
    z
      .any()
      .meta({ description: "The ARN of the user's enrollment in the organization. Required." }),
  ),
})

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const DisassociateContactFromAddressBookResponseSchema = z.object({})

export type DisassociateContactFromAddressBookResponse = z.infer<
  typeof DisassociateContactFromAddressBookResponseSchema
>

export const DisassociateContactFromAddressBookRequestSchema = z.object({
  ContactArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the contact to disassociate from an address book.' }),
  ),
  AddressBookArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the address from which to disassociate the contact.' }),
  ),
})

export type DisassociateContactFromAddressBookRequest = z.infer<
  typeof DisassociateContactFromAddressBookRequestSchema
>

export const DisassociateDeviceFromRoomResponseSchema = z.object({})

export type DisassociateDeviceFromRoomResponse = z.infer<
  typeof DisassociateDeviceFromRoomResponseSchema
>

export const DisassociateDeviceFromRoomRequestSchema = z.object({
  DeviceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the device to disassociate from a room. Required.' }),
    )
    .exactOptional(),
})

export type DisassociateDeviceFromRoomRequest = z.infer<
  typeof DisassociateDeviceFromRoomRequestSchema
>

export const DisassociateSkillFromSkillGroupResponseSchema = z.object({})

export type DisassociateSkillFromSkillGroupResponse = z.infer<
  typeof DisassociateSkillFromSkillGroupResponseSchema
>

export const DisassociateSkillFromSkillGroupRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique identifier of a skill. Required.' }),
    )
    .exactOptional(),
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The ARN of a skill group to associate to a skill.' }),
  ),
})

export type DisassociateSkillFromSkillGroupRequest = z.infer<
  typeof DisassociateSkillFromSkillGroupRequestSchema
>

export const DisassociateSkillFromUsersResponseSchema = z.object({})

export type DisassociateSkillFromUsersResponse = z.infer<
  typeof DisassociateSkillFromUsersResponseSchema
>

export const DisassociateSkillFromUsersRequestSchema = z.object({
  SkillId: z.intersection(
    SkillIdSchema,
    z
      .any()
      .meta({
        description: ' The private skill ID you want to make unavailable for enrolled users.',
      }),
  ),
})

export type DisassociateSkillFromUsersRequest = z.infer<
  typeof DisassociateSkillFromUsersRequestSchema
>

export const DisassociateSkillGroupFromRoomResponseSchema = z.object({})

export type DisassociateSkillGroupFromRoomResponse = z.infer<
  typeof DisassociateSkillGroupFromRoomResponseSchema
>

export const DisassociateSkillGroupFromRoomRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the skill group to disassociate from a room. Required.' }),
    )
    .exactOptional(),
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the room from which the skill group is to be disassociated. Required.',
        }),
    )
    .exactOptional(),
})

export type DisassociateSkillGroupFromRoomRequest = z.infer<
  typeof DisassociateSkillGroupFromRoomRequestSchema
>

export const ForgetSmartHomeAppliancesResponseSchema = z.object({})

export type ForgetSmartHomeAppliancesResponse = z.infer<
  typeof ForgetSmartHomeAppliancesResponseSchema
>

export const ForgetSmartHomeAppliancesRequestSchema = z.object({
  RoomArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The room that the appliances are associated with.' }),
  ),
})

export type ForgetSmartHomeAppliancesRequest = z.infer<
  typeof ForgetSmartHomeAppliancesRequestSchema
>

export const AddressBookSchema = z
  .object({
    AddressBookArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the address book.' }))
      .exactOptional(),
    Name: z
      .intersection(
        AddressBookNameSchema,
        z.any().meta({ description: 'The name of the address book.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AddressBookDescriptionSchema,
        z.any().meta({ description: 'The description of the address book.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An address book with attributes.' })

export type AddressBook = z.infer<typeof AddressBookSchema>

export const GetAddressBookResponseSchema = z.object({
  AddressBook: z
    .intersection(
      AddressBookSchema,
      z.any().meta({ description: 'The details of the requested address book.' }),
    )
    .exactOptional(),
})

export type GetAddressBookResponse = z.infer<typeof GetAddressBookResponseSchema>

export const GetAddressBookRequestSchema = z.object({
  AddressBookArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the address book for which to request details.' }),
  ),
})

export type GetAddressBookRequest = z.infer<typeof GetAddressBookRequestSchema>

export const ConferencePreferenceSchema = z
  .object({
    DefaultConferenceProviderArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the default conference provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The default conference provider that is used if no other scheduled meetings are detected.',
  })

export type ConferencePreference = z.infer<typeof ConferencePreferenceSchema>

export const GetConferencePreferenceResponseSchema = z.object({
  Preference: z
    .intersection(
      ConferencePreferenceSchema,
      z.any().meta({ description: 'The conference preference.' }),
    )
    .exactOptional(),
})

export type GetConferencePreferenceResponse = z.infer<typeof GetConferencePreferenceResponseSchema>

export const GetConferencePreferenceRequestSchema = z.object({})

export type GetConferencePreferenceRequest = z.infer<typeof GetConferencePreferenceRequestSchema>

export const ConferenceProviderSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the newly created conference provider.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ConferenceProviderNameSchema,
        z.any().meta({ description: 'The name of the conference provider.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ConferenceProviderTypeSchema,
        z.any().meta({ description: 'The type of conference providers.' }),
      )
      .exactOptional(),
    IPDialIn: z
      .intersection(
        IPDialInSchema,
        z.any().meta({ description: 'The IP endpoint and protocol for calling.' }),
      )
      .exactOptional(),
    PSTNDialIn: z
      .intersection(
        PSTNDialInSchema,
        z.any().meta({ description: 'The information for PSTN conferencing.' }),
      )
      .exactOptional(),
    MeetingSetting: z
      .intersection(
        MeetingSettingSchema,
        z.any().meta({ description: 'The meeting settings for the conference provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An entity that provides a conferencing solution. Alexa for Business acts as the voice interface and mediator that connects users to their preferred conference provider. Examples of conference providers include Amazon Chime, Zoom, Cisco, and Polycom. ',
  })

export type ConferenceProvider = z.infer<typeof ConferenceProviderSchema>

export const GetConferenceProviderResponseSchema = z.object({
  ConferenceProvider: z
    .intersection(
      ConferenceProviderSchema,
      z.any().meta({ description: 'The conference provider.' }),
    )
    .exactOptional(),
})

export type GetConferenceProviderResponse = z.infer<typeof GetConferenceProviderResponseSchema>

export const GetConferenceProviderRequestSchema = z.object({
  ConferenceProviderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the newly created conference provider.' }),
  ),
})

export type GetConferenceProviderRequest = z.infer<typeof GetConferenceProviderRequestSchema>

export const ContactSchema = z
  .object({
    ContactArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the contact.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The name of the contact to display on the console.' }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(
        ContactNameSchema,
        z
          .any()
          .meta({
            description: 'The first name of the contact, used to call the contact on the device.',
          }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        ContactNameSchema,
        z
          .any()
          .meta({
            description: 'The last name of the contact, used to call the contact on the device.',
          }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        RawPhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
          }),
      )
      .exactOptional(),
    PhoneNumbers: z
      .intersection(
        PhoneNumberListSchema,
        z.any().meta({ description: 'The list of phone numbers for the contact.' }),
      )
      .exactOptional(),
    SipAddresses: z
      .intersection(
        SipAddressListSchema,
        z.any().meta({ description: 'The list of SIP addresses for the contact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A contact with attributes.' })

export type Contact = z.infer<typeof ContactSchema>

export const GetContactResponseSchema = z.object({
  Contact: z
    .intersection(
      ContactSchema,
      z.any().meta({ description: 'The details of the requested contact.' }),
    )
    .exactOptional(),
})

export type GetContactResponse = z.infer<typeof GetContactResponseSchema>

export const GetContactRequestSchema = z.object({
  ContactArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the contact for which to request details.' }),
  ),
})

export type GetContactRequest = z.infer<typeof GetContactRequestSchema>

export const DeviceSerialNumberSchema = z.string().regex(/[a-zA-Z0-9]{1,200}/)

export type DeviceSerialNumber = z.infer<typeof DeviceSerialNumberSchema>

export const DeviceTypeSchema = z.string().regex(/[a-zA-Z0-9]{1,200}/)

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(2)
  .max(100)

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const SoftwareVersionSchema = z.string()

export type SoftwareVersion = z.infer<typeof SoftwareVersionSchema>

export const MacAddressSchema = z.string()

export type MacAddress = z.infer<typeof MacAddressSchema>

export const DeviceStatusSchema = z.enum([
  'READY',
  'PENDING',
  'WAS_OFFLINE',
  'DEREGISTERED',
  'FAILED',
])

export type DeviceStatus = z.infer<typeof DeviceStatusSchema>

export const FeatureSchema = z.enum([
  'BLUETOOTH',
  'VOLUME',
  'NOTIFICATIONS',
  'LISTS',
  'SKILLS',
  'NETWORK_PROFILE',
  'SETTINGS',
  'ALL',
])

export type Feature = z.infer<typeof FeatureSchema>

export const DeviceStatusDetailCodeSchema = z.enum([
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

export type DeviceStatusDetailCode = z.infer<typeof DeviceStatusDetailCodeSchema>

export const DeviceStatusDetailSchema = z
  .object({
    Feature: z
      .intersection(
        FeatureSchema,
        z.any().meta({ description: 'The list of available features on the device.' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        DeviceStatusDetailCodeSchema,
        z.any().meta({ description: 'The device status detail code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of a device’s status.' })

export type DeviceStatusDetail = z.infer<typeof DeviceStatusDetailSchema>

export const DeviceStatusDetailsSchema = z.array(DeviceStatusDetailSchema)

export type DeviceStatusDetails = z.infer<typeof DeviceStatusDetailsSchema>

export const ConnectionStatusSchema = z.enum(['ONLINE', 'OFFLINE'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionStatusUpdatedTimeSchema = z.iso.datetime({ offset: true })

export type ConnectionStatusUpdatedTime = z.infer<typeof ConnectionStatusUpdatedTimeSchema>

export const DeviceStatusInfoSchema = z
  .object({
    DeviceStatusDetails: z
      .intersection(
        DeviceStatusDetailsSchema,
        z.any().meta({ description: 'One or more device status detail descriptions.' }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        ConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The latest available information about the connection status of a device. ',
          }),
      )
      .exactOptional(),
    ConnectionStatusUpdatedTime: z
      .intersection(
        ConnectionStatusUpdatedTimeSchema,
        z
          .any()
          .meta({ description: 'The time (in epoch) when the device connection status changed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Detailed information about a device's status." })

export type DeviceStatusInfo = z.infer<typeof DeviceStatusInfoSchema>

export const CertificateTimeSchema = z.iso.datetime({ offset: true })

export type CertificateTime = z.infer<typeof CertificateTimeSchema>

export const DeviceNetworkProfileInfoSchema = z
  .object({
    NetworkProfileArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the certificate associated with a device.' }),
      )
      .exactOptional(),
    CertificateExpirationTime: z
      .intersection(
        CertificateTimeSchema,
        z.any().meta({ description: 'The time (in epoch) when the certificate expires.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Detailed information about a device's network profile." })

export type DeviceNetworkProfileInfo = z.infer<typeof DeviceNetworkProfileInfoSchema>

export const DeviceSchema = z
  .object({
    DeviceArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a device.' }))
      .exactOptional(),
    DeviceSerialNumber: z
      .intersection(
        DeviceSerialNumberSchema,
        z.any().meta({ description: 'The serial number of a device.' }),
      )
      .exactOptional(),
    DeviceType: z
      .intersection(DeviceTypeSchema, z.any().meta({ description: 'The type of a device.' }))
      .exactOptional(),
    DeviceName: z
      .intersection(DeviceNameSchema, z.any().meta({ description: 'The name of a device.' }))
      .exactOptional(),
    SoftwareVersion: z
      .intersection(
        SoftwareVersionSchema,
        z.any().meta({ description: 'The software version of a device.' }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(MacAddressSchema, z.any().meta({ description: 'The MAC address of a device.' }))
      .exactOptional(),
    RoomArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The room ARN of a device.' }))
      .exactOptional(),
    DeviceStatus: z
      .intersection(
        DeviceStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of a device. If the status is not READY, check the DeviceStatusInfo value for details.',
          }),
      )
      .exactOptional(),
    DeviceStatusInfo: z
      .intersection(
        DeviceStatusInfoSchema,
        z.any().meta({ description: "Detailed information about a device's status." }),
      )
      .exactOptional(),
    NetworkProfileInfo: z
      .intersection(
        DeviceNetworkProfileInfoSchema,
        z.any().meta({ description: "Detailed information about a device's network profile." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A device with attributes.' })

export type Device = z.infer<typeof DeviceSchema>

export const GetDeviceResponseSchema = z.object({
  Device: z
    .intersection(
      DeviceSchema,
      z.any().meta({ description: 'The details of the device requested. Required.' }),
    )
    .exactOptional(),
})

export type GetDeviceResponse = z.infer<typeof GetDeviceResponseSchema>

export const GetDeviceRequestSchema = z.object({
  DeviceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the device for which to request details. Required.' }),
    )
    .exactOptional(),
})

export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>

export const GatewayNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(253)

export type GatewayName = z.infer<typeof GatewayNameSchema>

export const GatewayDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(200)

export type GatewayDescription = z.infer<typeof GatewayDescriptionSchema>

export const GatewayVersionSchema = z.string().min(1).max(50)

export type GatewayVersion = z.infer<typeof GatewayVersionSchema>

export const GatewaySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the gateway.' }))
      .exactOptional(),
    Name: z
      .intersection(GatewayNameSchema, z.any().meta({ description: 'The name of the gateway.' }))
      .exactOptional(),
    Description: z
      .intersection(
        GatewayDescriptionSchema,
        z.any().meta({ description: 'The description of the gateway.' }),
      )
      .exactOptional(),
    GatewayGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the gateway group that the gateway is associated to.' }),
      )
      .exactOptional(),
    SoftwareVersion: z
      .intersection(
        GatewayVersionSchema,
        z
          .any()
          .meta({
            description:
              'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the gateway. ' })

export type Gateway = z.infer<typeof GatewaySchema>

export const GetGatewayResponseSchema = z.object({
  Gateway: z
    .intersection(GatewaySchema, z.any().meta({ description: 'The details of the gateway.' }))
    .exactOptional(),
})

export type GetGatewayResponse = z.infer<typeof GetGatewayResponseSchema>

export const GetGatewayRequestSchema = z.object({
  GatewayArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the gateway to get.' }),
  ),
})

export type GetGatewayRequest = z.infer<typeof GetGatewayRequestSchema>

export const GatewayGroupSchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the gateway group.' }))
      .exactOptional(),
    Name: z
      .intersection(
        GatewayGroupNameSchema,
        z.any().meta({ description: 'The name of the gateway group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        GatewayGroupDescriptionSchema,
        z.any().meta({ description: 'The description of the gateway group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the gateway group.' })

export type GatewayGroup = z.infer<typeof GatewayGroupSchema>

export const GetGatewayGroupResponseSchema = z.object({
  GatewayGroup: GatewayGroupSchema.exactOptional(),
})

export type GetGatewayGroupResponse = z.infer<typeof GetGatewayGroupResponseSchema>

export const GetGatewayGroupRequestSchema = z.object({
  GatewayGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the gateway group to get.' }),
  ),
})

export type GetGatewayGroupRequest = z.infer<typeof GetGatewayGroupRequestSchema>

export const OrganizationNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type OrganizationName = z.infer<typeof OrganizationNameSchema>

export const ShortSkillIdListSchema = z.array(SkillIdSchema).min(0).max(3)

export type ShortSkillIdList = z.infer<typeof ShortSkillIdListSchema>

export const GetInvitationConfigurationResponseSchema = z.object({
  OrganizationName: z
    .intersection(
      OrganizationNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the organization sending the enrollment invite to a user.',
        }),
    )
    .exactOptional(),
  ContactEmail: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            'The email ID of the organization or individual contact that the enrolled user can use. ',
        }),
    )
    .exactOptional(),
  PrivateSkillIds: z
    .intersection(
      ShortSkillIdListSchema,
      z
        .any()
        .meta({
          description:
            'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
        }),
    )
    .exactOptional(),
})

export type GetInvitationConfigurationResponse = z.infer<
  typeof GetInvitationConfigurationResponseSchema
>

export const GetInvitationConfigurationRequestSchema = z.object({})

export type GetInvitationConfigurationRequest = z.infer<
  typeof GetInvitationConfigurationRequestSchema
>

export const NetworkProfileSchema = z
  .object({
    NetworkProfileArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
      )
      .exactOptional(),
    NetworkProfileName: z
      .intersection(
        NetworkProfileNameSchema,
        z.any().meta({ description: 'The name of the network profile associated with a device.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NetworkProfileDescriptionSchema,
        z.any().meta({ description: "Detailed information about a device's network profile." }),
      )
      .exactOptional(),
    Ssid: z
      .intersection(
        NetworkSsidSchema,
        z.any().meta({ description: 'The SSID of the Wi-Fi network.' }),
      )
      .exactOptional(),
    SecurityType: z
      .intersection(
        NetworkSecurityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
          }),
      )
      .exactOptional(),
    EapMethod: z
      .intersection(
        NetworkEapMethodSchema,
        z
          .any()
          .meta({
            description:
              'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported. ',
          }),
      )
      .exactOptional(),
    CurrentPassword: z
      .intersection(
        CurrentWiFiPasswordSchema,
        z.any().meta({ description: 'The current password of the Wi-Fi network.' }),
      )
      .exactOptional(),
    NextPassword: z
      .intersection(
        NextWiFiPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
          }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
          }),
      )
      .exactOptional(),
    TrustAnchors: z
      .intersection(
        TrustAnchorListSchema,
        z
          .any()
          .meta({
            description:
              'The root certificates of your authentication server, which is installed on your devices and used to trust your authentication server during EAP negotiation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The network profile associated with a device.' })

export type NetworkProfile = z.infer<typeof NetworkProfileSchema>

export const GetNetworkProfileResponseSchema = z.object({
  NetworkProfile: z
    .intersection(
      NetworkProfileSchema,
      z.any().meta({ description: 'The network profile associated with a device.' }),
    )
    .exactOptional(),
})

export type GetNetworkProfileResponse = z.infer<typeof GetNetworkProfileResponseSchema>

export const GetNetworkProfileRequestSchema = z.object({
  NetworkProfileArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
  ),
})

export type GetNetworkProfileRequest = z.infer<typeof GetNetworkProfileRequestSchema>

export const InvalidSecretsManagerResourceExceptionSchema = z.any()

export type InvalidSecretsManagerResourceException = z.infer<
  typeof InvalidSecretsManagerResourceExceptionSchema
>

export const EndOfMeetingReminderSchema = z
  .object({
    ReminderAtMinutes: z
      .intersection(
        EndOfMeetingReminderMinutesListSchema,
        z
          .any()
          .meta({
            description: 'A range of 3 to 15 minutes that determines when the reminder begins.',
          }),
      )
      .exactOptional(),
    ReminderType: z
      .intersection(
        EndOfMeetingReminderTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of sound that users hear during the end of meeting reminder. ',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether an end of meeting reminder is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  })

export type EndOfMeetingReminder = z.infer<typeof EndOfMeetingReminderSchema>

export const InstantBookingSchema = z
  .object({
    DurationInMinutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa. ',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether instant booking is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the instant booking feature that are applied to a room profile. When users start their meeting with Alexa, Alexa automatically books the room for the configured duration if the room is available.',
  })

export type InstantBooking = z.infer<typeof InstantBookingSchema>

export const RequireCheckInSchema = z
  .object({
    ReleaseAfterMinutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether require check in is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  })

export type RequireCheckIn = z.infer<typeof RequireCheckInSchema>

export const MeetingRoomConfigurationSchema = z
  .object({
    RoomUtilizationMetricsEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether room utilization metrics are enabled or not.' }),
      )
      .exactOptional(),
    EndOfMeetingReminder: z
      .intersection(
        EndOfMeetingReminderSchema,
        z
          .any()
          .meta({
            description:
              'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          }),
      )
      .exactOptional(),
    InstantBooking: z
      .intersection(
        InstantBookingSchema,
        z
          .any()
          .meta({
            description:
              'Settings to automatically book the room if available for a configured duration when joining a meeting with Alexa. ',
          }),
      )
      .exactOptional(),
    RequireCheckIn: z
      .intersection(
        RequireCheckInSchema,
        z
          .any()
          .meta({
            description:
              "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into. This makes the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Meeting room settings of a room profile.' })

export type MeetingRoomConfiguration = z.infer<typeof MeetingRoomConfigurationSchema>

export const ProfileSchema = z
  .object({
    ProfileArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a room profile.' }))
      .exactOptional(),
    ProfileName: z
      .intersection(ProfileNameSchema, z.any().meta({ description: 'The name of a room profile.' }))
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Retrieves if the profile is default or not.' }),
      )
      .exactOptional(),
    Address: z
      .intersection(AddressSchema, z.any().meta({ description: 'The address of a room profile.' }))
      .exactOptional(),
    Timezone: z
      .intersection(
        TimezoneSchema,
        z.any().meta({ description: 'The time zone of a room profile.' }),
      )
      .exactOptional(),
    DistanceUnit: z
      .intersection(
        DistanceUnitSchema,
        z.any().meta({ description: 'The distance unit of a room profile.' }),
      )
      .exactOptional(),
    TemperatureUnit: z
      .intersection(
        TemperatureUnitSchema,
        z.any().meta({ description: 'The temperature unit of a room profile.' }),
      )
      .exactOptional(),
    WakeWord: z
      .intersection(
        WakeWordSchema,
        z.any().meta({ description: 'The wake word of a room profile.' }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        DeviceLocaleSchema,
        z
          .any()
          .meta({
            description:
              'The locale of a room profile. (This is currently available only to a limited preview audience.)',
          }),
      )
      .exactOptional(),
    SetupModeDisabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'The setup mode of a room profile.' }),
      )
      .exactOptional(),
    MaxVolumeLimit: z
      .intersection(
        MaxVolumeLimitSchema,
        z.any().meta({ description: 'The max volume limit of a room profile.' }),
      )
      .exactOptional(),
    PSTNEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'The PSTN setting of a room profile.' }),
      )
      .exactOptional(),
    DataRetentionOptIn: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether data retention of the profile is enabled.' }),
      )
      .exactOptional(),
    AddressBookArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the address book.' }))
      .exactOptional(),
    MeetingRoomConfiguration: z
      .intersection(
        MeetingRoomConfigurationSchema,
        z.any().meta({ description: 'Meeting room settings of a room profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A room profile with attributes.' })

export type Profile = z.infer<typeof ProfileSchema>

export const GetProfileResponseSchema = z.object({
  Profile: z
    .intersection(
      ProfileSchema,
      z.any().meta({ description: 'The details of the room profile requested. Required.' }),
    )
    .exactOptional(),
})

export type GetProfileResponse = z.infer<typeof GetProfileResponseSchema>

export const GetProfileRequestSchema = z.object({
  ProfileArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room profile for which to request details. Required.',
        }),
    )
    .exactOptional(),
})

export type GetProfileRequest = z.infer<typeof GetProfileRequestSchema>

export const RoomSchema = z
  .object({
    RoomArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a room.' }))
      .exactOptional(),
    RoomName: z
      .intersection(RoomNameSchema, z.any().meta({ description: 'The name of a room.' }))
      .exactOptional(),
    Description: z
      .intersection(
        RoomDescriptionSchema,
        z.any().meta({ description: 'The description of a room.' }),
      )
      .exactOptional(),
    ProviderCalendarId: z
      .intersection(
        ProviderCalendarIdSchema,
        z.any().meta({ description: 'The provider calendar ARN of a room.' }),
      )
      .exactOptional(),
    ProfileArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The profile ARN of a room.' }))
      .exactOptional(),
  })
  .meta({ description: 'A room with attributes.' })

export type Room = z.infer<typeof RoomSchema>

export const GetRoomResponseSchema = z.object({
  Room: z
    .intersection(RoomSchema, z.any().meta({ description: 'The details of the room requested.' }))
    .exactOptional(),
})

export type GetRoomResponse = z.infer<typeof GetRoomResponseSchema>

export const GetRoomRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the room for which to request details. Required.' }),
    )
    .exactOptional(),
})

export type GetRoomRequest = z.infer<typeof GetRoomRequestSchema>

export const RoomSkillParameterValueSchema = z.string().min(1).max(512)

export type RoomSkillParameterValue = z.infer<typeof RoomSkillParameterValueSchema>

export const RoomSkillParameterSchema = z
  .object({
    ParameterKey: z.intersection(
      RoomSkillParameterKeySchema,
      z
        .any()
        .meta({
          description:
            'The parameter key of a room skill parameter. ParameterKey is an enumerated type that only takes “DEFAULT” or “SCOPE” as valid values.',
        }),
    ),
    ParameterValue: z.intersection(
      RoomSkillParameterValueSchema,
      z.any().meta({ description: 'The parameter value of a room skill parameter.' }),
    ),
  })
  .meta({ description: 'A skill parameter associated with a room.' })

export type RoomSkillParameter = z.infer<typeof RoomSkillParameterSchema>

export const GetRoomSkillParameterResponseSchema = z.object({
  RoomSkillParameter: z
    .intersection(
      RoomSkillParameterSchema,
      z.any().meta({ description: 'The details of the room skill parameter requested. Required.' }),
    )
    .exactOptional(),
})

export type GetRoomSkillParameterResponse = z.infer<typeof GetRoomSkillParameterResponseSchema>

export const GetRoomSkillParameterRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room from which to get the room skill parameter details. ',
        }),
    )
    .exactOptional(),
  SkillId: z.intersection(
    SkillIdSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the skill from which to get the room skill parameter details. Required.',
      }),
  ),
  ParameterKey: z.intersection(
    RoomSkillParameterKeySchema,
    z
      .any()
      .meta({ description: 'The room skill parameter key for which to get details. Required.' }),
  ),
})

export type GetRoomSkillParameterRequest = z.infer<typeof GetRoomSkillParameterRequestSchema>

export const SkillGroupSchema = z
  .object({
    SkillGroupArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a skill group.' }))
      .exactOptional(),
    SkillGroupName: z
      .intersection(
        SkillGroupNameSchema,
        z.any().meta({ description: 'The name of a skill group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SkillGroupDescriptionSchema,
        z.any().meta({ description: 'The description of a skill group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A skill group with attributes.' })

export type SkillGroup = z.infer<typeof SkillGroupSchema>

export const GetSkillGroupResponseSchema = z.object({
  SkillGroup: z
    .intersection(
      SkillGroupSchema,
      z.any().meta({ description: 'The details of the skill group requested. Required.' }),
    )
    .exactOptional(),
})

export type GetSkillGroupResponse = z.infer<typeof GetSkillGroupResponseSchema>

export const GetSkillGroupRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the skill group for which to get details. Required.' }),
    )
    .exactOptional(),
})

export type GetSkillGroupRequest = z.infer<typeof GetSkillGroupRequestSchema>

export const BusinessReportStatusSchema = z.enum(['RUNNING', 'SUCCEEDED', 'FAILED'])

export type BusinessReportStatus = z.infer<typeof BusinessReportStatusSchema>

export const BusinessReportFailureCodeSchema = z.enum([
  'ACCESS_DENIED',
  'NO_SUCH_BUCKET',
  'INTERNAL_FAILURE',
])

export type BusinessReportFailureCode = z.infer<typeof BusinessReportFailureCodeSchema>

export const BusinessReportS3PathSchema = z.string()

export type BusinessReportS3Path = z.infer<typeof BusinessReportS3PathSchema>

export const BusinessReportS3LocationSchema = z
  .object({
    Path: z
      .intersection(
        BusinessReportS3PathSchema,
        z.any().meta({ description: 'The path of the business report.' }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(
        CustomerS3BucketNameSchema,
        z.any().meta({ description: 'The S3 bucket name of the output reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The S3 location of the output reports.' })

export type BusinessReportS3Location = z.infer<typeof BusinessReportS3LocationSchema>

export const BusinessReportDeliveryTimeSchema = z.iso.datetime({ offset: true })

export type BusinessReportDeliveryTime = z.infer<typeof BusinessReportDeliveryTimeSchema>

export const BusinessReportDownloadUrlSchema = z.string()

export type BusinessReportDownloadUrl = z.infer<typeof BusinessReportDownloadUrlSchema>

export const BusinessReportSchema = z
  .object({
    Status: z
      .intersection(
        BusinessReportStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the report generation execution (RUNNING, SUCCEEDED, or FAILED).',
          }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(
        BusinessReportFailureCodeSchema,
        z.any().meta({ description: 'The failure code.' }),
      )
      .exactOptional(),
    S3Location: z
      .intersection(
        BusinessReportS3LocationSchema,
        z.any().meta({ description: 'The S3 location of the output reports.' }),
      )
      .exactOptional(),
    DeliveryTime: z
      .intersection(
        BusinessReportDeliveryTimeSchema,
        z.any().meta({ description: 'The time of report delivery.' }),
      )
      .exactOptional(),
    DownloadUrl: z
      .intersection(
        BusinessReportDownloadUrlSchema,
        z.any().meta({ description: 'The download link where a user can download the report.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Usage report with specified parameters.' })

export type BusinessReport = z.infer<typeof BusinessReportSchema>

export const BusinessReportScheduleSchema = z
  .object({
    ScheduleArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the business report schedule.' }),
      )
      .exactOptional(),
    ScheduleName: z
      .intersection(
        BusinessReportScheduleNameSchema,
        z.any().meta({ description: 'The name identifier of the schedule.' }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(
        CustomerS3BucketNameSchema,
        z.any().meta({ description: 'The S3 bucket name of the output reports.' }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z.any().meta({ description: 'The S3 key where the report is delivered.' }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        BusinessReportFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format of the generated report (individual CSV files or zipped files of individual files).',
          }),
      )
      .exactOptional(),
    ContentRange: z
      .intersection(
        BusinessReportContentRangeSchema,
        z.any().meta({ description: 'The content range of the reports.' }),
      )
      .exactOptional(),
    Recurrence: z
      .intersection(
        BusinessReportRecurrenceSchema,
        z.any().meta({ description: 'The recurrence of the reports.' }),
      )
      .exactOptional(),
    LastBusinessReport: z
      .intersection(
        BusinessReportSchema,
        z
          .any()
          .meta({
            description:
              'The details of the last business report delivery for a specified time interval.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The schedule of the usage report.' })

export type BusinessReportSchedule = z.infer<typeof BusinessReportScheduleSchema>

export const BusinessReportScheduleListSchema = z.array(BusinessReportScheduleSchema)

export type BusinessReportScheduleList = z.infer<typeof BusinessReportScheduleListSchema>

export const NextTokenSchema = z.string().min(1).max(1100)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListBusinessReportSchedulesResponseSchema = z.object({
  BusinessReportSchedules: z
    .intersection(
      BusinessReportScheduleListSchema,
      z.any().meta({ description: 'The schedule of the reports.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token used to list the remaining schedules from the previous API call.',
        }),
    )
    .exactOptional(),
})

export type ListBusinessReportSchedulesResponse = z.infer<
  typeof ListBusinessReportSchedulesResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListBusinessReportSchedulesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token used to list the remaining schedules from the previous API call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of schedules listed in the call.' }),
    )
    .exactOptional(),
})

export type ListBusinessReportSchedulesRequest = z.infer<
  typeof ListBusinessReportSchedulesRequestSchema
>

export const ConferenceProvidersListSchema = z.array(ConferenceProviderSchema)

export type ConferenceProvidersList = z.infer<typeof ConferenceProvidersListSchema>

export const ListConferenceProvidersResponseSchema = z.object({
  ConferenceProviders: z
    .intersection(
      ConferenceProvidersListSchema,
      z.any().meta({ description: 'The conference providers.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
})

export type ListConferenceProvidersResponse = z.infer<typeof ListConferenceProvidersResponseSchema>

export const ListConferenceProvidersRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of conference providers to be returned, per paginated calls.',
        }),
    )
    .exactOptional(),
})

export type ListConferenceProvidersRequest = z.infer<typeof ListConferenceProvidersRequestSchema>

export const DeviceEventTypeSchema = z.enum(['CONNECTION_STATUS', 'DEVICE_STATUS'])

export type DeviceEventType = z.infer<typeof DeviceEventTypeSchema>

export const DeviceEventValueSchema = z.string()

export type DeviceEventValue = z.infer<typeof DeviceEventValueSchema>

export const DeviceEventTimeSchema = z.iso.datetime({ offset: true })

export type DeviceEventTime = z.infer<typeof DeviceEventTimeSchema>

export const DeviceEventSchema = z
  .object({
    Type: z
      .intersection(
        DeviceEventTypeSchema,
        z.any().meta({ description: 'The type of device event.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        DeviceEventValueSchema,
        z.any().meta({ description: 'The value of the event.' }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        DeviceEventTimeSchema,
        z.any().meta({ description: 'The time (in epoch) when the event occurred. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The list of device events.' })

export type DeviceEvent = z.infer<typeof DeviceEventSchema>

export const DeviceEventListSchema = z.array(DeviceEventSchema)

export type DeviceEventList = z.infer<typeof DeviceEventListSchema>

export const ListDeviceEventsResponseSchema = z.object({
  DeviceEvents: z
    .intersection(
      DeviceEventListSchema,
      z.any().meta({ description: 'The device events requested for the device ARN.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
})

export type ListDeviceEventsResponse = z.infer<typeof ListDeviceEventsResponseSchema>

export const ListDeviceEventsRequestSchema = z.object({
  DeviceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of a device.' })),
  EventType: z
    .intersection(
      DeviceEventTypeSchema,
      z
        .any()
        .meta({
          description:
            "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults. When the end of results is reached, the response has a value of null.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. The default value is 50. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
})

export type ListDeviceEventsRequest = z.infer<typeof ListDeviceEventsRequestSchema>

export const GatewayGroupSummarySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the gateway group.' }))
      .exactOptional(),
    Name: z
      .intersection(
        GatewayGroupNameSchema,
        z.any().meta({ description: 'The name of the gateway group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        GatewayGroupDescriptionSchema,
        z.any().meta({ description: 'The description of the gateway group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of a gateway group.' })

export type GatewayGroupSummary = z.infer<typeof GatewayGroupSummarySchema>

export const GatewayGroupSummariesSchema = z.array(GatewayGroupSummarySchema)

export type GatewayGroupSummaries = z.infer<typeof GatewayGroupSummariesSchema>

export const ListGatewayGroupsResponseSchema = z.object({
  GatewayGroups: z
    .intersection(
      GatewayGroupSummariesSchema,
      z.any().meta({ description: 'The gateway groups in the list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to paginate though multiple pages of gateway group summaries.',
        }),
    )
    .exactOptional(),
})

export type ListGatewayGroupsResponse = z.infer<typeof ListGatewayGroupsResponseSchema>

export const ListGatewayGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to paginate though multiple pages of gateway group summaries.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of gateway group summaries to return. The default is 50.',
        }),
    )
    .exactOptional(),
})

export type ListGatewayGroupsRequest = z.infer<typeof ListGatewayGroupsRequestSchema>

export const GatewaySummarySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the gateway.' }))
      .exactOptional(),
    Name: z
      .intersection(GatewayNameSchema, z.any().meta({ description: 'The name of the gateway.' }))
      .exactOptional(),
    Description: z
      .intersection(
        GatewayDescriptionSchema,
        z.any().meta({ description: 'The description of the gateway.' }),
      )
      .exactOptional(),
    GatewayGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the gateway group that the gateway is associated to.' }),
      )
      .exactOptional(),
    SoftwareVersion: z
      .intersection(
        GatewayVersionSchema,
        z
          .any()
          .meta({
            description:
              'The software version of the gateway. The gateway automatically updates its software version during normal operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of a gateway.' })

export type GatewaySummary = z.infer<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = z.array(GatewaySummarySchema)

export type GatewaySummaries = z.infer<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = z.object({
  Gateways: z
    .intersection(
      GatewaySummariesSchema,
      z.any().meta({ description: 'The gateways in the list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token used to paginate though multiple pages of gateway summaries.',
        }),
    )
    .exactOptional(),
})

export type ListGatewaysResponse = z.infer<typeof ListGatewaysResponseSchema>

export const ListGatewaysRequestSchema = z.object({
  GatewayGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The gateway group ARN for which to list gateways.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token used to paginate though multiple pages of gateway summaries.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of gateway summaries to return. The default is 50.',
        }),
    )
    .exactOptional(),
})

export type ListGatewaysRequest = z.infer<typeof ListGatewaysRequestSchema>

export const SkillNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type SkillName = z.infer<typeof SkillNameSchema>

export const Boolean2Schema = z.boolean()

export type Boolean2 = z.infer<typeof Boolean2Schema>

export const EnablementTypeSchema = z.enum(['ENABLED', 'PENDING'])

export type EnablementType = z.infer<typeof EnablementTypeSchema>

export const SkillTypeSchema = z.enum(['PUBLIC', 'PRIVATE'])

export type SkillType = z.infer<typeof SkillTypeSchema>

export const SkillSummarySchema = z
  .object({
    SkillId: z
      .intersection(SkillIdSchema, z.any().meta({ description: 'The ARN of the skill summary.' }))
      .exactOptional(),
    SkillName: z
      .intersection(SkillNameSchema, z.any().meta({ description: 'The name of the skill.' }))
      .exactOptional(),
    SupportsLinking: z
      .intersection(Boolean2Schema, z.any().meta({ description: 'Linking support for a skill.' }))
      .exactOptional(),
    EnablementType: z
      .intersection(
        EnablementTypeSchema,
        z
          .any()
          .meta({
            description:
              "Whether the skill is enabled under the user's account, or if it requires linking to be used.",
          }),
      )
      .exactOptional(),
    SkillType: z
      .intersection(
        SkillTypeSchema,
        z
          .any()
          .meta({ description: 'Whether the skill is publicly available or is a private skill.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of skills.' })

export type SkillSummary = z.infer<typeof SkillSummarySchema>

export const SkillSummaryListSchema = z.array(SkillSummarySchema)

export type SkillSummaryList = z.infer<typeof SkillSummaryListSchema>

export const ListSkillsResponseSchema = z.object({
  SkillSummaries: z
    .intersection(
      SkillSummaryListSchema,
      z.any().meta({ description: 'The list of enabled skills requested. Required.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
})

export type ListSkillsResponse = z.infer<typeof ListSkillsResponseSchema>

export const EnablementTypeFilterSchema = z.enum(['ENABLED', 'PENDING'])

export type EnablementTypeFilter = z.infer<typeof EnablementTypeFilterSchema>

export const SkillTypeFilterSchema = z.enum(['PUBLIC', 'PRIVATE', 'ALL'])

export type SkillTypeFilter = z.infer<typeof SkillTypeFilterSchema>

export const SkillListMaxResultsSchema = z.int().min(1).max(10)

export type SkillListMaxResults = z.infer<typeof SkillListMaxResultsSchema>

export const ListSkillsRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the skill group for which to list enabled skills.' }),
    )
    .exactOptional(),
  EnablementType: z
    .intersection(
      EnablementTypeFilterSchema,
      z.any().meta({ description: "Whether the skill is enabled under the user's account." }),
    )
    .exactOptional(),
  SkillType: z
    .intersection(
      SkillTypeFilterSchema,
      z
        .any()
        .meta({ description: 'Whether the skill is publicly available or is a private skill.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SkillListMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
})

export type ListSkillsRequest = z.infer<typeof ListSkillsRequestSchema>

export const CategoryIdSchema = z.int().min(1)

export type CategoryId = z.infer<typeof CategoryIdSchema>

export const CategoryNameSchema = z.string()

export type CategoryName = z.infer<typeof CategoryNameSchema>

export const CategorySchema = z
  .object({
    CategoryId: z
      .intersection(
        CategoryIdSchema,
        z.any().meta({ description: 'The ID of the skill store category.' }),
      )
      .exactOptional(),
    CategoryName: z
      .intersection(
        CategoryNameSchema,
        z.any().meta({ description: 'The name of the skill store category.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The skill store category that is shown. Alexa skills are assigned a specific skill category during creation, such as News, Social, and Sports.',
  })

export type Category = z.infer<typeof CategorySchema>

export const CategoryListSchema = z.array(CategorySchema)

export type CategoryList = z.infer<typeof CategoryListSchema>

export const ListSkillsStoreCategoriesResponseSchema = z.object({
  CategoryList: z
    .intersection(CategoryListSchema, z.any().meta({ description: 'The list of categories.' }))
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
})

export type ListSkillsStoreCategoriesResponse = z.infer<
  typeof ListSkillsStoreCategoriesResponseSchema
>

export const ListSkillsStoreCategoriesRequestSchema = z.object({
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of categories returned, per paginated calls.' }),
    )
    .exactOptional(),
})

export type ListSkillsStoreCategoriesRequest = z.infer<
  typeof ListSkillsStoreCategoriesRequestSchema
>

export const ShortDescriptionSchema = z.string()

export type ShortDescription = z.infer<typeof ShortDescriptionSchema>

export const IconUrlSchema = z.string()

export type IconUrl = z.infer<typeof IconUrlSchema>

export const UtteranceSchema = z.string()

export type Utterance = z.infer<typeof UtteranceSchema>

export const SampleUtterancesSchema = z.array(UtteranceSchema)

export type SampleUtterances = z.infer<typeof SampleUtterancesSchema>

export const ProductDescriptionSchema = z.string()

export type ProductDescription = z.infer<typeof ProductDescriptionSchema>

export const InvocationPhraseSchema = z.string()

export type InvocationPhrase = z.infer<typeof InvocationPhraseSchema>

export const ReleaseDateSchema = z.string()

export type ReleaseDate = z.infer<typeof ReleaseDateSchema>

export const EndUserLicenseAgreementSchema = z.string()

export type EndUserLicenseAgreement = z.infer<typeof EndUserLicenseAgreementSchema>

export const GenericKeywordSchema = z.string()

export type GenericKeyword = z.infer<typeof GenericKeywordSchema>

export const GenericKeywordsSchema = z.array(GenericKeywordSchema)

export type GenericKeywords = z.infer<typeof GenericKeywordsSchema>

export const BulletPointSchema = z.string()

export type BulletPoint = z.infer<typeof BulletPointSchema>

export const BulletPointsSchema = z.array(BulletPointSchema)

export type BulletPoints = z.infer<typeof BulletPointsSchema>

export const NewInThisVersionBulletPointsSchema = z.array(BulletPointSchema)

export type NewInThisVersionBulletPoints = z.infer<typeof NewInThisVersionBulletPointsSchema>

export const SkillStoreTypeSchema = z.string()

export type SkillStoreType = z.infer<typeof SkillStoreTypeSchema>

export const SkillTypesSchema = z.array(SkillStoreTypeSchema)

export type SkillTypes = z.infer<typeof SkillTypesSchema>

export const ReviewValueSchema = z.string()

export type ReviewValue = z.infer<typeof ReviewValueSchema>

export const ReviewsSchema = z.record(z.string(), ReviewValueSchema)

export type Reviews = z.infer<typeof ReviewsSchema>

export const DeveloperNameSchema = z.string()

export type DeveloperName = z.infer<typeof DeveloperNameSchema>

export const PrivacyPolicySchema = z.string()

export type PrivacyPolicy = z.infer<typeof PrivacyPolicySchema>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const DeveloperInfoSchema = z
  .object({
    DeveloperName: z
      .intersection(
        DeveloperNameSchema,
        z.any().meta({ description: 'The name of the developer.' }),
      )
      .exactOptional(),
    PrivacyPolicy: z
      .intersection(
        PrivacyPolicySchema,
        z.any().meta({ description: 'The URL of the privacy policy.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email of the developer.' }))
      .exactOptional(),
    Url: z
      .intersection(UrlSchema, z.any().meta({ description: 'The website of the developer.' }))
      .exactOptional(),
  })
  .meta({ description: 'The details about the developer that published the skill.' })

export type DeveloperInfo = z.infer<typeof DeveloperInfoSchema>

export const SkillDetailsSchema = z
  .object({
    ProductDescription: z
      .intersection(
        ProductDescriptionSchema,
        z.any().meta({ description: 'The description of the product.' }),
      )
      .exactOptional(),
    InvocationPhrase: z
      .intersection(
        InvocationPhraseSchema,
        z.any().meta({ description: 'The phrase used to trigger the skill.' }),
      )
      .exactOptional(),
    ReleaseDate: z
      .intersection(
        ReleaseDateSchema,
        z.any().meta({ description: 'The date when the skill was released.' }),
      )
      .exactOptional(),
    EndUserLicenseAgreement: z
      .intersection(
        EndUserLicenseAgreementSchema,
        z.any().meta({ description: 'The URL of the end user license agreement.' }),
      )
      .exactOptional(),
    GenericKeywords: z
      .intersection(
        GenericKeywordsSchema,
        z
          .any()
          .meta({
            description:
              'The generic keywords associated with the skill that can be used to find a skill.',
          }),
      )
      .exactOptional(),
    BulletPoints: z
      .intersection(
        BulletPointsSchema,
        z
          .any()
          .meta({
            description: 'The details about what the skill supports organized as bullet points.',
          }),
      )
      .exactOptional(),
    NewInThisVersionBulletPoints: z
      .intersection(
        NewInThisVersionBulletPointsSchema,
        z.any().meta({ description: 'The updates added in bullet points.' }),
      )
      .exactOptional(),
    SkillTypes: z
      .intersection(SkillTypesSchema, z.any().meta({ description: 'The types of skills.' }))
      .exactOptional(),
    Reviews: z
      .intersection(
        ReviewsSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>This member has been deprecated.</i> </p> <p>The list of reviews for the skill, including Key and Value pair.</p>',
          }),
      )
      .exactOptional(),
    DeveloperInfo: z
      .intersection(
        DeveloperInfoSchema,
        z.any().meta({ description: 'The details about the developer that published the skill.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Granular information about the skill.' })

export type SkillDetails = z.infer<typeof SkillDetailsSchema>

export const SkillsStoreSkillSchema = z
  .object({
    SkillId: z
      .intersection(SkillIdSchema, z.any().meta({ description: 'The ARN of the skill.' }))
      .exactOptional(),
    SkillName: z
      .intersection(SkillNameSchema, z.any().meta({ description: 'The name of the skill.' }))
      .exactOptional(),
    ShortDescription: z
      .intersection(
        ShortDescriptionSchema,
        z.any().meta({ description: 'Short description about the skill.' }),
      )
      .exactOptional(),
    IconUrl: z
      .intersection(
        IconUrlSchema,
        z.any().meta({ description: 'The URL where the skill icon resides.' }),
      )
      .exactOptional(),
    SampleUtterances: z
      .intersection(
        SampleUtterancesSchema,
        z.any().meta({ description: 'Sample utterances that interact with the skill.' }),
      )
      .exactOptional(),
    SkillDetails: z
      .intersection(
        SkillDetailsSchema,
        z.any().meta({ description: 'Information about the skill.' }),
      )
      .exactOptional(),
    SupportsLinking: z
      .intersection(Boolean2Schema, z.any().meta({ description: 'Linking support for a skill.' }))
      .exactOptional(),
  })
  .meta({ description: 'The detailed information about an Alexa skill.' })

export type SkillsStoreSkill = z.infer<typeof SkillsStoreSkillSchema>

export const SkillsStoreSkillListSchema = z.array(SkillsStoreSkillSchema)

export type SkillsStoreSkillList = z.infer<typeof SkillsStoreSkillListSchema>

export const ListSkillsStoreSkillsByCategoryResponseSchema = z.object({
  SkillsStoreSkills: z
    .intersection(
      SkillsStoreSkillListSchema,
      z.any().meta({ description: 'The skill store skills.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
})

export type ListSkillsStoreSkillsByCategoryResponse = z.infer<
  typeof ListSkillsStoreSkillsByCategoryResponseSchema
>

export const ListSkillsStoreSkillsByCategoryRequestSchema = z.object({
  CategoryId: z.intersection(
    CategoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The category ID for which the skills are being retrieved from the skill store.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      SkillListMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of skills returned per paginated calls.' }),
    )
    .exactOptional(),
})

export type ListSkillsStoreSkillsByCategoryRequest = z.infer<
  typeof ListSkillsStoreSkillsByCategoryRequestSchema
>

export const ApplianceFriendlyNameSchema = z.string()

export type ApplianceFriendlyName = z.infer<typeof ApplianceFriendlyNameSchema>

export const ApplianceDescriptionSchema = z.string()

export type ApplianceDescription = z.infer<typeof ApplianceDescriptionSchema>

export const ApplianceManufacturerNameSchema = z.string()

export type ApplianceManufacturerName = z.infer<typeof ApplianceManufacturerNameSchema>

export const SmartHomeApplianceSchema = z
  .object({
    FriendlyName: z
      .intersection(
        ApplianceFriendlyNameSchema,
        z.any().meta({ description: 'The friendly name of the smart home appliance.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ApplianceDescriptionSchema,
        z.any().meta({ description: 'The description of the smart home appliance.' }),
      )
      .exactOptional(),
    ManufacturerName: z
      .intersection(
        ApplianceManufacturerNameSchema,
        z.any().meta({ description: 'The name of the manufacturer of the smart home appliance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A smart home appliance that can connect to a central system. Any domestic device can be a smart appliance. ',
  })

export type SmartHomeAppliance = z.infer<typeof SmartHomeApplianceSchema>

export const SmartHomeApplianceListSchema = z.array(SmartHomeApplianceSchema)

export type SmartHomeApplianceList = z.infer<typeof SmartHomeApplianceListSchema>

export const ListSmartHomeAppliancesResponseSchema = z.object({
  SmartHomeAppliances: z
    .intersection(
      SmartHomeApplianceListSchema,
      z.any().meta({ description: 'The smart home appliances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
})

export type ListSmartHomeAppliancesResponse = z.infer<typeof ListSmartHomeAppliancesResponseSchema>

export const ListSmartHomeAppliancesRequestSchema = z.object({
  RoomArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The room that the appliances are associated with.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of appliances to be returned, per paginated calls.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'The tokens used for pagination.' }))
    .exactOptional(),
})

export type ListSmartHomeAppliancesRequest = z.infer<typeof ListSmartHomeAppliancesRequestSchema>

export const ListTagsResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags requested for the specified resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
})

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the specified resource for which to list tags.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
})

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const PutConferencePreferenceResponseSchema = z.object({})

export type PutConferencePreferenceResponse = z.infer<typeof PutConferencePreferenceResponseSchema>

export const PutConferencePreferenceRequestSchema = z.object({
  ConferencePreference: z.intersection(
    ConferencePreferenceSchema,
    z.any().meta({ description: 'The conference preference of a specific conference provider.' }),
  ),
})

export type PutConferencePreferenceRequest = z.infer<typeof PutConferencePreferenceRequestSchema>

export const PutInvitationConfigurationResponseSchema = z.object({})

export type PutInvitationConfigurationResponse = z.infer<
  typeof PutInvitationConfigurationResponseSchema
>

export const PutInvitationConfigurationRequestSchema = z.object({
  OrganizationName: z.intersection(
    OrganizationNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the organization sending the enrollment invite to a user.',
      }),
  ),
  ContactEmail: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            'The email ID of the organization or individual contact that the enrolled user can use. ',
        }),
    )
    .exactOptional(),
  PrivateSkillIds: z
    .intersection(
      ShortSkillIdListSchema,
      z
        .any()
        .meta({
          description:
            'The list of private skill IDs that you want to recommend to the user to enable in the invitation.',
        }),
    )
    .exactOptional(),
})

export type PutInvitationConfigurationRequest = z.infer<
  typeof PutInvitationConfigurationRequestSchema
>

export const PutRoomSkillParameterResponseSchema = z.object({})

export type PutRoomSkillParameterResponse = z.infer<typeof PutRoomSkillParameterResponseSchema>

export const PutRoomSkillParameterRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room associated with the room skill parameter. Required.',
        }),
    )
    .exactOptional(),
  SkillId: z.intersection(
    SkillIdSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the skill associated with the room skill parameter. Required.',
      }),
  ),
  RoomSkillParameter: z.intersection(
    RoomSkillParameterSchema,
    z.any().meta({ description: 'The updated room skill parameter. Required.' }),
  ),
})

export type PutRoomSkillParameterRequest = z.infer<typeof PutRoomSkillParameterRequestSchema>

export const PutSkillAuthorizationResponseSchema = z.object({})

export type PutSkillAuthorizationResponse = z.infer<typeof PutSkillAuthorizationResponseSchema>

export const ValueSchema = z.string().min(1)

export type Value = z.infer<typeof ValueSchema>

export const AuthorizationResultSchema = z.record(z.string(), ValueSchema)

export type AuthorizationResult = z.infer<typeof AuthorizationResultSchema>

export const PutSkillAuthorizationRequestSchema = z.object({
  AuthorizationResult: z.intersection(
    AuthorizationResultSchema,
    z
      .any()
      .meta({
        description:
          'The authorization result specific to OAUTH code grant output. "Code” must be populated in the AuthorizationResult map to establish the authorization.',
      }),
  ),
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The unique identifier of a skill.' }),
  ),
  RoomArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The room that the skill is authorized for.' }),
    )
    .exactOptional(),
})

export type PutSkillAuthorizationRequest = z.infer<typeof PutSkillAuthorizationRequestSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const RegisterAVSDeviceResponseSchema = z.object({
  DeviceArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the device.' }))
    .exactOptional(),
})

export type RegisterAVSDeviceResponse = z.infer<typeof RegisterAVSDeviceResponseSchema>

export const ClientIdSchema = z.string().regex(/^\S\+\{1,256\}$/)

export type ClientId = z.infer<typeof ClientIdSchema>

export const UserCodeSchema = z.string().min(1).max(128)

export type UserCode = z.infer<typeof UserCodeSchema>

export const ProductIdSchema = z.string().regex(/^[a-zA-Z0-9_]{1,256}$/)

export type ProductId = z.infer<typeof ProductIdSchema>

export const DeviceSerialNumberForAVSSchema = z.string().regex(/^[a-zA-Z0-9]{1,50}$/)

export type DeviceSerialNumberForAVS = z.infer<typeof DeviceSerialNumberForAVSSchema>

export const AmazonIdSchema = z.string().regex(/[a-zA-Z0-9]{1,18}/)

export type AmazonId = z.infer<typeof AmazonIdSchema>

export const RegisterAVSDeviceRequestSchema = z.object({
  ClientId: z.intersection(
    ClientIdSchema,
    z
      .any()
      .meta({
        description:
          'The client ID of the OEM used for code-based linking authorization on an AVS device.',
      }),
  ),
  UserCode: z.intersection(
    UserCodeSchema,
    z
      .any()
      .meta({
        description:
          'The code that is obtained after your AVS device has made a POST request to LWA as a part of the Device Authorization Request component of the OAuth code-based linking specification.',
      }),
  ),
  ProductId: z.intersection(
    ProductIdSchema,
    z
      .any()
      .meta({
        description: 'The product ID used to identify your AVS device during authorization.',
      }),
  ),
  DeviceSerialNumber: z
    .intersection(
      DeviceSerialNumberForAVSSchema,
      z
        .any()
        .meta({
          description:
            'The key generated by the OEM that uniquely identifies a specified instance of your AVS device.',
        }),
    )
    .exactOptional(),
  AmazonId: z.intersection(
    AmazonIdSchema,
    z
      .any()
      .meta({
        description:
          "The device type ID for your AVS device generated by Amazon when the OEM creates a new product on Amazon's Developer Console.",
      }),
  ),
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the room with which to associate your AVS device.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to be added to the specified resource. Do not provide system tags.',
        }),
    )
    .exactOptional(),
})

export type RegisterAVSDeviceRequest = z.infer<typeof RegisterAVSDeviceRequestSchema>

export const InvalidDeviceExceptionSchema = z.any()

export type InvalidDeviceException = z.infer<typeof InvalidDeviceExceptionSchema>

export const RejectSkillResponseSchema = z.object({})

export type RejectSkillResponse = z.infer<typeof RejectSkillResponseSchema>

export const RejectSkillRequestSchema = z.object({
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The unique identifier of the skill.' }),
  ),
})

export type RejectSkillRequest = z.infer<typeof RejectSkillRequestSchema>

export const RoomSkillParametersSchema = z.array(RoomSkillParameterSchema)

export type RoomSkillParameters = z.infer<typeof RoomSkillParametersSchema>

export const ResolveRoomResponseSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the room from which the skill request was invoked.' }),
    )
    .exactOptional(),
  RoomName: z
    .intersection(
      RoomNameSchema,
      z
        .any()
        .meta({ description: 'The name of the room from which the skill request was invoked.' }),
    )
    .exactOptional(),
  RoomSkillParameters: z
    .intersection(
      RoomSkillParametersSchema,
      z.any().meta({ description: 'Response to get the room profile request. Required.' }),
    )
    .exactOptional(),
})

export type ResolveRoomResponse = z.infer<typeof ResolveRoomResponseSchema>

export const UserIdSchema = z.string().regex(/amzn1\.[A-Za-z0-9+-\/=.]{1,300}/)

export type UserId = z.infer<typeof UserIdSchema>

export const ResolveRoomRequestSchema = z.object({
  UserId: z.intersection(
    UserIdSchema,
    z.any().meta({ description: 'The ARN of the user. Required.' }),
  ),
  SkillId: z.intersection(
    SkillIdSchema,
    z.any().meta({ description: 'The ARN of the skill that was requested. Required.' }),
  ),
})

export type ResolveRoomRequest = z.infer<typeof ResolveRoomRequestSchema>

export const RevokeInvitationResponseSchema = z.object({})

export type RevokeInvitationResponse = z.infer<typeof RevokeInvitationResponseSchema>

export const RevokeInvitationRequestSchema = z.object({
  UserArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the user for whom to revoke an enrollment invitation. Required.',
        }),
    )
    .exactOptional(),
  EnrollmentId: z
    .intersection(
      EnrollmentIdSchema,
      z.any().meta({ description: 'The ARN of the enrollment invitation to revoke. Required.' }),
    )
    .exactOptional(),
})

export type RevokeInvitationRequest = z.infer<typeof RevokeInvitationRequestSchema>

export const AddressBookDataSchema = z
  .object({
    AddressBookArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the address book.' }))
      .exactOptional(),
    Name: z
      .intersection(
        AddressBookNameSchema,
        z.any().meta({ description: 'The name of the address book.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AddressBookDescriptionSchema,
        z.any().meta({ description: 'The description of the address book.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information related to an address book.' })

export type AddressBookData = z.infer<typeof AddressBookDataSchema>

export const AddressBookDataListSchema = z.array(AddressBookDataSchema)

export type AddressBookDataList = z.infer<typeof AddressBookDataListSchema>

export const TotalCountSchema = z.int()

export type TotalCount = z.infer<typeof TotalCountSchema>

export const SearchAddressBooksResponseSchema = z.object({
  AddressBooks: z
    .intersection(
      AddressBookDataListSchema,
      z
        .any()
        .meta({
          description:
            'The address books that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of address books returned.' }),
    )
    .exactOptional(),
})

export type SearchAddressBooksResponse = z.infer<typeof SearchAddressBooksResponseSchema>

export const FilterKeySchema = z.string().min(1).max(500)

export type FilterKey = z.infer<typeof FilterKeySchema>

export const FilterValueSchema = z.string().min(1).max(500)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValueListSchema = z.array(FilterValueSchema).max(50)

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Key: z.intersection(FilterKeySchema, z.any().meta({ description: 'The key of a filter.' })),
    Values: z.intersection(
      FilterValueListSchema,
      z.any().meta({ description: 'The values of a filter.' }),
    ),
  })
  .meta({
    description:
      'A filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema).max(25)

export type FilterList = z.infer<typeof FilterListSchema>

export const SortKeySchema = z.string().min(1).max(500)

export type SortKey = z.infer<typeof SortKeySchema>

export const SortValueSchema = z.enum(['ASC', 'DESC'])

export type SortValue = z.infer<typeof SortValueSchema>

export const SortSchema = z
  .object({
    Key: z.intersection(
      SortKeySchema,
      z.any().meta({ description: 'The sort key of a sort object.' }),
    ),
    Value: z.intersection(
      SortValueSchema,
      z.any().meta({ description: 'The sort value of a sort object.' }),
    ),
  })
  .meta({ description: 'An object representing a sort criteria. ' })

export type Sort = z.infer<typeof SortSchema>

export const SortListSchema = z.array(SortSchema).max(25)

export type SortList = z.infer<typeof SortListSchema>

export const SearchAddressBooksRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
})

export type SearchAddressBooksRequest = z.infer<typeof SearchAddressBooksRequestSchema>

export const ContactDataSchema = z
  .object({
    ContactArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the contact.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        ContactNameSchema,
        z.any().meta({ description: 'The name of the contact to display on the console.' }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(
        ContactNameSchema,
        z
          .any()
          .meta({
            description: 'The first name of the contact, used to call the contact on the device.',
          }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        ContactNameSchema,
        z
          .any()
          .meta({
            description: 'The last name of the contact, used to call the contact on the device.',
          }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        RawPhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of the contact. The phone number type defaults to WORK. You can specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
          }),
      )
      .exactOptional(),
    PhoneNumbers: z
      .intersection(
        PhoneNumberListSchema,
        z.any().meta({ description: 'The list of phone numbers for the contact.' }),
      )
      .exactOptional(),
    SipAddresses: z
      .intersection(
        SipAddressListSchema,
        z.any().meta({ description: 'The list of SIP addresses for the contact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information related to a contact.' })

export type ContactData = z.infer<typeof ContactDataSchema>

export const ContactDataListSchema = z.array(ContactDataSchema)

export type ContactDataList = z.infer<typeof ContactDataListSchema>

export const SearchContactsResponseSchema = z.object({
  Contacts: z
    .intersection(
      ContactDataListSchema,
      z
        .any()
        .meta({
          description:
            'The contacts that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of contacts returned.' }),
    )
    .exactOptional(),
})

export type SearchContactsResponse = z.infer<typeof SearchContactsResponseSchema>

export const SearchContactsRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response only includes results beyond the token, up to the value specified by MaxResults.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
})

export type SearchContactsRequest = z.infer<typeof SearchContactsRequestSchema>

export const DeviceRoomNameSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(1)
  .max(100)

export type DeviceRoomName = z.infer<typeof DeviceRoomNameSchema>

export const DeviceDataCreatedTimeSchema = z.iso.datetime({ offset: true })

export type DeviceDataCreatedTime = z.infer<typeof DeviceDataCreatedTimeSchema>

export const DeviceDataSchema = z
  .object({
    DeviceArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a device.' }))
      .exactOptional(),
    DeviceSerialNumber: z
      .intersection(
        DeviceSerialNumberSchema,
        z.any().meta({ description: 'The serial number of a device.' }),
      )
      .exactOptional(),
    DeviceType: z
      .intersection(DeviceTypeSchema, z.any().meta({ description: 'The type of a device.' }))
      .exactOptional(),
    DeviceName: z
      .intersection(DeviceNameSchema, z.any().meta({ description: 'The name of a device.' }))
      .exactOptional(),
    SoftwareVersion: z
      .intersection(
        SoftwareVersionSchema,
        z.any().meta({ description: 'The software version of a device.' }),
      )
      .exactOptional(),
    MacAddress: z
      .intersection(MacAddressSchema, z.any().meta({ description: 'The MAC address of a device.' }))
      .exactOptional(),
    DeviceStatus: z
      .intersection(DeviceStatusSchema, z.any().meta({ description: 'The status of a device.' }))
      .exactOptional(),
    NetworkProfileArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
      )
      .exactOptional(),
    NetworkProfileName: z
      .intersection(
        NetworkProfileNameSchema,
        z.any().meta({ description: 'The name of the network profile associated with a device.' }),
      )
      .exactOptional(),
    RoomArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The room ARN associated with a device.' }),
      )
      .exactOptional(),
    RoomName: z
      .intersection(
        DeviceRoomNameSchema,
        z.any().meta({ description: 'The name of the room associated with a device.' }),
      )
      .exactOptional(),
    DeviceStatusInfo: z
      .intersection(
        DeviceStatusInfoSchema,
        z.any().meta({ description: "Detailed information about a device's status." }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DeviceDataCreatedTimeSchema,
        z.any().meta({ description: 'The time (in epoch) when the device data was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Device attributes.' })

export type DeviceData = z.infer<typeof DeviceDataSchema>

export const DeviceDataListSchema = z.array(DeviceDataSchema)

export type DeviceDataList = z.infer<typeof DeviceDataListSchema>

export const SearchDevicesResponseSchema = z.object({
  Devices: z
    .intersection(
      DeviceDataListSchema,
      z
        .any()
        .meta({
          description: 'The devices that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of devices returned.' }),
    )
    .exactOptional(),
})

export type SearchDevicesResponse = z.infer<typeof SearchDevicesResponseSchema>

export const SearchDevicesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        }),
    )
    .exactOptional(),
})

export type SearchDevicesRequest = z.infer<typeof SearchDevicesRequestSchema>

export const NetworkProfileDataSchema = z
  .object({
    NetworkProfileArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
      )
      .exactOptional(),
    NetworkProfileName: z
      .intersection(
        NetworkProfileNameSchema,
        z.any().meta({ description: 'The name of the network profile associated with a device.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NetworkProfileDescriptionSchema,
        z.any().meta({ description: "Detailed information about a device's network profile." }),
      )
      .exactOptional(),
    Ssid: z
      .intersection(
        NetworkSsidSchema,
        z.any().meta({ description: 'The SSID of the Wi-Fi network.' }),
      )
      .exactOptional(),
    SecurityType: z
      .intersection(
        NetworkSecurityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The security type of the Wi-Fi network. This can be WPA2_ENTERPRISE, WPA2_PSK, WPA_PSK, WEP, or OPEN.',
          }),
      )
      .exactOptional(),
    EapMethod: z
      .intersection(
        NetworkEapMethodSchema,
        z
          .any()
          .meta({
            description:
              'The authentication standard that is used in the EAP framework. Currently, EAP_TLS is supported.',
          }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data associated with a network profile.' })

export type NetworkProfileData = z.infer<typeof NetworkProfileDataSchema>

export const NetworkProfileDataListSchema = z.array(NetworkProfileDataSchema)

export type NetworkProfileDataList = z.infer<typeof NetworkProfileDataListSchema>

export const SearchNetworkProfilesResponseSchema = z.object({
  NetworkProfiles: z
    .intersection(
      NetworkProfileDataListSchema,
      z
        .any()
        .meta({
          description:
            'The network profiles that meet the specified set of filter criteria, in sort order. It is a list of NetworkProfileData objects. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults.',
        }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of network profiles returned.' }),
    )
    .exactOptional(),
})

export type SearchNetworkProfilesResponse = z.infer<typeof SearchNetworkProfilesResponseSchema>

export const SearchNetworkProfilesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by MaxResults. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified MaxResults value, a token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
        }),
    )
    .exactOptional(),
})

export type SearchNetworkProfilesRequest = z.infer<typeof SearchNetworkProfilesRequestSchema>

export const ProfileDataSchema = z
  .object({
    ProfileArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a room profile.' }))
      .exactOptional(),
    ProfileName: z
      .intersection(ProfileNameSchema, z.any().meta({ description: 'The name of a room profile.' }))
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Retrieves if the profile data is default or not.' }),
      )
      .exactOptional(),
    Address: z
      .intersection(AddressSchema, z.any().meta({ description: 'The address of a room profile.' }))
      .exactOptional(),
    Timezone: z
      .intersection(
        TimezoneSchema,
        z.any().meta({ description: 'The time zone of a room profile.' }),
      )
      .exactOptional(),
    DistanceUnit: z
      .intersection(
        DistanceUnitSchema,
        z.any().meta({ description: 'The distance unit of a room profile.' }),
      )
      .exactOptional(),
    TemperatureUnit: z
      .intersection(
        TemperatureUnitSchema,
        z.any().meta({ description: 'The temperature unit of a room profile.' }),
      )
      .exactOptional(),
    WakeWord: z
      .intersection(
        WakeWordSchema,
        z.any().meta({ description: 'The wake word of a room profile.' }),
      )
      .exactOptional(),
    Locale: z
      .intersection(
        DeviceLocaleSchema,
        z
          .any()
          .meta({
            description:
              'The locale of a room profile. (This is currently available only to a limited preview audience.)',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data of a room profile.' })

export type ProfileData = z.infer<typeof ProfileDataSchema>

export const ProfileDataListSchema = z.array(ProfileDataSchema)

export type ProfileDataList = z.infer<typeof ProfileDataListSchema>

export const SearchProfilesResponseSchema = z.object({
  Profiles: z
    .intersection(
      ProfileDataListSchema,
      z
        .any()
        .meta({
          description:
            'The profiles that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of room profiles returned.' }),
    )
    .exactOptional(),
})

export type SearchProfilesResponse = z.infer<typeof SearchProfilesResponseSchema>

export const SearchProfilesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
        }),
    )
    .exactOptional(),
})

export type SearchProfilesRequest = z.infer<typeof SearchProfilesRequestSchema>

export const RoomDataSchema = z
  .object({
    RoomArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a room.' }))
      .exactOptional(),
    RoomName: z
      .intersection(RoomNameSchema, z.any().meta({ description: 'The name of a room.' }))
      .exactOptional(),
    Description: z
      .intersection(
        RoomDescriptionSchema,
        z.any().meta({ description: 'The description of a room.' }),
      )
      .exactOptional(),
    ProviderCalendarId: z
      .intersection(
        ProviderCalendarIdSchema,
        z.any().meta({ description: 'The provider calendar ARN of a room.' }),
      )
      .exactOptional(),
    ProfileArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The profile ARN of a room.' }))
      .exactOptional(),
    ProfileName: z
      .intersection(ProfileNameSchema, z.any().meta({ description: 'The profile name of a room.' }))
      .exactOptional(),
  })
  .meta({ description: 'The data of a room.' })

export type RoomData = z.infer<typeof RoomDataSchema>

export const RoomDataListSchema = z.array(RoomDataSchema)

export type RoomDataList = z.infer<typeof RoomDataListSchema>

export const SearchRoomsResponseSchema = z.object({
  Rooms: z
    .intersection(
      RoomDataListSchema,
      z
        .any()
        .meta({
          description: 'The rooms that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of rooms returned.' }),
    )
    .exactOptional(),
})

export type SearchRoomsResponse = z.infer<typeof SearchRoomsResponseSchema>

export const SearchRoomsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
        }),
    )
    .exactOptional(),
})

export type SearchRoomsRequest = z.infer<typeof SearchRoomsRequestSchema>

export const SkillGroupDataSchema = z
  .object({
    SkillGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The skill group ARN of a skill group.' }),
      )
      .exactOptional(),
    SkillGroupName: z
      .intersection(
        SkillGroupNameSchema,
        z.any().meta({ description: 'The skill group name of a skill group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SkillGroupDescriptionSchema,
        z.any().meta({ description: 'The description of a skill group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The attributes of a skill group.' })

export type SkillGroupData = z.infer<typeof SkillGroupDataSchema>

export const SkillGroupDataListSchema = z.array(SkillGroupDataSchema)

export type SkillGroupDataList = z.infer<typeof SkillGroupDataListSchema>

export const SearchSkillGroupsResponseSchema = z.object({
  SkillGroups: z
    .intersection(
      SkillGroupDataListSchema,
      z
        .any()
        .meta({ description: 'The skill groups that meet the filter criteria, in sort order.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of skill groups returned.' }),
    )
    .exactOptional(),
})

export type SearchSkillGroupsResponse = z.infer<typeof SearchSkillGroupsResponseSchema>

export const SearchSkillGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. ',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
        }),
    )
    .exactOptional(),
})

export type SearchSkillGroupsRequest = z.infer<typeof SearchSkillGroupsRequestSchema>

export const EnrollmentStatusSchema = z.enum([
  'INITIALIZED',
  'PENDING',
  'REGISTERED',
  'DISASSOCIATING',
  'DEREGISTERING',
])

export type EnrollmentStatus = z.infer<typeof EnrollmentStatusSchema>

export const UserDataSchema = z
  .object({
    UserArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of a user.' }))
      .exactOptional(),
    FirstName: z
      .intersection(UserFirstNameSchema, z.any().meta({ description: 'The first name of a user.' }))
      .exactOptional(),
    LastName: z
      .intersection(UserLastNameSchema, z.any().meta({ description: 'The last name of a user.' }))
      .exactOptional(),
    Email: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email of a user.' }))
      .exactOptional(),
    EnrollmentStatus: z
      .intersection(
        EnrollmentStatusSchema,
        z.any().meta({ description: 'The enrollment status of a user.' }),
      )
      .exactOptional(),
    EnrollmentId: z
      .intersection(
        EnrollmentIdSchema,
        z.any().meta({ description: 'The enrollment ARN of a user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information related to a user.' })

export type UserData = z.infer<typeof UserDataSchema>

export const UserDataListSchema = z.array(UserDataSchema)

export type UserDataList = z.infer<typeof UserDataListSchema>

export const SearchUsersResponseSchema = z.object({
  Users: z
    .intersection(
      UserDataListSchema,
      z
        .any()
        .meta({
          description: 'The users that meet the specified set of filter criteria, in sort order.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token returned to indicate that there is more data available.' }),
    )
    .exactOptional(),
  TotalCount: z
    .intersection(
      TotalCountSchema,
      z.any().meta({ description: 'The total number of users returned.' }),
    )
    .exactOptional(),
})

export type SearchUsersResponse = z.infer<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>. Required.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved. Required.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        }),
    )
    .exactOptional(),
  SortCriteria: z
    .intersection(
      SortListSchema,
      z
        .any()
        .meta({
          description:
            'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        }),
    )
    .exactOptional(),
})

export type SearchUsersRequest = z.infer<typeof SearchUsersRequestSchema>

export const SendAnnouncementResponseSchema = z.object({
  AnnouncementArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The identifier of the announcement.' }))
    .exactOptional(),
})

export type SendAnnouncementResponse = z.infer<typeof SendAnnouncementResponseSchema>

export const LocaleSchema = z.literal('en-US')

export type Locale = z.infer<typeof LocaleSchema>

export const TextValueSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(4096)

export type TextValue = z.infer<typeof TextValueSchema>

export const TextSchema = z
  .object({
    Locale: z.intersection(
      LocaleSchema,
      z
        .any()
        .meta({ description: 'The locale of the text message. Currently, en-US is supported.' }),
    ),
    Value: z.intersection(
      TextValueSchema,
      z.any().meta({ description: 'The value of the text message.' }),
    ),
  })
  .meta({ description: 'The text message.' })

export type Text = z.infer<typeof TextSchema>

export const TextListSchema = z.array(TextSchema).max(1)

export type TextList = z.infer<typeof TextListSchema>

export const SsmlValueSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/)
  .min(0)
  .max(4096)

export type SsmlValue = z.infer<typeof SsmlValueSchema>

export const SsmlSchema = z
  .object({
    Locale: z.intersection(
      LocaleSchema,
      z
        .any()
        .meta({ description: 'The locale of the SSML message. Currently, en-US is supported.' }),
    ),
    Value: z.intersection(
      SsmlValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the SSML message in the correct SSML format. The audio tag is not supported.',
        }),
    ),
  })
  .meta({
    description:
      'The SSML message. For more information, see <a href="https://developer.amazon.com/docs/custom-skills/speech-synthesis-markup-language-ssml-reference.html">SSML Reference</a>.',
  })

export type Ssml = z.infer<typeof SsmlSchema>

export const SsmlListSchema = z.array(SsmlSchema).max(1)

export type SsmlList = z.infer<typeof SsmlListSchema>

export const AudioLocationSchema = z
  .string()
  .regex(
    /https:\/\/([A-Za-z0-9_.-]+)?(s3-[A-Za-z0-9-]+|s3\.([A-Za-z0-9-])+|s3|s3.dualstack\.([A-Za-z0-9-])+)+.amazonaws.com\/.*/,
  )
  .min(0)
  .max(1200)

export type AudioLocation = z.infer<typeof AudioLocationSchema>

export const AudioSchema = z
  .object({
    Locale: z.intersection(
      LocaleSchema,
      z
        .any()
        .meta({ description: 'The locale of the audio message. Currently, en-US is supported.' }),
    ),
    Location: z.intersection(
      AudioLocationSchema,
      z
        .any()
        .meta({
          description:
            'The location of the audio file. Currently, S3 URLs are supported. Only S3 locations comprised of safe characters are valid. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html#Safe%20Characters">Safe Characters</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>The audio message. There is a 1 MB limit on the audio file input and the only supported format is MP3. To convert your MP3 audio files to an Alexa-friendly, </p> <p>required codec version (MPEG version 2) and bit rate (48 kbps), you might use converter software. One option for this is a command-line tool, FFmpeg. For more information, see <a href="https://www.ffmpeg.org/">FFmpeg</a>. The following command converts the provided &lt;input-file&gt; to an MP3 file that is played in the announcement:</p> <p> <code>ffmpeg -i &lt;input-file&gt; -ac 2 -codec:a libmp3lame -b:a 48k -ar 16000 &lt;output-file.mp3&gt;</code> </p>',
  })

export type Audio = z.infer<typeof AudioSchema>

export const AudioListSchema = z.array(AudioSchema).max(1)

export type AudioList = z.infer<typeof AudioListSchema>

export const ContentSchema = z
  .object({
    TextList: z
      .intersection(TextListSchema, z.any().meta({ description: 'The list of text messages.' }))
      .exactOptional(),
    SsmlList: z
      .intersection(SsmlListSchema, z.any().meta({ description: 'The list of SSML messages.' }))
      .exactOptional(),
    AudioList: z
      .intersection(AudioListSchema, z.any().meta({ description: 'The list of audio messages.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The content definition. This can contain only one text, SSML, or audio list object.',
  })

export type Content = z.infer<typeof ContentSchema>

export const TimeToLiveInSecondsSchema = z.int().min(1).max(3600)

export type TimeToLiveInSeconds = z.infer<typeof TimeToLiveInSecondsSchema>

export const SendAnnouncementRequestSchema = z.object({
  RoomFilters: z.intersection(
    FilterListSchema,
    z
      .any()
      .meta({
        description:
          'The filters to use to send an announcement to a specified list of rooms. The supported filter keys are RoomName, ProfileName, RoomArn, and ProfileArn. To send to all rooms, specify an empty RoomFilters list.',
      }),
  ),
  Content: z.intersection(
    ContentSchema,
    z
      .any()
      .meta({
        description:
          'The announcement content. This can contain only one of the three possible announcement types (text, SSML or audio).',
      }),
  ),
  TimeToLiveInSeconds: z
    .intersection(
      TimeToLiveInSecondsSchema,
      z
        .any()
        .meta({
          description:
            "The time to live for an announcement. Default is 300. If delivery doesn't occur within this time, the announcement is not delivered.",
        }),
    )
    .exactOptional(),
  ClientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'The unique, user-specified identifier for the request that ensures idempotency.',
      }),
  ),
})

export type SendAnnouncementRequest = z.infer<typeof SendAnnouncementRequestSchema>

export const SendInvitationResponseSchema = z.object({})

export type SendInvitationResponse = z.infer<typeof SendInvitationResponseSchema>

export const SendInvitationRequestSchema = z.object({
  UserArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the user to whom to send an invitation. Required.' }),
    )
    .exactOptional(),
})

export type SendInvitationRequest = z.infer<typeof SendInvitationRequestSchema>

export const InvalidUserStatusExceptionSchema = z.any()

export type InvalidUserStatusException = z.infer<typeof InvalidUserStatusExceptionSchema>

export const StartDeviceSyncResponseSchema = z.object({})

export type StartDeviceSyncResponse = z.infer<typeof StartDeviceSyncResponseSchema>

export const FeaturesSchema = z.array(FeatureSchema)

export type Features = z.infer<typeof FeaturesSchema>

export const StartDeviceSyncRequestSchema = z.object({
  RoomArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the room with which the device to sync is associated. Required.',
        }),
    )
    .exactOptional(),
  DeviceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the device to sync. Required.' }),
    )
    .exactOptional(),
  Features: z.intersection(
    FeaturesSchema,
    z.any().meta({ description: 'Request structure to start the device sync. Required.' }),
  ),
})

export type StartDeviceSyncRequest = z.infer<typeof StartDeviceSyncRequestSchema>

export const StartSmartHomeApplianceDiscoveryResponseSchema = z.object({})

export type StartSmartHomeApplianceDiscoveryResponse = z.infer<
  typeof StartSmartHomeApplianceDiscoveryResponseSchema
>

export const StartSmartHomeApplianceDiscoveryRequestSchema = z.object({
  RoomArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The room where smart home appliance discovery was initiated.' }),
  ),
})

export type StartSmartHomeApplianceDiscoveryRequest = z.infer<
  typeof StartSmartHomeApplianceDiscoveryRequestSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the resource to which to add metadata tags. Required. ' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'The tags to be added to the specified resource. Do not provide system tags. Required. ',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the resource from which to remove metadata tags. Required. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'The tags to be removed from the specified resource. Do not provide system tags. Required. ',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAddressBookResponseSchema = z.object({})

export type UpdateAddressBookResponse = z.infer<typeof UpdateAddressBookResponseSchema>

export const UpdateAddressBookRequestSchema = z.object({
  AddressBookArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the room to update.' }),
  ),
  Name: z
    .intersection(
      AddressBookNameSchema,
      z.any().meta({ description: 'The updated name of the room.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      AddressBookDescriptionSchema,
      z.any().meta({ description: 'The updated description of the room.' }),
    )
    .exactOptional(),
})

export type UpdateAddressBookRequest = z.infer<typeof UpdateAddressBookRequestSchema>

export const NameInUseExceptionSchema = z.any()

export type NameInUseException = z.infer<typeof NameInUseExceptionSchema>

export const UpdateBusinessReportScheduleResponseSchema = z.object({})

export type UpdateBusinessReportScheduleResponse = z.infer<
  typeof UpdateBusinessReportScheduleResponseSchema
>

export const UpdateBusinessReportScheduleRequestSchema = z.object({
  ScheduleArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the business report schedule.' }),
  ),
  S3BucketName: z
    .intersection(
      CustomerS3BucketNameSchema,
      z.any().meta({ description: 'The S3 location of the output reports.' }),
    )
    .exactOptional(),
  S3KeyPrefix: z
    .intersection(
      S3KeyPrefixSchema,
      z.any().meta({ description: 'The S3 key where the report is delivered.' }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      BusinessReportFormatSchema,
      z
        .any()
        .meta({
          description:
            'The format of the generated report (individual CSV files or zipped files of individual files).',
        }),
    )
    .exactOptional(),
  ScheduleName: z
    .intersection(
      BusinessReportScheduleNameSchema,
      z.any().meta({ description: 'The name identifier of the schedule.' }),
    )
    .exactOptional(),
  Recurrence: z
    .intersection(
      BusinessReportRecurrenceSchema,
      z.any().meta({ description: 'The recurrence of the reports.' }),
    )
    .exactOptional(),
})

export type UpdateBusinessReportScheduleRequest = z.infer<
  typeof UpdateBusinessReportScheduleRequestSchema
>

export const UpdateConferenceProviderResponseSchema = z.object({})

export type UpdateConferenceProviderResponse = z.infer<
  typeof UpdateConferenceProviderResponseSchema
>

export const UpdateConferenceProviderRequestSchema = z.object({
  ConferenceProviderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the conference provider.' }),
  ),
  ConferenceProviderType: z.intersection(
    ConferenceProviderTypeSchema,
    z.any().meta({ description: 'The type of the conference provider.' }),
  ),
  IPDialIn: z
    .intersection(
      IPDialInSchema,
      z.any().meta({ description: 'The IP endpoint and protocol for calling.' }),
    )
    .exactOptional(),
  PSTNDialIn: z
    .intersection(
      PSTNDialInSchema,
      z.any().meta({ description: 'The information for PSTN conferencing.' }),
    )
    .exactOptional(),
  MeetingSetting: z.intersection(
    MeetingSettingSchema,
    z.any().meta({ description: 'The meeting settings for the conference provider.' }),
  ),
})

export type UpdateConferenceProviderRequest = z.infer<typeof UpdateConferenceProviderRequestSchema>

export const UpdateContactResponseSchema = z.object({})

export type UpdateContactResponse = z.infer<typeof UpdateContactResponseSchema>

export const UpdateContactRequestSchema = z.object({
  ContactArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the contact to update.' }),
  ),
  DisplayName: z
    .intersection(
      ContactNameSchema,
      z.any().meta({ description: 'The updated display name of the contact.' }),
    )
    .exactOptional(),
  FirstName: z
    .intersection(
      ContactNameSchema,
      z.any().meta({ description: 'The updated first name of the contact.' }),
    )
    .exactOptional(),
  LastName: z
    .intersection(
      ContactNameSchema,
      z.any().meta({ description: 'The updated last name of the contact.' }),
    )
    .exactOptional(),
  PhoneNumber: z
    .intersection(
      RawPhoneNumberSchema,
      z
        .any()
        .meta({
          description:
            'The updated phone number of the contact. The phone number type defaults to WORK. You can either specify PhoneNumber or PhoneNumbers. We recommend that you use PhoneNumbers, which lets you specify the phone number type and multiple numbers.',
        }),
    )
    .exactOptional(),
  PhoneNumbers: z
    .intersection(
      PhoneNumberListSchema,
      z.any().meta({ description: 'The list of phone numbers for the contact.' }),
    )
    .exactOptional(),
  SipAddresses: z
    .intersection(
      SipAddressListSchema,
      z.any().meta({ description: 'The list of SIP addresses for the contact.' }),
    )
    .exactOptional(),
})

export type UpdateContactRequest = z.infer<typeof UpdateContactRequestSchema>

export const UpdateDeviceResponseSchema = z.object({})

export type UpdateDeviceResponse = z.infer<typeof UpdateDeviceResponseSchema>

export const UpdateDeviceRequestSchema = z.object({
  DeviceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the device to update. Required.' }),
    )
    .exactOptional(),
  DeviceName: z
    .intersection(
      DeviceNameSchema,
      z.any().meta({ description: 'The updated device name. Required.' }),
    )
    .exactOptional(),
})

export type UpdateDeviceRequest = z.infer<typeof UpdateDeviceRequestSchema>

export const UpdateGatewayResponseSchema = z.object({})

export type UpdateGatewayResponse = z.infer<typeof UpdateGatewayResponseSchema>

export const UpdateGatewayRequestSchema = z.object({
  GatewayArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the gateway to update.' }),
  ),
  Name: z
    .intersection(
      GatewayNameSchema,
      z.any().meta({ description: 'The updated name of the gateway.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      GatewayDescriptionSchema,
      z.any().meta({ description: 'The updated description of the gateway.' }),
    )
    .exactOptional(),
  SoftwareVersion: z
    .intersection(
      GatewayVersionSchema,
      z
        .any()
        .meta({
          description:
            'The updated software version of the gateway. The gateway automatically updates its software version during normal operation.',
        }),
    )
    .exactOptional(),
})

export type UpdateGatewayRequest = z.infer<typeof UpdateGatewayRequestSchema>

export const UpdateGatewayGroupResponseSchema = z.object({})

export type UpdateGatewayGroupResponse = z.infer<typeof UpdateGatewayGroupResponseSchema>

export const UpdateGatewayGroupRequestSchema = z.object({
  GatewayGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the gateway group to update.' }),
  ),
  Name: z
    .intersection(
      GatewayGroupNameSchema,
      z.any().meta({ description: 'The updated name of the gateway group.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      GatewayGroupDescriptionSchema,
      z.any().meta({ description: 'The updated description of the gateway group.' }),
    )
    .exactOptional(),
})

export type UpdateGatewayGroupRequest = z.infer<typeof UpdateGatewayGroupRequestSchema>

export const UpdateNetworkProfileResponseSchema = z.object({})

export type UpdateNetworkProfileResponse = z.infer<typeof UpdateNetworkProfileResponseSchema>

export const UpdateNetworkProfileRequestSchema = z.object({
  NetworkProfileArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the network profile associated with a device.' }),
  ),
  NetworkProfileName: z
    .intersection(
      NetworkProfileNameSchema,
      z.any().meta({ description: 'The name of the network profile associated with a device.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      NetworkProfileDescriptionSchema,
      z.any().meta({ description: "Detailed information about a device's network profile." }),
    )
    .exactOptional(),
  CurrentPassword: z
    .intersection(
      CurrentWiFiPasswordSchema,
      z.any().meta({ description: 'The current password of the Wi-Fi network.' }),
    )
    .exactOptional(),
  NextPassword: z
    .intersection(
      NextWiFiPasswordSchema,
      z
        .any()
        .meta({
          description:
            'The next, or subsequent, password of the Wi-Fi network. This password is asynchronously transmitted to the device and is used when the password of the network changes to NextPassword. ',
        }),
    )
    .exactOptional(),
  CertificateAuthorityArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Private Certificate Authority (PCA) created in AWS Certificate Manager (ACM). This is used to issue certificates to the devices. ',
        }),
    )
    .exactOptional(),
  TrustAnchors: z
    .intersection(
      TrustAnchorListSchema,
      z
        .any()
        .meta({
          description:
            'The root certificate(s) of your authentication server that will be installed on your devices and used to trust your authentication server during EAP negotiation. ',
        }),
    )
    .exactOptional(),
})

export type UpdateNetworkProfileRequest = z.infer<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProfileResponseSchema = z.object({})

export type UpdateProfileResponse = z.infer<typeof UpdateProfileResponseSchema>

export const UpdateEndOfMeetingReminderSchema = z
  .object({
    ReminderAtMinutes: z
      .intersection(
        EndOfMeetingReminderMinutesListSchema,
        z
          .any()
          .meta({
            description:
              'Updates settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          }),
      )
      .exactOptional(),
    ReminderType: z
      .intersection(
        EndOfMeetingReminderTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of sound that users hear during the end of meeting reminder. ',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether an end of meeting reminder is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
  })

export type UpdateEndOfMeetingReminder = z.infer<typeof UpdateEndOfMeetingReminderSchema>

export const UpdateInstantBookingSchema = z
  .object({
    DurationInMinutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              'Duration between 15 and 240 minutes at increments of 15 that determines how long to book an available room when a meeting is started with Alexa.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether instant booking is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates settings for the instant booking feature that are applied to a room profile. If instant booking is enabled, Alexa automatically reserves a room if it is free when a user joins a meeting with Alexa.',
  })

export type UpdateInstantBooking = z.infer<typeof UpdateInstantBookingSchema>

export const UpdateRequireCheckInSchema = z
  .object({
    ReleaseAfterMinutes: z
      .intersection(
        MinutesSchema,
        z
          .any()
          .meta({
            description:
              "Duration between 5 and 20 minutes to determine when to release the room if it's not checked into. ",
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether require check in is enabled or not.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates settings for the require check in feature that are applied to a room profile. Require check in allows a meeting room’s Alexa or AVS device to prompt the user to check in; otherwise, the room will be released. ',
  })

export type UpdateRequireCheckIn = z.infer<typeof UpdateRequireCheckInSchema>

export const UpdateMeetingRoomConfigurationSchema = z
  .object({
    RoomUtilizationMetricsEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether room utilization metrics are enabled or not.' }),
      )
      .exactOptional(),
    EndOfMeetingReminder: z
      .intersection(
        UpdateEndOfMeetingReminderSchema,
        z
          .any()
          .meta({
            description:
              'Settings for the end of meeting reminder feature that are applied to a room profile. The end of meeting reminder enables Alexa to remind users when a meeting is ending. ',
          }),
      )
      .exactOptional(),
    InstantBooking: z
      .intersection(
        UpdateInstantBookingSchema,
        z
          .any()
          .meta({
            description:
              'Settings to automatically book an available room available for a configured duration when joining a meeting with Alexa.',
          }),
      )
      .exactOptional(),
    RequireCheckIn: z
      .intersection(
        UpdateRequireCheckInSchema,
        z
          .any()
          .meta({
            description:
              "Settings for requiring a check in when a room is reserved. Alexa can cancel a room reservation if it's not checked into to make the room available for others. Users can check in by joining the meeting with Alexa or an AVS device, or by saying “Alexa, check in.” ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates meeting room settings of a room profile.' })

export type UpdateMeetingRoomConfiguration = z.infer<typeof UpdateMeetingRoomConfigurationSchema>

export const UpdateProfileRequestSchema = z.object({
  ProfileArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the room profile to update. Required.' }),
    )
    .exactOptional(),
  ProfileName: z
    .intersection(
      ProfileNameSchema,
      z.any().meta({ description: 'The updated name for the room profile.' }),
    )
    .exactOptional(),
  IsDefault: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Sets the profile as default if selected. If this is missing, no update is done to the default status.',
        }),
    )
    .exactOptional(),
  Timezone: z
    .intersection(
      TimezoneSchema,
      z.any().meta({ description: 'The updated timezone for the room profile.' }),
    )
    .exactOptional(),
  Address: z
    .intersection(
      AddressSchema,
      z.any().meta({ description: 'The updated address for the room profile.' }),
    )
    .exactOptional(),
  DistanceUnit: z
    .intersection(
      DistanceUnitSchema,
      z.any().meta({ description: 'The updated distance unit for the room profile.' }),
    )
    .exactOptional(),
  TemperatureUnit: z
    .intersection(
      TemperatureUnitSchema,
      z.any().meta({ description: 'The updated temperature unit for the room profile.' }),
    )
    .exactOptional(),
  WakeWord: z
    .intersection(
      WakeWordSchema,
      z.any().meta({ description: 'The updated wake word for the room profile.' }),
    )
    .exactOptional(),
  Locale: z
    .intersection(
      DeviceLocaleSchema,
      z
        .any()
        .meta({
          description:
            'The updated locale for the room profile. (This is currently only available to a limited preview audience.)',
        }),
    )
    .exactOptional(),
  SetupModeDisabled: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the setup mode of the profile is enabled.' }),
    )
    .exactOptional(),
  MaxVolumeLimit: z
    .intersection(
      MaxVolumeLimitSchema,
      z.any().meta({ description: 'The updated maximum volume limit for the room profile.' }),
    )
    .exactOptional(),
  PSTNEnabled: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the PSTN setting of the room profile is enabled.' }),
    )
    .exactOptional(),
  DataRetentionOptIn: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether data retention of the profile is enabled.' }),
    )
    .exactOptional(),
  MeetingRoomConfiguration: z
    .intersection(
      UpdateMeetingRoomConfigurationSchema,
      z.any().meta({ description: 'The updated meeting room settings of a room profile.' }),
    )
    .exactOptional(),
})

export type UpdateProfileRequest = z.infer<typeof UpdateProfileRequestSchema>

export const UpdateRoomResponseSchema = z.object({})

export type UpdateRoomResponse = z.infer<typeof UpdateRoomResponseSchema>

export const UpdateRoomRequestSchema = z.object({
  RoomArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the room to update. ' }))
    .exactOptional(),
  RoomName: z
    .intersection(RoomNameSchema, z.any().meta({ description: 'The updated name for the room.' }))
    .exactOptional(),
  Description: z
    .intersection(
      RoomDescriptionSchema,
      z.any().meta({ description: 'The updated description for the room.' }),
    )
    .exactOptional(),
  ProviderCalendarId: z
    .intersection(
      ProviderCalendarIdSchema,
      z.any().meta({ description: 'The updated provider calendar ARN for the room.' }),
    )
    .exactOptional(),
  ProfileArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The updated profile ARN for the room.' }))
    .exactOptional(),
})

export type UpdateRoomRequest = z.infer<typeof UpdateRoomRequestSchema>

export const UpdateSkillGroupResponseSchema = z.object({})

export type UpdateSkillGroupResponse = z.infer<typeof UpdateSkillGroupResponseSchema>

export const UpdateSkillGroupRequestSchema = z.object({
  SkillGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the skill group to update. ' }),
    )
    .exactOptional(),
  SkillGroupName: z
    .intersection(
      SkillGroupNameSchema,
      z.any().meta({ description: 'The updated name for the skill group.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      SkillGroupDescriptionSchema,
      z.any().meta({ description: 'The updated description for the skill group.' }),
    )
    .exactOptional(),
})

export type UpdateSkillGroupRequest = z.infer<typeof UpdateSkillGroupRequestSchema>

export const KeySchema = z.string().min(1)

export type Key = z.infer<typeof KeySchema>

export const ReviewKeySchema = z.string()

export type ReviewKey = z.infer<typeof ReviewKeySchema>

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

export const postXAmzTargetAlexaForBusinessApproveSkillHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.ApproveSkill'),
  }),
  json: ApproveSkillRequestSchema,
  response: ApproveSkillResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.AssociateContactWithAddressBook'),
  }),
  json: AssociateContactWithAddressBookRequestSchema,
  response: AssociateContactWithAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.AssociateDeviceWithNetworkProfile'),
    }),
    json: AssociateDeviceWithNetworkProfileRequestSchema,
    response: AssociateDeviceWithNetworkProfileResponseSchema,
  },
)

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.AssociateDeviceWithRoom'),
  }),
  json: AssociateDeviceWithRoomRequestSchema,
  response: AssociateDeviceWithRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.AssociateSkillGroupWithRoom'),
  }),
  json: AssociateSkillGroupWithRoomRequestSchema,
  response: AssociateSkillGroupWithRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.AssociateSkillWithSkillGroup'),
  }),
  json: AssociateSkillWithSkillGroupRequestSchema,
  response: AssociateSkillWithSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessAssociateSkillWithUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.AssociateSkillWithUsers'),
  }),
  json: AssociateSkillWithUsersRequestSchema,
  response: AssociateSkillWithUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateAddressBookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateAddressBook'),
  }),
  json: CreateAddressBookRequestSchema,
  response: CreateAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateBusinessReportSchedule'),
  }),
  json: CreateBusinessReportScheduleRequestSchema,
  response: CreateBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateConferenceProviderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateConferenceProvider'),
  }),
  json: CreateConferenceProviderRequestSchema,
  response: CreateConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateContactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateContact'),
  }),
  json: CreateContactRequestSchema,
  response: CreateContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateGatewayGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateGatewayGroup'),
  }),
  json: CreateGatewayGroupRequestSchema,
  response: CreateGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateNetworkProfile'),
  }),
  json: CreateNetworkProfileRequestSchema,
  response: CreateNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateProfile'),
  }),
  json: CreateProfileRequestSchema,
  response: CreateProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateRoom'),
  }),
  json: CreateRoomRequestSchema,
  response: CreateRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateSkillGroup'),
  }),
  json: CreateSkillGroupRequestSchema,
  response: CreateSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessCreateUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteAddressBookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteAddressBook'),
  }),
  json: DeleteAddressBookRequestSchema,
  response: DeleteAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteBusinessReportSchedule'),
  }),
  json: DeleteBusinessReportScheduleRequestSchema,
  response: DeleteBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteConferenceProvider'),
  }),
  json: DeleteConferenceProviderRequestSchema,
  response: DeleteConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteContactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteContact'),
  }),
  json: DeleteContactRequestSchema,
  response: DeleteContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteDevice'),
  }),
  json: DeleteDeviceRequestSchema,
  response: DeleteDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteDeviceUsageData'),
  }),
  json: DeleteDeviceUsageDataRequestSchema,
  response: DeleteDeviceUsageDataResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteGatewayGroup'),
  }),
  json: DeleteGatewayGroupRequestSchema,
  response: DeleteGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteNetworkProfile'),
  }),
  json: DeleteNetworkProfileRequestSchema,
  response: DeleteNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteProfile'),
  }),
  json: DeleteProfileRequestSchema,
  response: DeleteProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteRoom'),
  }),
  json: DeleteRoomRequestSchema,
  response: DeleteRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteRoomSkillParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteRoomSkillParameter'),
  }),
  json: DeleteRoomSkillParameterRequestSchema,
  response: DeleteRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteSkillAuthorization'),
  }),
  json: DeleteSkillAuthorizationRequestSchema,
  response: DeleteSkillAuthorizationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteSkillGroup'),
  }),
  json: DeleteSkillGroupRequestSchema,
  response: DeleteSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDeleteUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
  response: DeleteUserResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DisassociateContactFromAddressBook'),
    }),
    json: DisassociateContactFromAddressBookRequestSchema,
    response: DisassociateContactFromAddressBookResponseSchema,
  })

export const postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DisassociateDeviceFromRoom'),
  }),
  json: DisassociateDeviceFromRoomRequestSchema,
  response: DisassociateDeviceFromRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DisassociateSkillFromSkillGroup'),
  }),
  json: DisassociateSkillFromSkillGroupRequestSchema,
  response: DisassociateSkillFromSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DisassociateSkillFromUsers'),
  }),
  json: DisassociateSkillFromUsersRequestSchema,
  response: DisassociateSkillFromUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.DisassociateSkillGroupFromRoom'),
  }),
  json: DisassociateSkillGroupFromRoomRequestSchema,
  response: DisassociateSkillGroupFromRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.ForgetSmartHomeAppliances'),
  }),
  json: ForgetSmartHomeAppliancesRequestSchema,
  response: ForgetSmartHomeAppliancesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetAddressBookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetAddressBook'),
  }),
  json: GetAddressBookRequestSchema,
  response: GetAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetConferencePreferenceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetConferencePreference'),
  }),
  json: GetConferencePreferenceRequestSchema,
  response: GetConferencePreferenceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetConferenceProviderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetConferenceProvider'),
  }),
  json: GetConferenceProviderRequestSchema,
  response: GetConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetContactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetContact'),
  }),
  json: GetContactRequestSchema,
  response: GetContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetGateway'),
  }),
  json: GetGatewayRequestSchema,
  response: GetGatewayResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetGatewayGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetGatewayGroup'),
  }),
  json: GetGatewayGroupRequestSchema,
  response: GetGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetInvitationConfiguration'),
  }),
  json: GetInvitationConfigurationRequestSchema,
  response: GetInvitationConfigurationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetNetworkProfile'),
  }),
  json: GetNetworkProfileRequestSchema,
  response: GetNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetProfile'),
  }),
  json: GetProfileRequestSchema,
  response: GetProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetRoom'),
  }),
  json: GetRoomRequestSchema,
  response: GetRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetRoomSkillParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetRoomSkillParameter'),
  }),
  json: GetRoomSkillParameterRequestSchema,
  response: GetRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessGetSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.GetSkillGroup'),
  }),
  json: GetSkillGroupRequestSchema,
  response: GetSkillGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListBusinessReportSchedules'),
  }),
  json: ListBusinessReportSchedulesRequestSchema,
  response: ListBusinessReportSchedulesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListConferenceProvidersHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListConferenceProviders'),
  }),
  json: ListConferenceProvidersRequestSchema,
  response: ListConferenceProvidersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListDeviceEventsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListDeviceEvents'),
  }),
  json: ListDeviceEventsRequestSchema,
  response: ListDeviceEventsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListGatewayGroupsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListGatewayGroups'),
  }),
  json: ListGatewayGroupsRequestSchema,
  response: ListGatewayGroupsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListGatewaysHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListGateways'),
  }),
  json: ListGatewaysRequestSchema,
  response: ListGatewaysResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListSkills'),
  }),
  json: ListSkillsRequestSchema,
  response: ListSkillsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListSkillsStoreCategories'),
  }),
  json: ListSkillsStoreCategoriesRequestSchema,
  response: ListSkillsStoreCategoriesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListSkillsStoreSkillsByCategory'),
  }),
  json: ListSkillsStoreSkillsByCategoryRequestSchema,
  response: ListSkillsStoreSkillsByCategoryResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListSmartHomeAppliances'),
  }),
  json: ListSmartHomeAppliancesRequestSchema,
  response: ListSmartHomeAppliancesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessListTagsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutConferencePreferenceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.PutConferencePreference'),
  }),
  json: PutConferencePreferenceRequestSchema,
  response: PutConferencePreferenceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutInvitationConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.PutInvitationConfiguration'),
  }),
  json: PutInvitationConfigurationRequestSchema,
  response: PutInvitationConfigurationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutRoomSkillParameterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.PutRoomSkillParameter'),
  }),
  json: PutRoomSkillParameterRequestSchema,
  response: PutRoomSkillParameterResponseSchema,
})

export const postXAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.PutSkillAuthorization'),
  }),
  json: PutSkillAuthorizationRequestSchema,
  response: PutSkillAuthorizationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRegisterAVSDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.RegisterAVSDevice'),
  }),
  json: RegisterAVSDeviceRequestSchema,
  response: RegisterAVSDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRejectSkillHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.RejectSkill'),
  }),
  json: RejectSkillRequestSchema,
  response: RejectSkillResponseSchema,
})

export const postXAmzTargetAlexaForBusinessResolveRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.ResolveRoom'),
  }),
  json: ResolveRoomRequestSchema,
  response: ResolveRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessRevokeInvitationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.RevokeInvitation'),
  }),
  json: RevokeInvitationRequestSchema,
  response: RevokeInvitationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchAddressBooksHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchAddressBooks'),
  }),
  json: SearchAddressBooksRequestSchema,
  response: SearchAddressBooksResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchContactsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchContacts'),
  }),
  json: SearchContactsRequestSchema,
  response: SearchContactsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchDevicesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchDevices'),
  }),
  json: SearchDevicesRequestSchema,
  response: SearchDevicesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchNetworkProfiles'),
  }),
  json: SearchNetworkProfilesRequestSchema,
  response: SearchNetworkProfilesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchProfilesHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchProfiles'),
  }),
  json: SearchProfilesRequestSchema,
  response: SearchProfilesResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchRoomsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchRooms'),
  }),
  json: SearchRoomsRequestSchema,
  response: SearchRoomsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchSkillGroupsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchSkillGroups'),
  }),
  json: SearchSkillGroupsRequestSchema,
  response: SearchSkillGroupsResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSearchUsersHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('AlexaForBusiness.SearchUsers'),
  }),
  json: SearchUsersRequestSchema,
  response: SearchUsersResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSendAnnouncementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.SendAnnouncement'),
  }),
  json: SendAnnouncementRequestSchema,
  response: SendAnnouncementResponseSchema,
})

export const postXAmzTargetAlexaForBusinessSendInvitationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.SendInvitation'),
  }),
  json: SendInvitationRequestSchema,
  response: SendInvitationResponseSchema,
})

export const postXAmzTargetAlexaForBusinessStartDeviceSyncHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.StartDeviceSync'),
  }),
  json: StartDeviceSyncRequestSchema,
  response: StartDeviceSyncResponseSchema,
})

export const postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.StartSmartHomeApplianceDiscovery'),
  }),
  json: StartSmartHomeApplianceDiscoveryRequestSchema,
  response: StartSmartHomeApplianceDiscoveryResponseSchema,
})

export const postXAmzTargetAlexaForBusinessTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateAddressBookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateAddressBook'),
  }),
  json: UpdateAddressBookRequestSchema,
  response: UpdateAddressBookResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateBusinessReportSchedule'),
  }),
  json: UpdateBusinessReportScheduleRequestSchema,
  response: UpdateBusinessReportScheduleResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateConferenceProvider'),
  }),
  json: UpdateConferenceProviderRequestSchema,
  response: UpdateConferenceProviderResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateContactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateContact'),
  }),
  json: UpdateContactRequestSchema,
  response: UpdateContactResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateDevice'),
  }),
  json: UpdateDeviceRequestSchema,
  response: UpdateDeviceResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateGateway'),
  }),
  json: UpdateGatewayRequestSchema,
  response: UpdateGatewayResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateGatewayGroup'),
  }),
  json: UpdateGatewayGroupRequestSchema,
  response: UpdateGatewayGroupResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateNetworkProfile'),
  }),
  json: UpdateNetworkProfileRequestSchema,
  response: UpdateNetworkProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateProfile'),
  }),
  json: UpdateProfileRequestSchema,
  response: UpdateProfileResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateRoomHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateRoom'),
  }),
  json: UpdateRoomRequestSchema,
  response: UpdateRoomResponseSchema,
})

export const postXAmzTargetAlexaForBusinessUpdateSkillGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AlexaForBusiness.UpdateSkillGroup'),
  }),
  json: UpdateSkillGroupRequestSchema,
  response: UpdateSkillGroupResponseSchema,
})
