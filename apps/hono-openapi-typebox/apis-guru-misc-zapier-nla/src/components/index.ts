import { Type, type Static } from 'typebox'

export const ErrorResponseSchema = Type.Object(
  { error: Type.String({ description: 'Error message.' }) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ExecuteRequestSchema = Type.Object(
  {
    instructions: Type.String({
      description: 'Plain english instructions. Provide as much detail as possible.',
    }),
    preview_only: Type.Optional(
      Type.Boolean({
        description:
          'If true, we will not execute the action, but will return the params of the preview.',
        default: false,
      }),
    ),
  },
  {
    ref: 'ExecuteRequest',
    description:
      'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
  },
)

export type ExecuteRequest = Static<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = Type.Object(
  {
    action_used: Type.String({ description: 'The name of the action that was executed.' }),
    error: Type.Optional(
      Type.String({ description: 'The error message if the execution failed.' }),
    ),
    id: Type.String({ description: 'The id of the execution log.' }),
    input_params: Type.Object(
      {},
      { description: 'The params we used / will use to execute the action.' },
    ),
    result: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
        },
      ),
    ),
    review_url: Type.String({
      description:
        'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
    }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('success'),
          Type.Literal('error'),
          Type.Literal('empty'),
          Type.Literal('preview'),
        ],
        { description: 'The status of the execution.', default: 'success' },
      ),
    ),
  },
  {
    ref: 'ExecuteResponse',
    description: 'This is a summary of the results given the action that was executed.',
  },
)

export type ExecuteResponse = Static<typeof ExecuteResponseSchema>

export const ExposedActionSchemaSchema = Type.Object(
  {
    description: Type.String({ description: 'Description of the action.' }),
    id: Type.String({ description: 'The unique ID of the exposed action.' }),
    operation_id: Type.String({ description: 'The operation ID of the exposed action.' }),
    params: Type.Object({}, { description: 'Available hint fields for the action.' }),
  },
  { ref: 'ExposedActionSchema' },
)

export type ExposedActionSchema = Static<typeof ExposedActionSchemaSchema>

export const ExposedActionResponseSchemaSchema = Type.Object(
  {
    configuration_link: Type.String({ description: 'URL to configure and expose more actions.' }),
    results: Type.Array(ExposedActionSchemaSchema),
  },
  { ref: 'ExposedActionResponseSchema' },
)

export type ExposedActionResponseSchema = Static<typeof ExposedActionResponseSchemaSchema>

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
