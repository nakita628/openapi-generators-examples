import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TimelineEventIFrameSchema = z
  .object({
    headerLabel: z
      .string()
      .meta({
        description: 'The label of the modal window that displays the iframe contents.',
        examples: [null],
      }),
    height: z
      .int32()
      .meta({ description: 'The height of the modal window in pixels.', examples: [null] }),
    linkLabel: z
      .string()
      .meta({
        description: 'The text displaying the link that will display the iframe.',
        examples: [null],
      }),
    url: z.string().meta({ description: 'The URI of the iframe contents.', examples: [null] }),
    width: z
      .int32()
      .meta({ description: 'The width of the modal window in pixels.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type TimelineEventIFrame = z.infer<typeof TimelineEventIFrameSchema>

export const AppEventOccurrenceSchema = z
  .object({
    domain: z
      .string()
      .meta({
        description: 'The domain associated with the event occurrence, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address associated with the event occurrence, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    eventTypeName: z
      .string()
      .meta({
        description: 'The name of the event type, represented as a string.',
        examples: [null],
      }),
    extraData: z
      .object({})
      .meta({
        description: 'An object containing additional data related to the event occurrence.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this event occurrence, represented as a string.',
        examples: [null],
      }),
    objectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the object related to the event, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    objectTypeFullyQualifiedName: z
      .string()
      .meta({
        description:
          'The fully qualified name of the object type associated with the event, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of custom property names to their values, represented as an object with string values.',
        examples: [null],
      }),
    timelineIFrame: TimelineEventIFrameSchema.exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the event occurred, represented in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    utk: z
      .string()
      .meta({
        description: 'The user token key (utk) associated with the event, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type AppEventOccurrence = z.infer<typeof AppEventOccurrenceSchema>

export const DeveloperQualifiedSymbolSchema = z
  .object({
    developerSymbol: z
      .string()
      .meta({
        description:
          "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
        examples: [null],
      }),
    projectName: z
      .string()
      .meta({
        description:
          "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DeveloperQualifiedSymbol = z.infer<typeof DeveloperQualifiedSymbolSchema>

export const AppEventResolutionResponseSchema = z
  .object({
    developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
    fullyQualifiedName: z
      .string()
      .meta({
        description: 'A string representing the fully qualified name of the App Event Type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AppEventResolutionResponse = z.infer<typeof AppEventResolutionResponseSchema>

export const BatchInputAppEventOccurrenceSchema = z
  .object({
    inputs: z
      .array(AppEventOccurrenceSchema)
      .meta({
        description:
          'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputAppEventOccurrence = z.infer<typeof BatchInputAppEventOccurrenceSchema>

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
    category: z.string().meta({ description: 'The category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'The context of the error, potentially including occurrence information.',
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
      .meta({ description: 'The error ID, if any.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Links to any helpful documentation.', examples: [null] }),
    message: z.string().meta({ description: 'The error message, if any.', examples: [null] }),
    status: z
      .string()
      .meta({ description: 'The resulting status of the batch operation.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({ description: 'Sub category of the error, if any.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseAppEventOccurrenceSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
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
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(AppEventOccurrenceSchema)
      .meta({
        description:
          'An array of AppEventOccurrence objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseAppEventOccurrence = z.infer<typeof BatchResponseAppEventOccurrenceSchema>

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

export const ExternalAppEventResolutionRequestSchema = z
  .object({
    developerSymbol: z
      .string()
      .meta({
        description: 'The developer symbol used to identify the App Event Type. It is a string.',
        examples: [null],
      }),
    projectName: z
      .string()
      .meta({
        description: 'The name of the project associated with the App Event Type. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalAppEventResolutionRequest = z.infer<
  typeof ExternalAppEventResolutionRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.schemas.companies.write': '',
        'crm.schemas.contacts.write': '',
        'crm.schemas.deals.write': '',
        'crm.schemas.tickets.write': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
        'timeline.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
    'timeline.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postIntegratorsTimeline202609EventsHandler = defineHandler({
  json: AppEventOccurrenceSchema,
  response: AppEventOccurrenceSchema,
})

export const postIntegratorsTimeline202609EventsBatchHandler = defineHandler({
  json: BatchInputAppEventOccurrenceSchema,
  response: BatchResponseAppEventOccurrenceSchema,
})

export const postIntegratorsTimeline202609TypesProjectsHandler = defineHandler({
  json: ExternalAppEventResolutionRequestSchema,
  response: AppEventResolutionResponseSchema,
})
