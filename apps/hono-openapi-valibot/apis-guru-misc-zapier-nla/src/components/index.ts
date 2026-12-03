import * as v from 'valibot'

export const ErrorResponseSchema = v.pipe(
  v.object({ error: v.pipe(v.string(), v.description('Error message.')) }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExecuteRequestSchema = v.pipe(
  v.pipe(
    v.object({
      instructions: v.pipe(
        v.string(),
        v.description('Plain english instructions. Provide as much detail as possible.'),
      ),
      preview_only: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, we will not execute the action, but will return the params of the preview.',
        ),
      ),
    }),
    v.description(
      'This extends from ExecuteRequestBase to add the preview_only option.\n\n(1) Providers who allow side effects or (2) actions that do not have a side effect should use this class.',
    ),
  ),
  v.metadata({ ref: 'ExecuteRequest' }),
)

export type ExecuteRequest = v.InferOutput<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = v.pipe(
  v.pipe(
    v.object({
      action_used: v.pipe(v.string(), v.description('The name of the action that was executed.')),
      error: v.optional(
        v.pipe(v.string(), v.description('The error message if the execution failed.')),
      ),
      id: v.pipe(v.string(), v.description('The id of the execution log.')),
      input_params: v.pipe(
        v.object({}),
        v.description('The params we used / will use to execute the action.'),
      ),
      result: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'A trimmed down result of the first item of the full results. Ideal for humans and language models!',
          ),
        ),
      ),
      review_url: v.pipe(
        v.string(),
        v.description(
          'The URL to run the action or review the AI choices the AI made for input_params given instructions.',
        ),
      ),
      status: v.pipe(
        v.optional(v.picklist(['success', 'error', 'empty', 'preview']), 'success'),
        v.description('The status of the execution.'),
      ),
    }),
    v.description('This is a summary of the results given the action that was executed.'),
  ),
  v.metadata({ ref: 'ExecuteResponse' }),
)

export type ExecuteResponse = v.InferOutput<typeof ExecuteResponseSchema>

export const ExposedActionSchemaSchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the action.')),
    id: v.pipe(v.string(), v.description('The unique ID of the exposed action.')),
    operation_id: v.pipe(v.string(), v.description('The operation ID of the exposed action.')),
    params: v.pipe(v.object({}), v.description('Available hint fields for the action.')),
  }),
  v.metadata({ ref: 'ExposedActionSchema' }),
)

export type ExposedActionSchema = v.InferOutput<typeof ExposedActionSchemaSchema>

export const ExposedActionResponseSchemaSchema = v.pipe(
  v.object({
    configuration_link: v.pipe(
      v.string(),
      v.description('URL to configure and expose more actions.'),
    ),
    results: v.array(ExposedActionSchemaSchema),
  }),
  v.metadata({ ref: 'ExposedActionResponseSchema' }),
)

export type ExposedActionResponseSchema = v.InferOutput<typeof ExposedActionResponseSchemaSchema>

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
