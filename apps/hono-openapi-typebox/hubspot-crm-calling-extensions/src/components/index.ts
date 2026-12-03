import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ChannelConnectionSettingsPatchRequestSchema = Type.Object(
  {
    isReady: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the channel connection settings are ready.',
        examples: [null],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL for the channel connection settings.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ChannelConnectionSettingsPatchRequest', examples: [null] },
)

export type ChannelConnectionSettingsPatchRequest = Static<
  typeof ChannelConnectionSettingsPatchRequestSchema
>

export const ChannelConnectionSettingsRequestSchema = Type.Object(
  {
    isReady: Type.Boolean({
      description: 'Indicates whether the channel connection settings are ready.',
      examples: [null],
    }),
    url: Type.String({
      description: 'The URL associated with the channel connection settings.',
      examples: [null],
    }),
  },
  { ref: 'ChannelConnectionSettingsRequest', examples: [null] },
)

export type ChannelConnectionSettingsRequest = Static<typeof ChannelConnectionSettingsRequestSchema>

export const ChannelConnectionSettingsResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the channel connection settings were created.',
      examples: [null],
    }),
    isReady: Type.Boolean({
      description: 'Indicates whether the channel connection settings are ready for use.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the channel connection settings were last updated.',
      examples: [null],
    }),
    url: Type.String({
      description: 'The URL associated with the channel connection settings.',
      examples: [null],
    }),
  },
  { ref: 'ChannelConnectionSettingsResponse', examples: [null] },
)

export type ChannelConnectionSettingsResponse = Static<
  typeof ChannelConnectionSettingsResponseSchema
>

export const ObjectCoordinatesSchema = Type.Object(
  {
    objectId: Type.Integer({
      description: 'The unique identifier for the object.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The type identifier for the object.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'The unique identifier for the portal.',
      examples: [null],
    }),
  },
  { ref: 'ObjectCoordinates', examples: [null] },
)

export type ObjectCoordinates = Static<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = Type.Object(
  {
    callerIdType: Type.Optional(
      Type.Literal('COMPANY', {
        description: "Specifies the type of caller ID, which is set to 'COMPANY' by default.",
        examples: [null],
        default: 'COMPANY',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name associated with the company caller ID.',
        examples: [null],
      }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { ref: 'CompanyCallerId', examples: [null] },
)

export type CompanyCallerId = Static<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = Type.Object(
  {
    e164Number: Type.String({
      description: 'The phone number formatted in E.164 standard.',
      examples: [null],
    }),
    extension: Type.Optional(
      Type.String({
        description: 'The extension number associated with the phone number.',
        examples: [null],
      }),
    ),
    phoneNumberType: Type.Union(
      [
        Type.Literal('FIXED_LINE'),
        Type.Literal('FIXED_LINE_OR_MOBILE'),
        Type.Literal('MOBILE'),
        Type.Literal('PAGER'),
        Type.Literal('PERSONAL_NUMBER'),
        Type.Literal('PREMIUM_RATE'),
        Type.Literal('SHARED_COST'),
        Type.Literal('TOLL_FREE'),
        Type.Literal('UAN'),
        Type.Literal('UNKNOWN'),
        Type.Literal('VOICEMAIL'),
        Type.Literal('VOIP'),
      ],
      {
        description:
          'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
        examples: [null],
      },
    ),
  },
  { ref: 'FormattedPhoneNumber', examples: [null] },
)

export type FormattedPhoneNumber = Static<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = Type.Object(
  {
    callStartedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp indicating when the call started, formatted as a date-time string.',
        examples: [null],
      }),
    ),
    createEngagement: Type.Boolean({
      description: 'Indicates whether an engagement should be created for the call.',
      examples: [null],
    }),
    durationSeconds: Type.Optional(
      Type.Integer({ description: 'The duration of the call in seconds.', examples: [null] }),
    ),
    engagementProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Contains additional properties related to the engagement.',
      examples: [null],
    }),
    externalCallId: Type.String({
      description: 'The unique identifier for the call from an external system.',
      examples: [null],
    }),
    finalCallStatus: Type.Union(
      [
        Type.Literal('BUSY'),
        Type.Literal('CALLING_CRM_USER'),
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETED'),
        Type.Literal('CONNECTING'),
        Type.Literal('FAILED'),
        Type.Literal('HOLD'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('MISSED'),
        Type.Literal('NO_ANSWER'),
        Type.Literal('QUEUED'),
        Type.Literal('RINGING'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
        examples: [null],
      },
    ),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: Type.Array(Type.Integer({ examples: [null] }), { examples: [null] }),
    toNumber: FormattedPhoneNumberSchema,
    userId: Type.Optional(
      Type.Integer({
        description: 'The ID of the user associated with the call.',
        examples: [null],
      }),
    ),
  },
  { ref: 'CompletedThirdPartyCallRequest', examples: [null] },
)

export type CompletedThirdPartyCallRequest = Static<typeof CompletedThirdPartyCallRequestSchema>

export const ContactCallerIdSchema = Type.Object(
  {
    callerIdType: Type.Optional(
      Type.Literal('CONTACT', {
        description: 'Specifies the type of caller ID, with the default value being CONTACT.',
        examples: [null],
        default: 'CONTACT',
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address of the contact.', examples: [null] }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'The first name of the contact.', examples: [null] }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'The last name of the contact.', examples: [null] }),
    ),
    objectCoordinates: ObjectCoordinatesSchema,
  },
  { ref: 'ContactCallerId', examples: [null] },
)

export type ContactCallerId = Static<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = Type.Object(
  {
    callerIdMatches: Type.Array(
      Type.Union([ContactCallerIdSchema, CompanyCallerIdSchema], { examples: [null] }),
      { examples: [null] },
    ),
  },
  { ref: 'CompletedThirdPartyCallResponse', examples: [null] },
)

export type CompletedThirdPartyCallResponse = Static<typeof CompletedThirdPartyCallResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const MarkRecordingAsReadyRequestSchema = Type.Object(
  {
    engagementId: Type.Integer({
      description: 'The unique identifier for the engagement associated with the call recording.',
      examples: [null],
    }),
  },
  { ref: 'MarkRecordingAsReadyRequest', examples: [null] },
)

export type MarkRecordingAsReadyRequest = Static<typeof MarkRecordingAsReadyRequestSchema>

export const RecordingSettingsPatchRequestSchema = Type.Object(
  {
    urlToRetrieveAuthedRecording: Type.Optional(
      Type.String({
        description: 'The URL used to access authenticated call recordings.',
        examples: [null],
      }),
    ),
  },
  { ref: 'RecordingSettingsPatchRequest', examples: [null] },
)

export type RecordingSettingsPatchRequest = Static<typeof RecordingSettingsPatchRequestSchema>

export const RecordingSettingsRequestSchema = Type.Object(
  {
    urlToRetrieveAuthedRecording: Type.String({
      description: 'The URL used to access authenticated call recordings.',
      examples: [null],
    }),
  },
  { ref: 'RecordingSettingsRequest', examples: [null] },
)

export type RecordingSettingsRequest = Static<typeof RecordingSettingsRequestSchema>

export const RecordingSettingsResponseSchema = Type.Object(
  {
    urlToRetrieveAuthedRecording: Type.String({
      description: 'The URL used to retrieve authenticated call recordings.',
      examples: [null],
    }),
  },
  { ref: 'RecordingSettingsResponse', examples: [null] },
)

export type RecordingSettingsResponse = Static<typeof RecordingSettingsResponseSchema>

export const SettingsPatchRequestSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({
        description: 'The height setting for the calling extension interface.',
        examples: [null],
      }),
    ),
    isReady: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether the calling extension is ready for use.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the calling extension.', examples: [null] }),
    ),
    supportsCustomObjects: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the calling extension supports custom objects.',
        examples: [null],
      }),
    ),
    supportsInboundCalling: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the calling extension supports inbound calling.',
        examples: [null],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL associated with the calling extension settings.',
        examples: [null],
      }),
    ),
    usesCallingWindow: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the calling extension uses a calling window.',
        examples: [null],
      }),
    ),
    usesRemote: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the calling extension uses a remote connection.',
        examples: [null],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description: 'The width setting for the calling extension interface.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SettingsPatchRequest', examples: [null] },
)

export type SettingsPatchRequest = Static<typeof SettingsPatchRequestSchema>

export const SettingsRequestSchema = Type.Object(
  {
    height: Type.Integer({
      description: 'Specifies the height of the calling extension interface.',
      examples: [null],
    }),
    isReady: Type.Boolean({
      description: 'Indicates if the calling extension is ready for use.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the calling extension.', examples: [null] }),
    supportsCustomObjects: Type.Boolean({
      description: 'Indicates if the calling extension supports custom objects.',
      examples: [null],
    }),
    supportsInboundCalling: Type.Boolean({
      description: 'Indicates if the calling extension supports inbound calling.',
      examples: [null],
    }),
    url: Type.String({
      description: 'The URL associated with the calling extension.',
      examples: [null],
    }),
    usesCallingWindow: Type.Boolean({
      description: 'Indicates if the calling extension uses a separate calling window.',
      examples: [null],
    }),
    usesRemote: Type.Boolean({
      description: 'Indicates if the calling extension uses remote services.',
      examples: [null],
    }),
    width: Type.Integer({
      description: 'Specifies the width of the calling extension interface.',
      examples: [null],
    }),
  },
  { ref: 'SettingsRequest', examples: [null] },
)

export type SettingsRequest = Static<typeof SettingsRequestSchema>

export const SettingsResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the calling extension settings were created.',
      examples: [null],
    }),
    height: Type.Integer({
      description: 'The height of the calling extension interface.',
      examples: [null],
    }),
    isReady: Type.Boolean({
      description: 'Specifies whether the calling extension settings are ready for use.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the calling extension.', examples: [null] }),
    supportsCustomObjects: Type.Boolean({
      description: 'Indicates if the calling extension supports custom objects.',
      examples: [null],
    }),
    supportsInboundCalling: Type.Boolean({
      description: 'Indicates if the calling extension supports inbound calling.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the calling extension settings were last updated.',
      examples: [null],
    }),
    url: Type.String({
      description: 'The URL associated with the calling extension.',
      examples: [null],
    }),
    usesCallingWindow: Type.Boolean({
      description: 'Specifies if the calling extension uses a dedicated calling window.',
      examples: [null],
    }),
    usesRemote: Type.Boolean({
      description: 'Indicates if the calling extension uses a remote service.',
      examples: [null],
    }),
    width: Type.Integer({
      description: 'The width of the calling extension interface.',
      examples: [null],
    }),
  },
  { ref: 'SettingsResponse', examples: [null] },
)

export type SettingsResponse = Static<typeof SettingsResponseSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.extensions_calling_transcripts.read': '',
        'crm.extensions_calling_transcripts.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.schemas.contacts.read': '',
        'crm.schemas.contacts.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.extensions_calling_transcripts.read': { portal: ['public', 'private'], developer: false },
    'crm.extensions_calling_transcripts.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.schemas.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
