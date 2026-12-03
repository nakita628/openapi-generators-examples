import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PipelineVariableSchema,
  PaginatedPipelineVariablesSchema,
  ErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List variables for an account',
      deprecated: true,
      description:
        'Find account level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForTeam',
      responses: {
        '200': {
          description: 'The found account level variables.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:username/pipelines_config/variables',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Create a variable for a user',
      description:
        'Create an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForTeam',
      responses: {
        '201': {
          description: 'The created variable.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) },
          },
        },
        '404': {
          description: 'The account does not exist.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description: 'A variable with the provided key already exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Get a variable for a team',
      description:
        'Retrieve a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForTeam',
      responses: {
        '200': {
          description: 'The variable.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) },
          },
        },
        '404': {
          description: 'The account or variable with the given UUID was not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), variable_uuid: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Update a variable for a team',
      description:
        'Update a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'updatePipelineVariableForTeam',
      responses: {
        '200': {
          description: 'The variable was updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) },
          },
        },
        '404': {
          description: 'The account or the variable was not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), variable_uuid: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      deprecated: true,
      summary: 'Delete a variable for a team',
      description:
        'Delete a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForTeam',
      responses: {
        '204': { description: 'The variable was deleted' },
        '404': {
          description: 'The account or the variable with the provided UUID does not exist.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), variable_uuid: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
