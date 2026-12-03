import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorResponseSchema = type({ error: type('string').describe('Error message.') })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ExecuteRequestSchema = type({
  instructions: type('string').describe(
    'Plain english instructions. Provide as much detail as possible.',
  ),
  'preview_only?': type('boolean').describe(
    'If true, we will not execute the action, but will return the params of the preview.',
  ),
}).describe(
  'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
)

export type ExecuteRequest = typeof ExecuteRequestSchema.infer

export const ExecuteResponseSchema = type({
  action_used: type('string').describe('The name of the action that was executed.'),
  'error?': type('string').describe('The error message if the execution failed.'),
  id: type('string').describe('The id of the execution log.'),
  input_params: type({}).describe('The params we used / will use to execute the action.'),
  'result?': type({}).describe(
    'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
  ),
  review_url: type('string').describe(
    'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
  ),
  'status?': type("'success' | 'error' | 'empty' | 'preview'").describe(
    'The status of the execution.',
  ),
}).describe('This is a summary of the results given the action that was executed.')

export type ExecuteResponse = typeof ExecuteResponseSchema.infer

export const ExposedActionSchemaSchema = type({
  description: type('string').describe('Description of the action.'),
  id: type('string').describe('The unique ID of the exposed action.'),
  operation_id: type('string').describe('The operation ID of the exposed action.'),
  params: type({}).describe('Available hint fields for the action.'),
})

export type ExposedActionSchema = typeof ExposedActionSchemaSchema.infer

export const ExposedActionResponseSchemaSchema = type({
  configuration_link: type('string').describe('URL to configure and expose more actions.'),
  results: type(ExposedActionSchemaSchema).array(),
})

export type ExposedActionResponseSchema = typeof ExposedActionResponseSchemaSchema.infer

export const AccessPointApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
}
export const AccessPointApiKeyQuerySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const AccessPointOAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize/',
      scopes: { 'nla:exposed_actions:execute': 'Execute exposed actions' },
      tokenUrl: '/oauth/token/',
    },
  },
  type: 'oauth2',
}
export const SessionAuthSecurityScheme = { in: 'cookie', name: 'sessionid', type: 'apiKey' }

export const getApiV1CheckIndexHandler = defineHandler({})

export const getApiV1ConfigurationLinkIndexHandler = defineHandler({})

export const getApiV1ExposedIndexHandler = defineHandler({
  response: { '~standard': ExposedActionResponseSchemaSchema['~standard'] },
})

export const postApiV1ExposedExposedAppActionIdExecuteIndexHandler = defineHandler({
  param: {
    '~standard': type({ exposed_app_action_id: type('string').and(/^[A-Z0-9]{26}$/) })['~standard'],
  },
  json: { '~standard': ExecuteRequestSchema['~standard'] },
  response: { '~standard': ExecuteResponseSchema['~standard'] },
})
