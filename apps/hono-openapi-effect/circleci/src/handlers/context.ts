import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ContextListSchema,
  ContextCreatedSchema,
  DeleteContextResponseSchema,
  ContextSchema,
  ContextProjectRestrictionsListSchema,
  EnvVarListSchema,
  DeleteEnvVarSchema,
  UpdateEnvVarSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400InvalidContextIdResponse,
  _400InvalidRestrictionIdResponse,
} from '../components'

export const contextHandler = new Hono()
  .get(
    '/context',
    describeRoute({
      summary: 'List contexts',
      description: 'List all contexts for an owner.',
      tags: ['Context'],
      operationId: 'listContexts',
      responses: {
        '200': {
          description: 'A paginated list of contexts',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContextListSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'owner-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'owner-slug': Schema.optionalKey(Schema.String),
          'owner-type': Schema.optionalKey(Schema.Literals(['account', 'organization'])),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context',
    describeRoute({
      summary: 'Create a new context',
      description: 'Creates a new context in the specified organization.',
      tags: ['Context'],
      operationId: 'createContext',
      responses: {
        '200': {
          description: 'The new context',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String.check(Schema.isUUID()).annotate({
                        description: 'The unique ID of the context.',
                      }),
                      name: Schema.String.annotate({
                        description: 'The user-defined name of the context.',
                      }),
                      created_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The date and time the context was created.',
                        jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'name', 'created_at'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ContextCreatedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id',
    describeRoute({
      summary: 'Get a context',
      description: 'Returns basic information about a context.',
      tags: ['Context'],
      operationId: 'getContext',
      responses: {
        '200': {
          description: 'The context',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContextSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id',
    describeRoute({
      summary: 'Delete a context',
      description:
        'Delete a context by its ID. Will also delete all environment variables inside the context.',
      tags: ['Context'],
      operationId: 'deleteContext',
      responses: {
        '200': {
          description: 'A confirmation message',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteContextResponseSchema)),
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/environment-variable',
    describeRoute({
      summary: 'List environment variables',
      description:
        'List information about environment variables in a context, not including their values.',
      tags: ['Context'],
      operationId: 'listEnvironmentVariablesFromContext',
      responses: {
        '200': {
          description: 'A paginated list of environment variables',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvVarListSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    describeRoute({
      summary: 'Add or update an environment variable',
      description:
        'Create or update an environment variable within a context. Returns information about the environment variable, not including its value.',
      tags: ['Context'],
      operationId: 'addEnvironmentVariableToContext',
      responses: {
        '200': {
          description: 'The new environment variable',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UpdateEnvVarSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            value: Schema.String.annotate({
              description: 'The value of the environment variable',
              jsonSchemaExamples: ['some-secret-value'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    describeRoute({
      summary: 'Remove an environment variable',
      description: 'Delete an environment variable from a context.',
      tags: ['Context'],
      operationId: 'deleteEnvironmentVariableFromContext',
      responses: {
        '200': {
          description: 'A confirmation message',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeleteEnvVarSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/restrictions',
    describeRoute({
      operationId: 'getContextRestrictions',
      summary: 'Get context restrictions',
      description: 'Gets a list of project and expression restrictions associated with a context.',
      tags: ['Context'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContextProjectRestrictionsListSchema)),
            },
          },
        },
        '400': _400InvalidContextIdResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context/:context_id/restrictions',
    describeRoute({
      operationId: 'createContextRestriction',
      summary: 'Create context restriction',
      description: 'Creates project or expression restriction on a context.',
      tags: ['Context'],
      responses: {
        '201': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestrictionCreatedSchema)),
              examples: {
                project_restriction: {
                  summary: 'project restriction',
                  value: {
                    id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
                    project_id: '405d8375-3514-403b-8c43-83ae74cfe0e9',
                    name: 'project-name',
                    restriction_type: 'project',
                    restriction_value: '405d8375-3514-403b-8c43-83ae74cfe0e9',
                  },
                },
                expression_restriction: {
                  summary: 'expression restriction',
                  value: {
                    id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
                    name: '',
                    restriction_type: 'expression',
                    restriction_value: 'pipeline.git.branch == "main"',
                  },
                },
                group_restriction: {
                  summary: 'group restriction',
                  value: {
                    id: '30865957-99e1-4b69-8c9f-d83a91756f89',
                    name: 'A Group In My Organization',
                    restriction_type: 'group',
                    restriction_value: '30865957-99e1-4b69-8c9f-d83a91756f89',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['message'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                invalid_restriction: {
                  summary: 'Invalid restriction',
                  value: { message: 'This restriction cannot be applied to this context.' },
                },
                invalid_access: {
                  summary: "Project doesn't exist, or insufficient credentials",
                  value: {
                    message:
                      'Project does not exist, or user does not have access to this project.',
                  },
                },
              },
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '409': {
          description: 'Request conflict.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['message'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                restriction_conflict: {
                  summary: 'Restriction conflict',
                  value: { message: "The restriction you're trying to add already exists." },
                },
              },
            },
          },
        },
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            restriction_type: Schema.optionalKey(
              Schema.Literals(['project', 'expression', 'group']).annotate({
                description: 'Type of the restriction.',
              }),
            ),
            restriction_value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['restriction_type', 'restriction_value'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    describeRoute({
      operationId: 'deleteContextRestriction',
      summary: 'Delete context restriction',
      description: 'Deletes a project, expression or group restriction from a context.',
      tags: ['Context'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestrictionDeletedSchema)),
              examples: {
                successful_delete: {
                  summary: 'Successful deletion of restriction',
                  value: { message: 'Context restriction deleted.' },
                },
              },
            },
          },
        },
        '400': _400InvalidRestrictionIdResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          restriction_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
