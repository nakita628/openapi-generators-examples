import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChannelConnectionSettingsPatchRequestSchema = z
  .object({
    isReady: z
      .boolean()
      .meta({
        description: 'Indicates whether the channel connection settings are ready.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL for the channel connection settings.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ChannelConnectionSettingsPatchRequest = z.infer<
  typeof ChannelConnectionSettingsPatchRequestSchema
>

export const ChannelConnectionSettingsRequestSchema = z
  .object({
    isReady: z
      .boolean()
      .meta({
        description: 'Indicates whether the channel connection settings are ready.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'The URL associated with the channel connection settings.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ChannelConnectionSettingsRequest = z.infer<
  typeof ChannelConnectionSettingsRequestSchema
>

export const ChannelConnectionSettingsResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel connection settings were created.',
        examples: [null],
      }),
    isReady: z
      .boolean()
      .meta({
        description: 'Indicates whether the channel connection settings are ready for use.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel connection settings were last updated.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'The URL associated with the channel connection settings.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ChannelConnectionSettingsResponse = z.infer<
  typeof ChannelConnectionSettingsResponseSchema
>

export const ObjectCoordinatesSchema = z
  .object({
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for the object.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({ description: 'The type identifier for the object.', examples: [null] }),
    portalId: z
      .int32()
      .meta({ description: 'The unique identifier for the portal.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ObjectCoordinates = z.infer<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = z
  .object({
    callerIdType: z
      .literal('COMPANY')
      .default('COMPANY')
      .meta({
        description: "Specifies the type of caller ID, which is set to 'COMPANY' by default.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name associated with the company caller ID.', examples: [null] })
      .exactOptional(),
    objectCoordinates: ObjectCoordinatesSchema,
  })
  .meta({ examples: [null] })

export type CompanyCallerId = z.infer<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = z
  .object({
    e164Number: z
      .string()
      .meta({ description: 'The phone number formatted in E.164 standard.', examples: [null] }),
    extension: z
      .string()
      .meta({
        description: 'The extension number associated with the phone number.',
        examples: [null],
      })
      .exactOptional(),
    phoneNumberType: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of phone number, with accepted values including FIXED_LINE, MOBILE, VOIP, and others.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FormattedPhoneNumber = z.infer<typeof FormattedPhoneNumberSchema>

export const CompletedThirdPartyCallRequestSchema = z
  .object({
    callStartedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the call started, formatted as a date-time string.',
        examples: [null],
      })
      .exactOptional(),
    createEngagement: z
      .boolean()
      .meta({
        description: 'Indicates whether an engagement should be created for the call.',
        examples: [null],
      }),
    durationSeconds: z
      .int32()
      .meta({ description: 'The duration of the call in seconds.', examples: [null] })
      .exactOptional(),
    engagementProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Contains additional properties related to the engagement.',
        examples: [null],
      }),
    externalCallId: z
      .string()
      .meta({
        description: 'The unique identifier for the call from an external system.',
        examples: [null],
      }),
    finalCallStatus: z
      .enum([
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
      ])
      .meta({
        description:
          'The final status of the call, with accepted values including: BUSY, CALLING_CRM_USER, CANCELED, COMPLETED, CONNECTING, FAILED, HOLD, IN_PROGRESS, MISSED, NO_ANSWER, QUEUED, RINGING, UNKNOWN.',
        examples: [null],
      }),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({ examples: [null] }),
    toNumber: FormattedPhoneNumberSchema,
    userId: z
      .int32()
      .meta({ description: 'The ID of the user associated with the call.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CompletedThirdPartyCallRequest = z.infer<typeof CompletedThirdPartyCallRequestSchema>

export const ContactCallerIdSchema = z
  .object({
    callerIdType: z
      .literal('CONTACT')
      .default('CONTACT')
      .meta({
        description: 'Specifies the type of caller ID, with the default value being CONTACT.',
        examples: [null],
      }),
    email: z
      .string()
      .meta({ description: 'The email address of the contact.', examples: [null] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the contact.', examples: [null] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the contact.', examples: [null] })
      .exactOptional(),
    objectCoordinates: ObjectCoordinatesSchema,
  })
  .meta({ examples: [null] })

export type ContactCallerId = z.infer<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = z
  .object({
    callerIdMatches: z
      .array(z.xor([ContactCallerIdSchema, CompanyCallerIdSchema]).meta({ examples: [null] }))
      .meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type CompletedThirdPartyCallResponse = z.infer<typeof CompletedThirdPartyCallResponseSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const MarkRecordingAsReadyRequestSchema = z
  .object({
    engagementId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the engagement associated with the call recording.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MarkRecordingAsReadyRequest = z.infer<typeof MarkRecordingAsReadyRequestSchema>

export const RecordingSettingsPatchRequestSchema = z
  .object({
    urlToRetrieveAuthedRecording: z
      .string()
      .meta({
        description: 'The URL used to access authenticated call recordings.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type RecordingSettingsPatchRequest = z.infer<typeof RecordingSettingsPatchRequestSchema>

export const RecordingSettingsRequestSchema = z
  .object({
    urlToRetrieveAuthedRecording: z
      .string()
      .meta({
        description: 'The URL used to access authenticated call recordings.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordingSettingsRequest = z.infer<typeof RecordingSettingsRequestSchema>

export const RecordingSettingsResponseSchema = z
  .object({
    urlToRetrieveAuthedRecording: z
      .string()
      .meta({
        description: 'The URL used to retrieve authenticated call recordings.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordingSettingsResponse = z.infer<typeof RecordingSettingsResponseSchema>

export const SettingsPatchRequestSchema = z
  .object({
    height: z
      .int32()
      .meta({
        description: 'The height setting for the calling extension interface.',
        examples: [null],
      })
      .exactOptional(),
    isReady: z
      .boolean()
      .meta({
        description: 'Specifies whether the calling extension is ready for use.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the calling extension.', examples: [null] })
      .exactOptional(),
    supportsCustomObjects: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports custom objects.',
        examples: [null],
      })
      .exactOptional(),
    supportsInboundCalling: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports inbound calling.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL associated with the calling extension settings.',
        examples: [null],
      })
      .exactOptional(),
    usesCallingWindow: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension uses a calling window.',
        examples: [null],
      })
      .exactOptional(),
    usesRemote: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension uses a remote connection.',
        examples: [null],
      })
      .exactOptional(),
    width: z
      .int32()
      .meta({
        description: 'The width setting for the calling extension interface.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SettingsPatchRequest = z.infer<typeof SettingsPatchRequestSchema>

export const SettingsRequestSchema = z
  .object({
    height: z
      .int32()
      .meta({
        description: 'Specifies the height of the calling extension interface.',
        examples: [null],
      }),
    isReady: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension is ready for use.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the calling extension.', examples: [null] }),
    supportsCustomObjects: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports custom objects.',
        examples: [null],
      }),
    supportsInboundCalling: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports inbound calling.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL associated with the calling extension.', examples: [null] }),
    usesCallingWindow: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension uses a separate calling window.',
        examples: [null],
      }),
    usesRemote: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension uses remote services.',
        examples: [null],
      }),
    width: z
      .int32()
      .meta({
        description: 'Specifies the width of the calling extension interface.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SettingsRequest = z.infer<typeof SettingsRequestSchema>

export const SettingsResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the calling extension settings were created.',
        examples: [null],
      }),
    height: z
      .int32()
      .meta({ description: 'The height of the calling extension interface.', examples: [null] }),
    isReady: z
      .boolean()
      .meta({
        description: 'Specifies whether the calling extension settings are ready for use.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the calling extension.', examples: [null] }),
    supportsCustomObjects: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports custom objects.',
        examples: [null],
      }),
    supportsInboundCalling: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension supports inbound calling.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the calling extension settings were last updated.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL associated with the calling extension.', examples: [null] }),
    usesCallingWindow: z
      .boolean()
      .meta({
        description: 'Specifies if the calling extension uses a dedicated calling window.',
        examples: [null],
      }),
    usesRemote: z
      .boolean()
      .meta({
        description: 'Indicates if the calling extension uses a remote service.',
        examples: [null],
      }),
    width: z
      .int32()
      .meta({ description: 'The width of the calling extension interface.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SettingsResponse = z.infer<typeof SettingsResponseSchema>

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postCrmExtensionsCalling202609InboundCallHandler = defineHandler({
  json: CompletedThirdPartyCallRequestSchema,
  response: CompletedThirdPartyCallResponseSchema,
})

export const postCrmExtensionsCalling202609RecordingsReadyHandler = defineHandler({
  json: MarkRecordingAsReadyRequestSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: SettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: SettingsRequestSchema,
  response: SettingsResponseSchema,
})

export const deleteCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
})

export const patchCrmExtensionsCalling202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: SettingsPatchRequestSchema,
  response: SettingsResponseSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: ChannelConnectionSettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: ChannelConnectionSettingsRequestSchema,
  response: ChannelConnectionSettingsResponseSchema,
})

export const deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
})

export const patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: ChannelConnectionSettingsPatchRequestSchema,
  response: ChannelConnectionSettingsResponseSchema,
})

export const getCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: RecordingSettingsResponseSchema,
})

export const postCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: RecordingSettingsRequestSchema,
  response: RecordingSettingsResponseSchema,
})

export const patchCrmExtensionsCalling202609AppIdSettingsRecordingHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: RecordingSettingsPatchRequestSchema,
  response: RecordingSettingsResponseSchema,
})
