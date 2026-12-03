import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TimelineEventIFrameSchema = v.pipe(
  v.pipe(
    v.object({
      headerLabel: v.pipe(
        v.string(),
        v.description('The label of the modal window that displays the iframe contents.'),
        v.metadata({ examples: [null] }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the modal window in pixels.'),
        v.metadata({ examples: [null] }),
      ),
      linkLabel: v.pipe(
        v.string(),
        v.description('The text displaying the link that will display the iframe.'),
        v.metadata({ examples: [null] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URI of the iframe contents.'),
        v.metadata({ examples: [null] }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the modal window in pixels.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TimelineEventIFrame' }),
)

export type TimelineEventIFrame = v.InferOutput<typeof TimelineEventIFrameSchema>

export const AppEventOccurrenceSchema = v.pipe(
  v.pipe(
    v.object({
      domain: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The domain associated with the event occurrence, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The email address associated with the event occurrence, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventTypeName: v.pipe(
        v.string(),
        v.description('The name of the event type, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      extraData: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('An object containing additional data related to the event occurrence.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this event occurrence, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      objectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the object related to the event, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      objectTypeFullyQualifiedName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The fully qualified name of the object type associated with the event, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of custom property names to their values, represented as an object with string values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timelineIFrame: v.optional(TimelineEventIFrameSchema),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the event occurred, represented in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      utk: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user token key (utk) associated with the event, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AppEventOccurrence' }),
)

export type AppEventOccurrence = v.InferOutput<typeof AppEventOccurrenceSchema>

export const DeveloperQualifiedSymbolSchema = v.pipe(
  v.pipe(
    v.object({
      developerSymbol: v.pipe(
        v.string(),
        v.description(
          "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
        ),
        v.metadata({ examples: [null] }),
      ),
      projectName: v.pipe(
        v.string(),
        v.description(
          "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DeveloperQualifiedSymbol' }),
)

export type DeveloperQualifiedSymbol = v.InferOutput<typeof DeveloperQualifiedSymbolSchema>

export const AppEventResolutionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
      fullyQualifiedName: v.pipe(
        v.string(),
        v.description('A string representing the fully qualified name of the App Event Type.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AppEventResolutionResponse' }),
)

export type AppEventResolutionResponse = v.InferOutput<typeof AppEventResolutionResponseSchema>

export const BatchInputAppEventOccurrenceSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.pipe(
        v.array(AppEventOccurrenceSchema),
        v.description(
          'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchInputAppEventOccurrence' }),
)

export type BatchInputAppEventOccurrence = v.InferOutput<typeof BatchInputAppEventOccurrenceSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the field or parameter in which the error was found.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The category of the error.'),
        v.metadata({ examples: [null] }),
      ),
      context: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('The context of the error, potentially including occurrence information.'),
        v.metadata({ examples: [null] }),
      ),
      errors: v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array of ErrorDetail objects providing further information about the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The error ID, if any.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Links to any helpful documentation.'),
        v.metadata({ examples: [null] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The error message, if any.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The resulting status of the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('Sub category of the error, if any.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('Ye olde error'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'StandardError' }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseAppEventOccurrenceSchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(StandardErrorSchema),
          v.description(
            'An array of StandardError objects detailing any errors that occurred during the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs that provide additional information about the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      numErrors: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of errors encountered during the batch operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      requestedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(AppEventOccurrenceSchema),
        v.description(
          'An array of AppEventOccurrence objects representing the results of the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the batch operation started, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchResponseAppEventOccurrence' }),
)

export type BatchResponseAppEventOccurrence = v.InferOutput<
  typeof BatchResponseAppEventOccurrenceSchema
>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description('further information about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExternalAppEventResolutionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      developerSymbol: v.pipe(
        v.string(),
        v.description('The developer symbol used to identify the App Event Type. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
      projectName: v.pipe(
        v.string(),
        v.description(
          'The name of the project associated with the App Event Type. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalAppEventResolutionRequest' }),
)

export type ExternalAppEventResolutionRequest = v.InferOutput<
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
