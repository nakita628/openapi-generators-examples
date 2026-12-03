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

export const BatchPortalEntrySchema = Type.Object(
  {
    flagState: Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
      description: 'The flag state for this portal (e.g. ON or OFF)',
      examples: [null],
    }),
    portalId: Type.Integer({ description: 'The ID of the portal', examples: [null] }),
  },
  { ref: 'BatchPortalEntry', examples: [null] },
)

export type BatchPortalEntry = Static<typeof BatchPortalEntrySchema>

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

export const FlagPutRequestSchema = Type.Object(
  {
    defaultState: Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
      description:
        'The state that the flag should have if there are no overrides for a particular portal',
      examples: [null],
    }),
    overrideState: Type.Optional(
      Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
        description:
          'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
        examples: [null],
      }),
    ),
  },
  { ref: 'FlagPutRequest', examples: [null] },
)

export type FlagPutRequest = Static<typeof FlagPutRequestSchema>

export const FlagResponseSchema = Type.Object(
  {
    appId: Type.Integer({ description: 'The ID of the app', examples: [null] }),
    defaultState: Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
      description: "The flag state for any portal that doesn't have an override value",
      examples: [null],
    }),
    flagName: Type.String({ description: 'The name of the flag', examples: [null] }),
    overrideState: Type.Optional(
      Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
        description:
          'An optional flag value that overrides all others for this flag name and app, including portal-level values',
        examples: [null],
      }),
    ),
  },
  { ref: 'FlagResponse', examples: [null] },
)

export type FlagResponse = Static<typeof FlagResponseSchema>

export const FlagsForAppResponseSchema = Type.Object(
  {
    flagsForApp: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
      examples: [null],
    }),
  },
  { ref: 'FlagsForAppResponse', examples: [null] },
)

export type FlagsForAppResponse = Static<typeof FlagsForAppResponseSchema>

export const PortalFlagStateBatchDeleteRequestSchema = Type.Object(
  {
    portalIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
      examples: [null],
    }),
  },
  { ref: 'PortalFlagStateBatchDeleteRequest', examples: [null] },
)

export type PortalFlagStateBatchDeleteRequest = Static<
  typeof PortalFlagStateBatchDeleteRequestSchema
>

export const PortalFlagStateBatchPutRequestSchema = Type.Object(
  {
    portalStates: Type.Array(BatchPortalEntrySchema, {
      description:
        'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
      examples: [null],
    }),
  },
  { ref: 'PortalFlagStateBatchPutRequest', examples: [null] },
)

export type PortalFlagStateBatchPutRequest = Static<typeof PortalFlagStateBatchPutRequestSchema>

export const PortalFlagStateResponseSchema = Type.Object(
  {
    appId: Type.Integer({ description: 'The ID of the app', examples: [null] }),
    flagName: Type.String({ description: 'The name of the flag', examples: [null] }),
    flagState: Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
      description: 'The state of the flag for this portal',
      examples: [null],
    }),
    portalId: Type.Integer({ description: 'The ID of the portal', examples: [null] }),
  },
  { ref: 'PortalFlagStateResponse', examples: [null] },
)

export type PortalFlagStateResponse = Static<typeof PortalFlagStateResponseSchema>

export const PortalFlagStateBatchResponseSchema = Type.Object(
  {
    portalFlagStates: Type.Array(PortalFlagStateResponseSchema, {
      description:
        'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
      examples: [null],
    }),
  },
  { ref: 'PortalFlagStateBatchResponse', examples: [null] },
)

export type PortalFlagStateBatchResponse = Static<typeof PortalFlagStateBatchResponseSchema>

export const PortalFlagStatePutRequestSchema = Type.Object(
  {
    flagState: Type.Union([Type.Literal('ABSENT'), Type.Literal('OFF'), Type.Literal('ON')], {
      description: 'The state that the given flag should be in for this portal',
      examples: [null],
    }),
  },
  { ref: 'PortalFlagStatePutRequest', examples: [null] },
)

export type PortalFlagStatePutRequest = Static<typeof PortalFlagStatePutRequestSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
