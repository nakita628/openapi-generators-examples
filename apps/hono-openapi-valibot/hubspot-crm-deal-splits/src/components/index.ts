import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PublicObjectIdSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the public object.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description('Contains the Id of a Public Object'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectId' }),
)

export type PublicObjectId = v.InferOutput<typeof PublicObjectIdSchema>

export const BatchInputPublicObjectIdSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.pipe(
        v.array(PublicObjectIdSchema),
        v.description('An array of deal split inputs'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchInputPublicObjectId' }),
)

export type BatchInputPublicObjectId = v.InferOutput<typeof BatchInputPublicObjectIdSchema>

export const ValueWithTimestampSchema = v.pipe(
  v.pipe(
    v.object({
      sourceId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique identifier of the source.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sourceLabel: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a human-readable label for the source.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sourceType: v.pipe(
        v.string(),
        v.description('A string indicating the type of source from which the value originated.'),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A string in date-time format indicating when the value was recorded.'),
        v.metadata({ examples: [null] }),
      ),
      updatedByUserId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the ID of the user who last updated the value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string representing the main value being tracked.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description('Property model that includes timestamp.'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ValueWithTimestamp' }),
)

export type ValueWithTimestamp = v.InferOutput<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this object is archived.'),
        v.metadata({ examples: [null] }),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this object was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this object was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this object, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      objectWriteTraceId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string identifier used for tracing write operations on this object.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A map of property names to their values, where each value is a string.'),
        v.metadata({ examples: [null] }),
      ),
      propertiesWithHistory: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
          ),
          v.description(
            'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this object was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the URL associated with this object.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('A simple public object.'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'SimplePublicObject' }),
)

export type SimplePublicObject = v.InferOutput<typeof SimplePublicObjectSchema>

export const DealToDealSplitsSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the deal associated with the deal splits.'),
        v.metadata({ examples: [null] }),
      ),
      splits: v.pipe(
        v.array(SimplePublicObjectSchema),
        v.description(
          'An array of deal split objects, each representing a portion of the deal assigned to an owner.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DealToDealSplits' }),
)

export type DealToDealSplits = v.InferOutput<typeof DealToDealSplitsSchema>

export const BatchResponseDealToDealSplitsSchema = v.pipe(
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
          'The timestamp indicating when the batch operation was completed, in date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs for additional resources or documentation.',
          ),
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
            'The timestamp indicating when the batch operation was requested, in date-time format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(DealToDealSplitsSchema),
        v.description(
          'An array of deal-to-deal split objects representing the results of the batch operation.',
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
        v.description(
          'The timestamp indicating when the batch operation started, in date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchResponseDealToDealSplits' }),
)

export type BatchResponseDealToDealSplits = v.InferOutput<
  typeof BatchResponseDealToDealSplitsSchema
>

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
        v.description('The error category'),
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
        v.description('Context about the error condition'),
        v.metadata({ examples: [null] }),
      ),
      errors: v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array of ErrorDetail objects that provide further information about the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.optional(
        v.pipe(v.string(), v.description('The id of the error'), v.metadata({ examples: [null] })),
      ),
      links: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The error message'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('A specific category that contains more specific detail about the error'),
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

export const BatchResponseDealToDealSplitsWithErrorsSchema = v.pipe(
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
          'The timestamp indicating when the batch operation was completed, in date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(StandardErrorSchema),
          v.description(
            'An array of error objects detailing the errors that occurred during the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs for additional resources or documentation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      numErrors: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of errors encountered during the batch operation.'),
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
            'The timestamp indicating when the batch operation was requested, in date-time format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(DealToDealSplitsSchema),
        v.description(
          'An array of deal-to-deal split objects representing the results of the batch operation.',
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
        v.description(
          'The timestamp indicating when the batch operation started, in date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchResponseDealToDealSplitsWithErrors' }),
)

export type BatchResponseDealToDealSplitsWithErrors = v.InferOutput<
  typeof BatchResponseDealToDealSplitsWithErrorsSchema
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

export const PublicDealSplitInputSchema = v.pipe(
  v.pipe(
    v.object({
      ownerId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier of the owner receiving the deal split.'),
        v.metadata({ examples: [null] }),
      ),
      percentage: v.pipe(
        v.number(),
        v.description(
          'The portion of the deal assigned to the owner, expressed as a percentage. The total percentage for all splits in a deal must sum up to 1.0 (100%) and can have up to 8 decimal places.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDealSplitInput' }),
)

export type PublicDealSplitInput = v.InferOutput<typeof PublicDealSplitInputSchema>

export const PublicDealSplitsCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier for the deal.'),
        v.metadata({ examples: [null] }),
      ),
      splits: v.pipe(
        v.array(PublicDealSplitInputSchema),
        v.description(
          'An array of deal split inputs, each containing an owner ID and a percentage of the deal split.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDealSplitsCreateRequest' }),
)

export type PublicDealSplitsCreateRequest = v.InferOutput<
  typeof PublicDealSplitsCreateRequestSchema
>

export const PublicDealSplitsBatchCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.pipe(
        v.array(PublicDealSplitsCreateRequestSchema),
        v.description('An array of deal split inputs'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDealSplitsBatchCreateRequest' }),
)

export type PublicDealSplitsBatchCreateRequest = v.InferOutput<
  typeof PublicDealSplitsBatchCreateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.deal_splits.read': '', 'crm.objects.deal_splits.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.deal_splits.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.deal_splits.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
