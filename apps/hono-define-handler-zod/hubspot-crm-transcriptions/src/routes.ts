import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ObjectCoordinatesSchema = z
  .object({
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the object. It is an integer formatted as int64.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'The identifier for the type of object. It is a string.',
        examples: [null],
      }),
    portalId: z
      .int32()
      .meta({
        description: 'The unique identifier for the HubSpot portal. It is an integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectCoordinates = z.infer<typeof ObjectCoordinatesSchema>

export const CompanyCallerIdSchema = z
  .object({
    callerIdType: z
      .literal('COMPANY')
      .default('COMPANY')
      .meta({
        description:
          "A string representing the type of caller ID. The only valid value is 'COMPANY'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'A string representing the name associated with the company caller ID.',
        examples: [null],
      })
      .exactOptional(),
    objectCoordinates: ObjectCoordinatesSchema,
  })
  .meta({ examples: [null] })

export type CompanyCallerId = z.infer<typeof CompanyCallerIdSchema>

export const FormattedPhoneNumberSchema = z
  .object({
    e164Number: z
      .string()
      .meta({
        description:
          'The phone number formatted in E.164 standard, which includes the country code and the subscriber number as a string.',
        examples: [null],
      }),
    extension: z
      .string()
      .meta({
        description:
          'An optional string representing the extension number associated with the phone number.',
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
          "The type of phone number, represented as a string. Valid values include 'FIXED_LINE', 'MOBILE', 'FIXED_LINE_OR_MOBILE', 'TOLL_FREE', 'PREMIUM_RATE', 'SHARED_COST', 'VOIP', 'PERSONAL_NUMBER', 'PAGER', 'UAN', 'VOICEMAIL', and 'UNKNOWN'.",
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
        description: 'The date and time when the call started, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createEngagement: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether an engagement should be created for this call.',
        examples: [null],
      }),
    durationSeconds: z
      .int32()
      .meta({
        description: 'The duration of the call in seconds, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    engagementProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of custom property names to their values, used to store additional information about the engagement.',
        examples: [null],
      }),
    externalCallId: z
      .string()
      .meta({
        description: 'A unique identifier for the call provided by the external system.',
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
          "The final status of the call. Valid values include 'QUEUED', 'RINGING', 'IN_PROGRESS', 'CANCELED', 'COMPLETED', 'BUSY', 'FAILED', 'NO_ANSWER', 'CONNECTING', 'CALLING_CRM_USER', 'MISSED', 'HOLD', and 'UNKNOWN'.",
        examples: [null],
      }),
    fromNumber: FormattedPhoneNumberSchema,
    potentialRecipientUserIds: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of integers representing the user IDs of potential recipients of the call.',
        examples: [null],
      }),
    toNumber: FormattedPhoneNumberSchema,
    userId: z
      .int32()
      .meta({
        description:
          'The unique identifier of the user associated with the call. This is an integer.',
        examples: [null],
      })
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
        description: "A string indicating the type of caller ID, which is 'CONTACT' by default.",
        examples: [null],
      }),
    email: z
      .string()
      .meta({
        description: 'The email address of the contact, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    firstName: z
      .string()
      .meta({
        description: 'The first name of the contact, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description: 'The last name of the contact, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    objectCoordinates: ObjectCoordinatesSchema,
  })
  .meta({ examples: [null] })

export type ContactCallerId = z.infer<typeof ContactCallerIdSchema>

export const CompletedThirdPartyCallResponseSchema = z
  .object({
    callerIdMatches: z
      .array(z.xor([ContactCallerIdSchema, CompanyCallerIdSchema]).meta({ examples: [null] }))
      .meta({
        description:
          'An array containing information about the caller ID matches. Each item in the array can be either a ContactCallerId or a CompanyCallerId object.',
        examples: [null],
      }),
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

export const SpeakerSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The email address of the speaker, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the speaker, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the speaker, represented as a string.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type Speaker = z.infer<typeof SpeakerSchema>

export const TranscriptCreateUtteranceSchema = z
  .object({
    endTimeMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The end time of the utterance in milliseconds, represented as an integer.',
        examples: [null],
      }),
    languageCode: z
      .string()
      .meta({
        description: 'The language code of the utterance, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    speaker: SpeakerSchema,
    startTimeMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The start time of the utterance in milliseconds, represented as an integer.',
        examples: [null],
      }),
    text: z
      .string()
      .meta({ description: 'The content of the utterance as a string.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type TranscriptCreateUtterance = z.infer<typeof TranscriptCreateUtteranceSchema>

export const TranscriptCreateRequestSchema = z
  .object({
    engagementId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
        examples: [null],
      }),
    transcriptCreateUtterances: z
      .array(TranscriptCreateUtteranceSchema)
      .meta({
        description:
          'An array of utterances that make up the transcript. Each utterance is represented by a TranscriptCreateUtterance object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TranscriptCreateRequest = z.infer<typeof TranscriptCreateRequestSchema>

export const TranscriptCreateResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the created transcript, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TranscriptCreateResponse = z.infer<typeof TranscriptCreateResponseSchema>

export const TranscriptUtteranceSchema = z
  .object({
    endTimeMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The end time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance ended.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the utterance, represented as a string.',
        examples: [null],
      }),
    languageCode: z
      .string()
      .meta({
        description:
          'The language code of the utterance, represented as a string. This indicates the language in which the text was spoken.',
        examples: [null],
      })
      .exactOptional(),
    speaker: SpeakerSchema.exactOptional(),
    startTimeMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The start time of the utterance, given as a Unix timestamp in milliseconds. It marks when the utterance began.',
        examples: [null],
      }),
    text: z
      .string()
      .meta({
        description:
          'The spoken text of the utterance. It is a string representing the actual words spoken.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TranscriptUtterance = z.infer<typeof TranscriptUtteranceSchema>

export const TranscriptResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this transcript was created, in ISO 8601 date-time format.',
        examples: [null],
      }),
    engagementId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the engagement associated with this transcript. It is an integer in int64 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this transcript, represented as a string.',
        examples: [null],
      }),
    transcriptSource: z
      .enum(['HUBSPOT_GENERATED', 'INTEGRATOR_GENERATED'])
      .meta({
        description:
          "Indicates the origin of the transcript, which can be either 'HUBSPOT_GENERATED' or 'INTEGRATOR_GENERATED'.",
        examples: [null],
      }),
    transcriptUtterances: z
      .array(TranscriptUtteranceSchema)
      .meta({
        description:
          'An array of utterances that make up the transcript. Each utterance contains details such as text, timing, and speaker information.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this transcript was last updated, in ISO 8601 date-time format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TranscriptResponse = z.infer<typeof TranscriptResponseSchema>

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

export const postCrmExtensionsCalling202609TranscriptsHandler = defineHandler({
  json: TranscriptCreateRequestSchema,
  response: TranscriptCreateResponseSchema,
})

export const getCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: z.object({ transcriptId: z.string().meta({ examples: [null] }) }),
  response: TranscriptResponseSchema,
})

export const deleteCrmExtensionsCalling202609TranscriptsTranscriptIdHandler = defineHandler({
  param: z.object({ transcriptId: z.string().meta({ examples: [null] }) }),
})
