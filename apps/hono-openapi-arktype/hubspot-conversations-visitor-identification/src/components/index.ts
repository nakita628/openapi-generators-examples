import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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

export const IdentificationTokenGenerationRequestSchema = type({
  email: type('string').describe('The email of the visitor that you wish to identify'),
  'firstName?': type('string').describe(
    'The first name of the visitor that you wish to identify. This value will only be set in HubSpot for new contacts and existing contacts where first name is unknown. Optional.',
  ),
  hsCustomerAgentContext: type({ '[string]': 'string' }).describe(
    'An object containing additional context about the customer agent. This field is required and can include various string properties.',
  ),
  'lastName?': type('string').describe(
    'The last name of the visitor that you wish to identify. This value will only be set in HubSpot for new contacts and existing contacts where last name is unknown. Optional.',
  ),
}).configure({ ref: 'IdentificationTokenGenerationRequest' })

export type IdentificationTokenGenerationRequest =
  typeof IdentificationTokenGenerationRequestSchema.infer

export const IdentificationTokenResponseSchema = type({
  token: type('string').describe(
    'An identification token that allows the visitor to be treated as a known contact.',
  ),
}).configure({ ref: 'IdentificationTokenResponse' })

export type IdentificationTokenResponse = typeof IdentificationTokenResponseSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'conversations.visitor_identification.tokens.create': '' },
    },
  },
  'x-hubspot-app-availability': {
    'conversations.visitor_identification.tokens.create': {
      portal: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
