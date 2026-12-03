import { t } from 'elysia'

export const BatchPortalEntrySchema = t.Object(
  {
    flagState: t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
      example: null,
      description: 'The flag state for this portal (e.g. ON or OFF)',
      default: undefined,
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the portal',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const FlagPutRequestSchema = t.Object(
  {
    defaultState: t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
      example: null,
      description:
        'The state that the flag should have if there are no overrides for a particular portal',
      default: undefined,
    }),
    overrideState: t.Optional(
      t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
        example: null,
        description:
          'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const FlagResponseSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the app',
    }),
    defaultState: t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
      example: null,
      description: "The flag state for any portal that doesn't have an override value",
      default: undefined,
    }),
    flagName: t.String({ example: null, description: 'The name of the flag' }),
    overrideState: t.Optional(
      t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
        example: null,
        description:
          'An optional flag value that overrides all others for this flag name and app, including portal-level values',
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const FlagsForAppResponseSchema = t.Object(
  {
    flagsForApp: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
    }),
  },
  { example: null },
)

export const PortalFlagStateBatchDeleteRequestSchema = t.Object(
  {
    portalIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
      },
    ),
  },
  { example: null },
)

export const PortalFlagStateBatchPutRequestSchema = t.Object(
  {
    portalStates: t.Array(BatchPortalEntrySchema, {
      example: null,
      description:
        'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
    }),
  },
  { example: null },
)

export const PortalFlagStateResponseSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the app',
    }),
    flagName: t.String({ example: null, description: 'The name of the flag' }),
    flagState: t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
      example: null,
      description: 'The state of the flag for this portal',
      default: undefined,
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the portal',
    }),
  },
  { example: null },
)

export const PortalFlagStateBatchResponseSchema = t.Object(
  {
    portalFlagStates: t.Array(PortalFlagStateResponseSchema, {
      example: null,
      description:
        'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
    }),
  },
  { example: null },
)

export const PortalFlagStatePutRequestSchema = t.Object(
  {
    flagState: t.UnionEnum(['ABSENT', 'OFF', 'ON'], {
      example: null,
      description: 'The state that the given flag should be in for this portal',
      default: undefined,
    }),
  },
  { example: null },
)
