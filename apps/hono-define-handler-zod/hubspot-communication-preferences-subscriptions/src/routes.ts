import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string that categorizes the type of error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific categorization of the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const PublicStatusSchema = z
  .object({
    businessUnitId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the business unit associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    channel: z
      .literal('EMAIL')
      .meta({
        description:
          "The type of communication channel, with 'EMAIL' as the only supported option.",
        examples: [null],
      }),
    legalBasis: z
      .enum([
        'CONSENT_WITH_NOTICE',
        'LEGITIMATE_INTEREST_CLIENT',
        'LEGITIMATE_INTEREST_OTHER',
        'LEGITIMATE_INTEREST_PQL',
        'NON_GDPR',
        'PERFORMANCE_OF_CONTRACT',
        'PROCESS_AND_STORE',
      ])
      .meta({
        description:
          "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
        examples: [null],
      })
      .exactOptional(),
    legalBasisExplanation: z
      .string()
      .meta({
        description: 'An explanation for the legal basis used for communication.',
        examples: [null],
      })
      .exactOptional(),
    setStatusSuccessReason: z
      .enum([
        'NO_STATUS_CHANGE',
        'REQUESTED_CHANGE_OCCURRED',
        'RESUBSCRIBE_OCCURRED',
        'UNSUBSCRIBE_FROM_ALL_OCCURRED',
      ])
      .meta({
        description:
          "The reason for the successful change in subscription status, such as 'RESUBSCRIBE_OCCURRED' or 'NO_STATUS_CHANGE'.",
        examples: [null],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description: 'The origin or method through which the subscription status was set.',
        examples: [null],
      }),
    status: z
      .enum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'])
      .meta({
        description:
          "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      }),
    subscriberIdString: z
      .string()
      .meta({ description: "The contact's email address.", examples: [null] }),
    subscriptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the subscription.', examples: [null] }),
    subscriptionName: z
      .string()
      .meta({ description: 'The name of the subscription.', examples: [null] })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the subscription status was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicStatus = z.infer<typeof PublicStatusSchema>

export const ActionResponseWithResultsPublicStatusSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description: 'A list of errors that occurred during the operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Contains URLs related to the response, such as documentation or resources.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicStatusSchema)
      .meta({ description: 'An array of results from the operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the operation started.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'Indicates the current status of the operation, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponseWithResultsPublicStatus = z.infer<
  typeof ActionResponseWithResultsPublicStatusSchema
>

export const PublicWideStatusSchema = z
  .object({
    businessUnitId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the business unit associated with the status.',
        examples: [null],
      })
      .exactOptional(),
    channel: z
      .literal('EMAIL')
      .meta({
        description:
          "The type of communication channel, with 'EMAIL' as the only supported option.",
        examples: [null],
      }),
    status: z
      .enum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'])
      .meta({
        description:
          "The subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      }),
    subscriberIdString: z
      .string()
      .meta({ description: 'The email address of the contact.', examples: [null] }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the status was recorded.', examples: [null] }),
    wideStatusType: z
      .enum(['BUSINESS_UNIT_WIDE', 'PORTAL_WIDE'])
      .meta({
        description: "The type of wide status, which can be 'PORTAL_WIDE' or 'BUSINESS_UNIT_WIDE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicWideStatus = z.infer<typeof PublicWideStatusSchema>

export const ActionResponseWithResultsPublicWideStatusSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicWideStatusSchema)
      .meta({ description: 'An array containing the results of the operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the operation started.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponseWithResultsPublicWideStatus = z.infer<
  typeof ActionResponseWithResultsPublicWideStatusSchema
>

export const PublicSubscriptionTranslationSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp indicating when the subscription translation was created.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A text description of the subscription translation.',
        examples: [null],
      }),
    languageCode: z
      .string()
      .meta({
        description: 'The code representing the language of the subscription translation.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the subscription translation.', examples: [null] }),
    subscriptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the subscription associated with the translation.',
        examples: [null],
      }),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp indicating when the subscription translation was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSubscriptionTranslation = z.infer<typeof PublicSubscriptionTranslationSchema>

export const SubscriptionDefinitionSchema = z
  .object({
    businessUnitId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the business unit associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    communicationMethod: z
      .string()
      .meta({ description: 'The method of communication for the subscription.', examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the subscription was created.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({ description: 'A description of the subscription.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the subscription.', examples: [null] }),
    isActive: z
      .boolean()
      .meta({ description: 'Indicates whether the subscription is active.', examples: [null] }),
    isDefault: z
      .boolean()
      .meta({
        description: 'Indicates whether the subscription is the default option.',
        examples: [null],
      }),
    isInternal: z
      .boolean()
      .meta({ description: 'Indicates whether the subscription is internal.', examples: [null] }),
    name: z.string().meta({ description: 'The name of the subscription.', examples: [null] }),
    purpose: z
      .string()
      .meta({ description: 'The purpose of the subscription.', examples: [null] })
      .exactOptional(),
    subscriptionTranslations: z
      .array(PublicSubscriptionTranslationSchema)
      .meta({
        description: 'A list of translations associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the subscription was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SubscriptionDefinition = z.infer<typeof SubscriptionDefinitionSchema>

export const ActionResponseWithResultsSubscriptionDefinitionSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description: 'An array of errors that occurred during the operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was requested.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SubscriptionDefinitionSchema)
      .meta({ description: 'An array containing the results of the operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the operation started.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionResponseWithResultsSubscriptionDefinition = z.infer<
  typeof ActionResponseWithResultsSubscriptionDefinitionSchema
>

export const PublicStatusRequestSchema = z
  .object({
    channel: z
      .literal('EMAIL')
      .meta({
        description: 'The type of communication channel. Currently, only `EMAIL` is supported.',
        examples: [null],
      }),
    legalBasis: z
      .enum([
        'CONSENT_WITH_NOTICE',
        'LEGITIMATE_INTEREST_CLIENT',
        'LEGITIMATE_INTEREST_OTHER',
        'LEGITIMATE_INTEREST_PQL',
        'NON_GDPR',
        'PERFORMANCE_OF_CONTRACT',
        'PROCESS_AND_STORE',
      ])
      .meta({ description: 'The legal basis for communication.', examples: [null] })
      .exactOptional(),
    legalBasisExplanation: z
      .string()
      .meta({ description: 'The explanation for the legal basis.', examples: [null] })
      .exactOptional(),
    statusState: z
      .enum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'])
      .meta({ description: "The status of the contact's subscription.", examples: [null] }),
    subscriberIdString: z
      .string()
      .meta({ description: "The contact's email address.", examples: [null] }),
    subscriptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the subscription to update.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicStatusRequest = z.infer<typeof PublicStatusRequestSchema>

export const BatchInputPublicStatusRequestSchema = z
  .object({
    inputs: z
      .array(PublicStatusRequestSchema)
      .meta({
        description:
          'An array of PublicStatusRequest objects, each representing a subscription status update request. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicStatusRequest = z.infer<typeof BatchInputPublicStatusRequestSchema>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of strings representing the inputs for batch operations.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const PublicBulkOptOutFromAllResponseSchema = z
  .object({
    statuses: z
      .array(PublicStatusSchema)
      .meta({
        description: 'An array of subscription status objects for the contact.',
        examples: [null],
      })
      .exactOptional(),
    subscriberIdString: z
      .string()
      .meta({ description: 'The email address of the contact.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicBulkOptOutFromAllResponse = z.infer<typeof PublicBulkOptOutFromAllResponseSchema>

export const BatchResponsePublicBulkOptOutFromAllResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the bulk opt-out operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of error objects detailing any issues encountered during the bulk opt-out operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of URLs linking to related resources or documentation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the bulk opt-out operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the bulk opt-out request was made.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicBulkOptOutFromAllResponseSchema)
      .meta({
        description:
          'An array containing the results of the bulk opt-out from all communications operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the bulk opt-out operation began.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the bulk opt-out operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicBulkOptOutFromAllResponse = z.infer<
  typeof BatchResponsePublicBulkOptOutFromAllResponseSchema
>

export const BatchResponsePublicStatusSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description: 'An array of error objects detailing any issues encountered.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'URLs linking to related resources or documentation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicStatusSchema)
      .meta({
        description: 'An array containing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicStatus = z.infer<typeof BatchResponsePublicStatusSchema>

export const PublicStatusBulkResponseSchema = z
  .object({
    statuses: z
      .array(PublicStatusSchema)
      .meta({
        description: 'An array of subscription status objects for the contact.',
        examples: [null],
      }),
    subscriberIdString: z
      .string()
      .meta({ description: 'The email address of the contact.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicStatusBulkResponse = z.infer<typeof PublicStatusBulkResponseSchema>

export const BatchResponsePublicStatusBulkResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the batch request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicStatusBulkResponseSchema)
      .meta({
        description:
          'The array of results from the batch process, each containing subscription status information.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the batch process began.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicStatusBulkResponse = z.infer<
  typeof BatchResponsePublicStatusBulkResponseSchema
>

export const BatchResponsePublicStatusBulkResponseWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicStatusBulkResponseSchema)
      .meta({ description: 'An array containing the results of the operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the operation started.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicStatusBulkResponseWithErrors = z.infer<
  typeof BatchResponsePublicStatusBulkResponseWithErrorsSchema
>

export const PublicWideStatusBulkResponseSchema = z
  .object({
    subscriberIdString: z
      .string()
      .meta({ description: "The contact's email address.", examples: [null] }),
    wideStatuses: z
      .array(PublicWideStatusSchema)
      .meta({
        description: 'An array containing the wide status results for the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicWideStatusBulkResponse = z.infer<typeof PublicWideStatusBulkResponseSchema>

export const BatchResponsePublicWideStatusBulkResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the batch request was made.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PublicWideStatusBulkResponseSchema)
      .meta({
        description:
          'The array of results from the batch process, each containing subscription status information.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the batch process began.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicWideStatusBulkResponse = z.infer<
  typeof BatchResponsePublicWideStatusBulkResponseSchema
>

export const BatchResponsePublicWideStatusBulkResponseWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the operation was requested.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicWideStatusBulkResponseSchema)
      .meta({ description: 'An array containing the results of the operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the operation started.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicWideStatusBulkResponseWithErrors = z.infer<
  typeof BatchResponsePublicWideStatusBulkResponseWithErrorsSchema
>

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

export const PartialPublicStatusRequestSchema = z
  .object({
    channel: z
      .literal('EMAIL')
      .meta({
        description:
          "The type of communication channel, with 'EMAIL' as the only supported option.",
        examples: [null],
      }),
    legalBasis: z
      .enum([
        'CONSENT_WITH_NOTICE',
        'LEGITIMATE_INTEREST_CLIENT',
        'LEGITIMATE_INTEREST_OTHER',
        'LEGITIMATE_INTEREST_PQL',
        'NON_GDPR',
        'PERFORMANCE_OF_CONTRACT',
        'PROCESS_AND_STORE',
      ])
      .meta({
        description:
          "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
        examples: [null],
      })
      .exactOptional(),
    legalBasisExplanation: z
      .string()
      .meta({
        description: 'An explanation for the legal basis used for communication.',
        examples: [null],
      })
      .exactOptional(),
    statusState: z
      .enum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'])
      .meta({
        description:
          "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      }),
    subscriptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier of the subscription to be updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PartialPublicStatusRequest = z.infer<typeof PartialPublicStatusRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'communication_preferences.read': '',
        'communication_preferences.read_write': '',
        'communication_preferences.statuses.batch.read': '',
        'communication_preferences.statuses.batch.write': '',
        'communication_preferences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'communication_preferences.read': { portal: ['public', 'private'], developer: false },
    'communication_preferences.read_write': { portal: ['public', 'private'], developer: false },
    'communication_preferences.statuses.batch.read': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.statuses.batch.write': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommunicationPreferences202609DefinitionsHandler = defineHandler({
  query: z.object({
    businessUnitId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    includeTranslations: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ActionResponseWithResultsSubscriptionDefinitionSchema,
})

export const postCommunicationPreferences202609StatusesBatchReadHandler = defineHandler({
  query: z.object({
    channel: z.literal('EMAIL').meta({ examples: [null] }),
    businessUnitId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([
    BatchResponsePublicStatusBulkResponseSchema,
    BatchResponsePublicStatusBulkResponseWithErrorsSchema,
  ]),
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllHandler = defineHandler({
  query: z.object({
    channel: z.literal('EMAIL').meta({ examples: [null] }),
    businessUnitId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    verbose: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: BatchResponsePublicBulkOptOutFromAllResponseSchema,
})

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadHandler =
  defineHandler({
    query: z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    json: BatchInputStringSchema,
    response: z.union([
      BatchResponsePublicWideStatusBulkResponseSchema,
      BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
    ]),
  })

export const postCommunicationPreferences202609StatusesBatchWriteHandler = defineHandler({
  json: BatchInputPublicStatusRequestSchema,
  response: BatchResponsePublicStatusSchema,
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: z.object({ subscriberIdString: z.string().meta({ examples: [null] }) }),
  query: z.object({
    channel: z.literal('EMAIL').meta({ examples: [null] }),
    businessUnitId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ActionResponseWithResultsPublicStatusSchema,
})

export const postCommunicationPreferences202609StatusesSubscriberIdStringHandler = defineHandler({
  param: z.object({ subscriberIdString: z.string().meta({ examples: [null] }) }),
  json: PartialPublicStatusRequestSchema,
  response: ActionResponseWithResultsPublicStatusSchema,
})

export const getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: z.object({ subscriberIdString: z.string().meta({ examples: [null] }) }),
    query: z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      verbose: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: ActionResponseWithResultsPublicWideStatusSchema,
  })

export const postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler =
  defineHandler({
    param: z.object({ subscriberIdString: z.string().meta({ examples: [null] }) }),
    query: z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      verbose: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: ActionResponseWithResultsPublicStatusSchema,
  })
