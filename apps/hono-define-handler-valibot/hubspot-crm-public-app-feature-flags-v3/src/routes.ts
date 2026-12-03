import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BatchPortalEntrySchema = v.pipe(
  v.object({
    flagState: v.pipe(
      v.picklist(['ABSENT', 'OFF', 'ON']),
      v.description('The flag state for this portal (e.g. ON or OFF)'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the portal'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchPortalEntry = v.InferOutput<typeof BatchPortalEntrySchema>

export const ErrorDetailSchema = v.pipe(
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
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FlagPutRequestSchema = v.pipe(
  v.object({
    defaultState: v.pipe(
      v.picklist(['ABSENT', 'OFF', 'ON']),
      v.description(
        'The state that the flag should have if there are no overrides for a particular portal',
      ),
      v.metadata({ examples: [null] }),
    ),
    overrideState: v.optional(
      v.pipe(
        v.picklist(['ABSENT', 'OFF', 'ON']),
        v.description(
          'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FlagPutRequest = v.InferOutput<typeof FlagPutRequestSchema>

export const FlagResponseSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the app'),
      v.metadata({ examples: [null] }),
    ),
    defaultState: v.pipe(
      v.picklist(['ABSENT', 'OFF', 'ON']),
      v.description("The flag state for any portal that doesn't have an override value"),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(
      v.string(),
      v.description('The name of the flag'),
      v.metadata({ examples: [null] }),
    ),
    overrideState: v.optional(
      v.pipe(
        v.picklist(['ABSENT', 'OFF', 'ON']),
        v.description(
          'An optional flag value that overrides all others for this flag name and app, including portal-level values',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FlagResponse = v.InferOutput<typeof FlagResponseSchema>

export const FlagsForAppResponseSchema = v.pipe(
  v.object({
    flagsForApp: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FlagsForAppResponse = v.InferOutput<typeof FlagsForAppResponseSchema>

export const PortalFlagStateBatchDeleteRequestSchema = v.pipe(
  v.object({
    portalIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PortalFlagStateBatchDeleteRequest = v.InferOutput<
  typeof PortalFlagStateBatchDeleteRequestSchema
>

export const PortalFlagStateBatchPutRequestSchema = v.pipe(
  v.object({
    portalStates: v.pipe(
      v.array(BatchPortalEntrySchema),
      v.description(
        'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PortalFlagStateBatchPutRequest = v.InferOutput<
  typeof PortalFlagStateBatchPutRequestSchema
>

export const PortalFlagStateResponseSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the app'),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(
      v.string(),
      v.description('The name of the flag'),
      v.metadata({ examples: [null] }),
    ),
    flagState: v.pipe(
      v.picklist(['ABSENT', 'OFF', 'ON']),
      v.description('The state of the flag for this portal'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the portal'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PortalFlagStateResponse = v.InferOutput<typeof PortalFlagStateResponseSchema>

export const PortalFlagStateBatchResponseSchema = v.pipe(
  v.object({
    portalFlagStates: v.pipe(
      v.array(PortalFlagStateResponseSchema),
      v.description(
        'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PortalFlagStateBatchResponse = v.InferOutput<typeof PortalFlagStateBatchResponseSchema>

export const PortalFlagStatePutRequestSchema = v.pipe(
  v.object({
    flagState: v.pipe(
      v.picklist(['ABSENT', 'OFF', 'ON']),
      v.description('The state that the given flag should be in for this portal'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PortalFlagStatePutRequest = v.InferOutput<typeof PortalFlagStatePutRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getFeatureFlags202609AppIdFlagsAllHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: FlagsForAppResponseSchema,
})

export const getFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: FlagResponseSchema,
})

export const putFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: FlagPutRequestSchema,
  response: FlagResponseSchema,
})

export const deleteFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: FlagResponseSchema,
})

export const getFeatureFlags202609AppIdFlagsFlagNamePortalsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      startPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: PortalFlagStateBatchResponseSchema,
})

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PortalFlagStateBatchDeleteRequestSchema,
  response: PortalFlagStateBatchResponseSchema,
})

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PortalFlagStateBatchPutRequestSchema,
  response: PortalFlagStateBatchResponseSchema,
})

export const getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PortalFlagStateResponseSchema,
})

export const putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PortalFlagStatePutRequestSchema,
  response: PortalFlagStateResponseSchema,
})

export const deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    flagName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PortalFlagStateResponseSchema,
})
