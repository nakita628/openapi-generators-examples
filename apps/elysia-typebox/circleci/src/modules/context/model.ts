import { t, type UnwrapSchema } from 'elysia'

export const ContextModel = {
  listContextsQuery: t.Object({
    'owner-id': t.Optional(t.String({ format: 'uuid' })),
    'owner-slug': t.Optional(t.String()),
    'owner-type': t.Optional(t.UnionEnum(['account', 'organization'], { default: undefined })),
    'page-token': t.Optional(t.String()),
  }),
  listContextsResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listContextsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listContextsResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  listContextsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createContextResponse200: t.Object(
    {
      id: t.String({ format: 'uuid', description: 'The unique ID of the context.' }),
      name: t.String({ description: 'The user-defined name of the context.' }),
      created_at: t.Date({
        example: '2015-09-21T17:29:21.042Z',
        description: 'The date and time the context was created.',
      }),
    },
    { additionalProperties: false, title: 'Context' },
  ),
  createContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  createContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getContextParams: t.Object({ context_id: t.String({ format: 'uuid' }) }),
  getContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteContextParams: t.Object({ context_id: t.String({ format: 'uuid' }) }),
  deleteContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  deleteContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  listEnvironmentVariablesFromContextParams: t.Object({ context_id: t.String({ format: 'uuid' }) }),
  listEnvironmentVariablesFromContextQuery: t.Object({ 'page-token': t.Optional(t.String()) }),
  listEnvironmentVariablesFromContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listEnvironmentVariablesFromContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listEnvironmentVariablesFromContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  listEnvironmentVariablesFromContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  addEnvironmentVariableToContextParams: t.Object({
    context_id: t.String({ format: 'uuid' }),
    env_var_name: t.String(),
  }),
  addEnvironmentVariableToContextBody: t.Object(
    {
      value: t.String({
        example: 'some-secret-value',
        description: 'The value of the environment variable',
      }),
    },
    { additionalProperties: false },
  ),
  addEnvironmentVariableToContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  addEnvironmentVariableToContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  addEnvironmentVariableToContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  addEnvironmentVariableToContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteEnvironmentVariableFromContextParams: t.Object({
    context_id: t.String({ format: 'uuid' }),
    env_var_name: t.String(),
  }),
  deleteEnvironmentVariableFromContextResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteEnvironmentVariableFromContextResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteEnvironmentVariableFromContextResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  deleteEnvironmentVariableFromContextResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getContextRestrictionsParams: t.Object({ context_id: t.String({ format: 'uuid' }) }),
  getContextRestrictionsResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'context_id is invalid.' })) },
    { additionalProperties: false },
  ),
  getContextRestrictionsResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getContextRestrictionsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getContextRestrictionsResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getContextRestrictionsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createContextRestrictionParams: t.Object({ context_id: t.String({ format: 'uuid' }) }),
  createContextRestrictionBody: t.Object(
    {
      restriction_type: t.Optional(
        t.UnionEnum(['project', 'expression', 'group'], {
          description: 'Type of the restriction.',
          default: undefined,
        }),
      ),
      restriction_value: t.Optional(
        t.String({
          description:
            'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse400: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse409: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  createContextRestrictionResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteContextRestrictionParams: t.Object({
    context_id: t.String({ format: 'uuid' }),
    restriction_id: t.String(),
  }),
  deleteContextRestrictionResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'restriction_id is invalid.' })) },
    { additionalProperties: false },
  ),
  deleteContextRestrictionResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteContextRestrictionResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteContextRestrictionResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  deleteContextRestrictionResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type ContextModel = {
  [k in keyof typeof ContextModel]: UnwrapSchema<(typeof ContextModel)[k]>
}
