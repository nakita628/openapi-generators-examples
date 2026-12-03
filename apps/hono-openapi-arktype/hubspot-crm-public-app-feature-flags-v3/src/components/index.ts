import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BatchPortalEntrySchema = type({
  flagState: type("'ABSENT' | 'OFF' | 'ON'").describe(
    'The flag state for this portal (e.g. ON or OFF)',
  ),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the portal',
  ),
}).configure({ ref: 'BatchPortalEntry' })

export type BatchPortalEntry = typeof BatchPortalEntrySchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FlagPutRequestSchema = type({
  defaultState: type("'ABSENT' | 'OFF' | 'ON'").describe(
    'The state that the flag should have if there are no overrides for a particular portal',
  ),
  'overrideState?': type("'ABSENT' | 'OFF' | 'ON'").describe(
    'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
  ),
}).configure({ ref: 'FlagPutRequest' })

export type FlagPutRequest = typeof FlagPutRequestSchema.infer

export const FlagResponseSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the app',
  ),
  defaultState: type("'ABSENT' | 'OFF' | 'ON'").describe(
    "The flag state for any portal that doesn't have an override value",
  ),
  flagName: type('string').describe('The name of the flag'),
  'overrideState?': type("'ABSENT' | 'OFF' | 'ON'").describe(
    'An optional flag value that overrides all others for this flag name and app, including portal-level values',
  ),
}).configure({ ref: 'FlagResponse' })

export type FlagResponse = typeof FlagResponseSchema.infer

export const FlagsForAppResponseSchema = type({
  flagsForApp: type('string[]').describe(
    'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
  ),
}).configure({ ref: 'FlagsForAppResponse' })

export type FlagsForAppResponse = typeof FlagsForAppResponseSchema.infer

export const PortalFlagStateBatchDeleteRequestSchema = type({
  portalIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
    ),
}).configure({ ref: 'PortalFlagStateBatchDeleteRequest' })

export type PortalFlagStateBatchDeleteRequest = typeof PortalFlagStateBatchDeleteRequestSchema.infer

export const PortalFlagStateBatchPutRequestSchema = type({
  portalStates: type(BatchPortalEntrySchema)
    .array()
    .describe(
      'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
    ),
}).configure({ ref: 'PortalFlagStateBatchPutRequest' })

export type PortalFlagStateBatchPutRequest = typeof PortalFlagStateBatchPutRequestSchema.infer

export const PortalFlagStateResponseSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the app',
  ),
  flagName: type('string').describe('The name of the flag'),
  flagState: type("'ABSENT' | 'OFF' | 'ON'").describe('The state of the flag for this portal'),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the portal',
  ),
}).configure({ ref: 'PortalFlagStateResponse' })

export type PortalFlagStateResponse = typeof PortalFlagStateResponseSchema.infer

export const PortalFlagStateBatchResponseSchema = type({
  portalFlagStates: type(PortalFlagStateResponseSchema)
    .array()
    .describe(
      'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
    ),
}).configure({ ref: 'PortalFlagStateBatchResponse' })

export type PortalFlagStateBatchResponse = typeof PortalFlagStateBatchResponseSchema.infer

export const PortalFlagStatePutRequestSchema = type({
  flagState: type("'ABSENT' | 'OFF' | 'ON'").describe(
    'The state that the given flag should be in for this portal',
  ),
}).configure({ ref: 'PortalFlagStatePutRequest' })

export type PortalFlagStatePutRequest = typeof PortalFlagStatePutRequestSchema.infer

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
