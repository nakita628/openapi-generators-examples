import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BatchPortalEntrySchema = Schema.Struct({
  flagState: Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
    description: 'The flag state for this portal (e.g. ON or OFF)',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the portal',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchPortalEntry = Schema.Schema.Type<typeof BatchPortalEntrySchema>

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

export const FlagPutRequestSchema = Schema.Struct({
  defaultState: Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
    description:
      'The state that the flag should have if there are no overrides for a particular portal',
    jsonSchemaExamples: [null],
  }),
  overrideState: Schema.optionalKey(
    Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
      description:
        'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type FlagPutRequest = Schema.Schema.Type<typeof FlagPutRequestSchema>

export const FlagResponseSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the app',
    jsonSchemaExamples: [null],
  }),
  defaultState: Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
    description: "The flag state for any portal that doesn't have an override value",
    jsonSchemaExamples: [null],
  }),
  flagName: Schema.String.annotate({
    description: 'The name of the flag',
    jsonSchemaExamples: [null],
  }),
  overrideState: Schema.optionalKey(
    Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
      description:
        'An optional flag value that overrides all others for this flag name and app, including portal-level values',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type FlagResponse = Schema.Schema.Type<typeof FlagResponseSchema>

export const FlagsForAppResponseSchema = Schema.Struct({
  flagsForApp: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FlagsForAppResponse = Schema.Schema.Type<typeof FlagsForAppResponseSchema>

export const PortalFlagStateBatchDeleteRequestSchema = Schema.Struct({
  portalIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PortalFlagStateBatchDeleteRequest = Schema.Schema.Type<
  typeof PortalFlagStateBatchDeleteRequestSchema
>

export const PortalFlagStateBatchPutRequestSchema = Schema.Struct({
  portalStates: Schema.Array(BatchPortalEntrySchema).annotate({
    description:
      'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PortalFlagStateBatchPutRequest = Schema.Schema.Type<
  typeof PortalFlagStateBatchPutRequestSchema
>

export const PortalFlagStateResponseSchema = Schema.Struct({
  appId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the app',
    jsonSchemaExamples: [null],
  }),
  flagName: Schema.String.annotate({
    description: 'The name of the flag',
    jsonSchemaExamples: [null],
  }),
  flagState: Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
    description: 'The state of the flag for this portal',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the portal',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PortalFlagStateResponse = Schema.Schema.Type<typeof PortalFlagStateResponseSchema>

export const PortalFlagStateBatchResponseSchema = Schema.Struct({
  portalFlagStates: Schema.Array(PortalFlagStateResponseSchema).annotate({
    description:
      'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PortalFlagStateBatchResponse = Schema.Schema.Type<
  typeof PortalFlagStateBatchResponseSchema
>

export const PortalFlagStatePutRequestSchema = Schema.Struct({
  flagState: Schema.Literals(['ABSENT', 'OFF', 'ON']).annotate({
    description: 'The state that the given flag should be in for this portal',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PortalFlagStatePutRequest = Schema.Schema.Type<typeof PortalFlagStatePutRequestSchema>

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlagsForAppResponseSchema),
})

export const getFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const putFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(FlagPutRequestSchema),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const deleteFeatureFlags202609AppIdFlagsFlagNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlagResponseSchema),
})

export const getFeatureFlags202609AppIdFlagsFlagNamePortalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      startPortalId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema),
})

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortalFlagStateBatchDeleteRequestSchema),
  response: Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema),
})

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortalFlagStateBatchPutRequestSchema),
  response: Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema),
})

export const getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortalFlagStateResponseSchema),
})

export const putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortalFlagStatePutRequestSchema),
  response: Schema.toStandardSchemaV1(PortalFlagStateResponseSchema),
})

export const deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortalFlagStateResponseSchema),
})
