import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Error message.' }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ExecuteRequestSchema = Schema.Struct({
  instructions: Schema.String.annotate({
    description: 'Plain english instructions. Provide as much detail as possible.',
  }),
  preview_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, we will not execute the action, but will return the params of the preview.',
  }),
}).annotate({
  description:
    'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
})

export type ExecuteRequest = Schema.Schema.Type<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = Schema.Struct({
  action_used: Schema.String.annotate({ description: 'The name of the action that was executed.' }),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error message if the execution failed.' }),
  ),
  id: Schema.String.annotate({ description: 'The id of the execution log.' }),
  input_params: Schema.Struct({}).annotate({
    description: 'The params we used / will use to execute the action.',
  }),
  result: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
    }),
  ),
  review_url: Schema.String.annotate({
    description:
      'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
  }),
  status: Schema.Literals(['success', 'error', 'empty', 'preview'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('success')))
    .annotate({ description: 'The status of the execution.' }),
}).annotate({ description: 'This is a summary of the results given the action that was executed.' })

export type ExecuteResponse = Schema.Schema.Type<typeof ExecuteResponseSchema>

export const ExposedActionSchemaSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Description of the action.' }),
  id: Schema.String.annotate({ description: 'The unique ID of the exposed action.' }),
  operation_id: Schema.String.annotate({ description: 'The operation ID of the exposed action.' }),
  params: Schema.Struct({}).annotate({ description: 'Available hint fields for the action.' }),
})

export type ExposedActionSchema = Schema.Schema.Type<typeof ExposedActionSchemaSchema>

export const ExposedActionResponseSchemaSchema = Schema.Struct({
  configuration_link: Schema.String.annotate({
    description: 'URL to configure and expose more actions.',
  }),
  results: Schema.Array(ExposedActionSchemaSchema),
})

export type ExposedActionResponseSchema = Schema.Schema.Type<
  typeof ExposedActionResponseSchemaSchema
>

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
  response: Schema.toStandardSchemaV1(ExposedActionResponseSchemaSchema),
})

export const postApiV1ExposedExposedAppActionIdExecuteIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      exposed_app_action_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9]{26}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecuteRequestSchema),
  response: Schema.toStandardSchemaV1(ExecuteResponseSchema),
})
