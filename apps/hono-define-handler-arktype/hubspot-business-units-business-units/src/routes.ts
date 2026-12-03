import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PublicBusinessUnitLogoMetadataSchema = type({
  'logoAltText?': type('string').describe("The logo's alt text"),
  'logoUrl?': type('string').describe("The logo's url"),
  'resizedUrl?': type('string').describe("The logo's resized url"),
})

export type PublicBusinessUnitLogoMetadata = typeof PublicBusinessUnitLogoMetadataSchema.infer

export const PublicBusinessUnitSchema = type({
  id: type('string').describe("The Business Unit's unique ID"),
  'logoMetadata?': PublicBusinessUnitLogoMetadataSchema,
  name: type('string').describe("The Business Unit's name"),
})

export type PublicBusinessUnit = typeof PublicBusinessUnitSchema.infer

export const CollectionResponsePublicBusinessUnitNoPagingSchema = type({
  results: type(PublicBusinessUnitSchema).array().describe('The collection of Business Units'),
})

export type CollectionResponsePublicBusinessUnitNoPaging =
  typeof CollectionResponsePublicBusinessUnitNoPagingSchema.infer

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
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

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
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'business_units_view.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'business_units_view.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getBusinessUnitsPublic202609BusinessUnitsUserUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicBusinessUnitNoPagingSchema['~standard'] },
})
