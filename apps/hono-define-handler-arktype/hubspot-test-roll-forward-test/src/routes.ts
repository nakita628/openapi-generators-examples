import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export type Error = typeof ErrorSchema.infer

export const TestListWidgetResponseSchema = type({ widgets: 'string[]' })

export type TestListWidgetResponse = typeof TestListWidgetResponseSchema.infer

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
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getPublicApiVersioningTest202609WidgetsHandler = defineHandler({
  response: { '~standard': TestListWidgetResponseSchema['~standard'] },
})

export const postPublicApiVersioningTest202609WidgetsHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getPublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: { '~standard': type({ widgetId: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putPublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: { '~standard': type({ widgetId: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const deletePublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: { '~standard': type({ widgetId: 'string' })['~standard'] },
})
