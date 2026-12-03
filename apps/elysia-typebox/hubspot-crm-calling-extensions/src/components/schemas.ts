import { t } from 'elysia'

export const ChannelConnectionSettingsPatchRequestSchema = t.Object(
  {
    isReady: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the channel connection settings are ready.',
      }),
    ),
    url: t.Optional(
      t.String({ example: null, description: 'The URL for the channel connection settings.' }),
    ),
  },
  { example: null },
)

export const ChannelConnectionSettingsRequestSchema = t.Object(
  {
    isReady: t.Boolean({
      example: null,
      description: 'Indicates whether the channel connection settings are ready.',
    }),
    url: t.String({
      example: null,
      description: 'The URL associated with the channel connection settings.',
    }),
  },
  { example: null },
)

export const ChannelConnectionSettingsResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the channel connection settings were created.',
    }),
    isReady: t.Boolean({
      example: null,
      description: 'Indicates whether the channel connection settings are ready for use.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the channel connection settings were last updated.',
    }),
    url: t.String({
      example: null,
      description: 'The URL associated with the channel connection settings.',
    }),
  },
  { example: null },
)

export const ObjectCoordinatesSchema = t.Object(
  {
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the object.',
    }),
    objectTypeId: t.String({ example: null, description: 'The type identifier for the object.' }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the portal.',
    }),
  },
  { example: null },
)

export const CompanyCallerIdSchema = t.Object(
  {
    callerIdType: t.Literal('COMPANY', {
      example: null,
      description: "Specifies the type of caller ID, which is set to 'COMPANY' by default.",
      default: 'COMPANY',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'The name associated with the company caller ID.' }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { example: null, title: 'COMPANY' },
)

export const FormattedPhoneNumberSchema = t.Object(
  {
    e164Number: t.String({
      example: null,
      description: 'The phone number formatted in E.164 standard.',
    }),
    extension: t.Optional(
      t.String({
        example: null,
        description: 'The extension number associated with the phone number.',
      }),
    ),
    phoneNumberType: t.UnionEnum(
      [
        'FIXED_LINE',
        'FIXED_LINE_OR_MOBILE',
        'MOBILE',
        'PAGER',
        'PERSONAL_NUMBER',
        'PREMIUM_RATE',
        'SHARED_COST',
        'TOLL_FREE',
        'UAN',
        'UNKNOWN',
        'VOICEMAIL',
        'VOIP',
      ],
      {
        example: null,
        description:
          'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
        default: undefined,
      },
    ),
  },
  { example: null },
)

export const CompletedThirdPartyCallRequestSchema = t.Object(
  {
    callStartedTimestamp: t.Optional(
      t.Date({
        example: null,
        description:
          'The timestamp indicating when the call started, formatted as a date-time string.',
      }),
    ),
    createEngagement: t.Boolean({
      example: null,
      description: 'Indicates whether an engagement should be created for the call.',
    }),
    durationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The duration of the call in seconds.',
      }),
    ),
    engagementProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Contains additional properties related to the engagement.',
    }),
    externalCallId: t.String({
      example: null,
      description: 'The unique identifier for the call from an external system.',
    }),
    finalCallStatus: t.UnionEnum(
      [
        'BUSY',
        'CALLING_CRM_USER',
        'CANCELED',
        'COMPLETED',
        'CONNECTING',
        'FAILED',
        'HOLD',
        'IN_PROGRESS',
        'MISSED',
        'NO_ANSWER',
        'QUEUED',
        'RINGING',
        'UNKNOWN',
      ],
      {
        example: null,
        description:
          'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
        default: undefined,
      },
    ),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      { example: null },
    ),
    toNumber: FormattedPhoneNumberSchema,
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user associated with the call.',
      }),
    ),
  },
  { example: null },
)

export const ContactCallerIdSchema = t.Object(
  {
    callerIdType: t.Literal('CONTACT', {
      example: null,
      description: 'Specifies the type of caller ID, with the default value being CONTACT.',
      default: 'CONTACT',
    }),
    email: t.Optional(
      t.String({ example: null, description: 'The email address of the contact.' }),
    ),
    firstName: t.Optional(
      t.String({ example: null, description: 'The first name of the contact.' }),
    ),
    lastName: t.Optional(t.String({ example: null, description: 'The last name of the contact.' })),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { example: null, title: 'CONTACT' },
)

export const CompletedThirdPartyCallResponseSchema = t.Object(
  {
    callerIdMatches: t.Array(
      t.Union([ContactCallerIdSchema, CompanyCallerIdSchema], { example: null }),
      { example: null },
    ),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const MarkRecordingAsReadyRequestSchema = t.Object(
  {
    engagementId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the engagement associated with the call recording.',
    }),
  },
  { example: null },
)

export const RecordingSettingsPatchRequestSchema = t.Object(
  {
    urlToRetrieveAuthedRecording: t.Optional(
      t.String({
        example: null,
        description: 'The URL used to access authenticated call recordings.',
      }),
    ),
  },
  { example: null },
)

export const RecordingSettingsRequestSchema = t.Object(
  {
    urlToRetrieveAuthedRecording: t.String({
      example: null,
      description: 'The URL used to access authenticated call recordings.',
    }),
  },
  { example: null },
)

export const RecordingSettingsResponseSchema = t.Object(
  {
    urlToRetrieveAuthedRecording: t.String({
      example: null,
      description: 'The URL used to retrieve authenticated call recordings.',
    }),
  },
  { example: null },
)

export const SettingsPatchRequestSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The height setting for the calling extension interface.',
      }),
    ),
    isReady: t.Optional(
      t.Boolean({
        example: null,
        description: 'Specifies whether the calling extension is ready for use.',
      }),
    ),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the calling extension.' }),
    ),
    supportsCustomObjects: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the calling extension supports custom objects.',
      }),
    ),
    supportsInboundCalling: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the calling extension supports inbound calling.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: null,
        description: 'The URL associated with the calling extension settings.',
      }),
    ),
    usesCallingWindow: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the calling extension uses a calling window.',
      }),
    ),
    usesRemote: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates if the calling extension uses a remote connection.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The width setting for the calling extension interface.',
      }),
    ),
  },
  { example: null },
)

export const SettingsRequestSchema = t.Object(
  {
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Specifies the height of the calling extension interface.',
    }),
    isReady: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension is ready for use.',
    }),
    name: t.String({ example: null, description: 'The name of the calling extension.' }),
    supportsCustomObjects: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension supports custom objects.',
    }),
    supportsInboundCalling: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension supports inbound calling.',
    }),
    url: t.String({ example: null, description: 'The URL associated with the calling extension.' }),
    usesCallingWindow: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension uses a separate calling window.',
    }),
    usesRemote: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension uses remote services.',
    }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Specifies the width of the calling extension interface.',
    }),
  },
  { example: null },
)

export const SettingsResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the calling extension settings were created.',
    }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The height of the calling extension interface.',
    }),
    isReady: t.Boolean({
      example: null,
      description: 'Specifies whether the calling extension settings are ready for use.',
    }),
    name: t.String({ example: null, description: 'The name of the calling extension.' }),
    supportsCustomObjects: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension supports custom objects.',
    }),
    supportsInboundCalling: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension supports inbound calling.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the calling extension settings were last updated.',
    }),
    url: t.String({ example: null, description: 'The URL associated with the calling extension.' }),
    usesCallingWindow: t.Boolean({
      example: null,
      description: 'Specifies if the calling extension uses a dedicated calling window.',
    }),
    usesRemote: t.Boolean({
      example: null,
      description: 'Indicates if the calling extension uses a remote service.',
    }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The width of the calling extension interface.',
    }),
  },
  { example: null },
)
