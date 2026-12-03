import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const TimelineEventIFrameSchema = Schema.Struct({
  headerLabel: Schema.String.annotate({
    description: 'The label of the modal window that displays the iframe contents.',
    jsonSchemaExamples: [null],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the modal window in pixels.',
    jsonSchemaExamples: [null],
  }),
  linkLabel: Schema.String.annotate({
    description: 'The text displaying the link that will display the iframe.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.String.annotate({
    description: 'The URI of the iframe contents.',
    jsonSchemaExamples: [null],
  }),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the modal window in pixels.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TimelineEventIFrame = Schema.Schema.Type<typeof TimelineEventIFrameSchema>

export const AppEventOccurrenceSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain associated with the event occurrence, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address associated with the event occurrence, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventTypeName: Schema.String.annotate({
    description: 'The name of the event type, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  extraData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object containing additional data related to the event occurrence.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this event occurrence, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the object related to the event, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectTypeFullyQualifiedName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified name of the object type associated with the event, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'A map of custom property names to their values, represented as an object with string values.',
    jsonSchemaExamples: [null],
  }),
  timelineIFrame: Schema.optionalKey(TimelineEventIFrameSchema),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the event occurred, represented in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  utk: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user token key (utk) associated with the event, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type AppEventOccurrence = Schema.Schema.Type<typeof AppEventOccurrenceSchema>

export const DeveloperQualifiedSymbolSchema = Schema.Struct({
  developerSymbol: Schema.String.annotate({
    description:
      "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
    jsonSchemaExamples: [null],
  }),
  projectName: Schema.String.annotate({
    description:
      "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type DeveloperQualifiedSymbol = Schema.Schema.Type<typeof DeveloperQualifiedSymbolSchema>

export const AppEventResolutionResponseSchema = Schema.Struct({
  developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
  fullyQualifiedName: Schema.String.annotate({
    description: 'A string representing the fully qualified name of the App Event Type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AppEventResolutionResponse = Schema.Schema.Type<typeof AppEventResolutionResponseSchema>

export const BatchInputAppEventOccurrenceSchema = Schema.Struct({
  inputs: Schema.Array(AppEventOccurrenceSchema).annotate({
    description:
      'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputAppEventOccurrence = Schema.Schema.Type<
  typeof BatchInputAppEventOccurrenceSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'The context of the error, potentially including occurrence information.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error ID, if any.', jsonSchemaExamples: [null] }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({ description: 'Links to any helpful documentation.', jsonSchemaExamples: [null] }),
  message: Schema.String.annotate({
    description: 'The error message, if any.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The resulting status of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Sub category of the error, if any.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseAppEventOccurrenceSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs that provide additional information about the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(AppEventOccurrenceSchema).annotate({
    description:
      'An array of AppEventOccurrence objects representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseAppEventOccurrence = Schema.Schema.Type<
  typeof BatchResponseAppEventOccurrenceSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExternalAppEventResolutionRequestSchema = Schema.Struct({
  developerSymbol: Schema.String.annotate({
    description: 'The developer symbol used to identify the App Event Type. It is a string.',
    jsonSchemaExamples: [null],
  }),
  projectName: Schema.String.annotate({
    description: 'The name of the project associated with the App Event Type. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalAppEventResolutionRequest = Schema.Schema.Type<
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
  json: Schema.toStandardSchemaV1(AppEventOccurrenceSchema),
  response: Schema.toStandardSchemaV1(AppEventOccurrenceSchema),
})

export const postIntegratorsTimeline202609EventsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputAppEventOccurrenceSchema),
  response: Schema.toStandardSchemaV1(BatchResponseAppEventOccurrenceSchema),
})

export const postIntegratorsTimeline202609TypesProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalAppEventResolutionRequestSchema),
  response: Schema.toStandardSchemaV1(AppEventResolutionResponseSchema),
})
