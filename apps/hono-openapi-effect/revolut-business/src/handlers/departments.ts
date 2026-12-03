import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DepartmentSchema,
  ErrorWithIdSchema,
  PageTokenSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
} from '../components'

export const departmentsHandler = new Hono()
  .get(
    '/departments',
    describeRoute({
      summary: 'Retrieve a list of departments',
      operationId: 'getDepartments',
      description:
        'Get a paginated list of all departments in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Teams'],
      responses: {
        '200': {
          description: 'A paginated list of departments.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    departments: Schema.Array(DepartmentSchema),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Token to fetch the next page.\n\nOmitted when there are no more results.',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                departments: [
                  {
                    id: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c',
                    name: 'Engineering',
                    created_at: '2026-06-15T10:30:00.000000Z',
                    updated_at: '2026-06-15T10:30:00.000000Z',
                  },
                  {
                    id: 'c4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f',
                    name: 'Finance',
                    created_at: '2026-06-15T10:31:00.000000Z',
                    updated_at: '2026-06-15T10:31:00.000000Z',
                  },
                ],
                next_page_token: 'eyJwYWdlIjoyfQ',
              },
            },
          },
        },
        '400': {
          description:
            'Bad pagination parameters\n\nReturned when the pagination parameters are invalid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                limit_not_integer: {
                  summary: 'Limit is not an integer',
                  value: {
                    error_id: 'c2b74bf6-56b6-4d3d-92b3-0d2c5642be39',
                    code: 2101,
                    message: "Query parameter 'limit' must be an integer",
                  },
                },
                limit_exceeds_max: {
                  summary: 'Limit exceeds maximum',
                  value: {
                    error_id: 'd3c85c07-67c7-5e4e-a3c4-1e3d67543cf5',
                    code: 2101,
                    message: "Query parameter 'limit' must be at most 500",
                  },
                },
                invalid_page_token: {
                  summary: 'Invalid page token',
                  value: {
                    error_id: 'e4d96d18-78d8-6f5f-b4d5-2f4e78654da6',
                    code: 2101,
                    message:
                      "Query parameter 'page_token' is invalid. Use a value from a previous response's next_page_token field.",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/departments',
    describeRoute({
      summary: 'Create a department',
      operationId: 'createDepartment',
      description:
        'Create a new department in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '201': {
          description: 'Department created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'The ID of the created department.',
                    }),
                  }),
                ),
              ),
              example: { id: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c' },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned when the request body is invalid.\nFor example, when the `name` field is missing or exceeds 100 characters.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                name_missing: {
                  summary: 'Name is required',
                  value: {
                    error_id: 'aa1c8231-f10a-4256-93b6-f540ef6eba01',
                    code: 2101,
                    message: "'name' is required",
                  },
                },
                name_too_long: {
                  summary: 'Name exceeds 100 characters',
                  value: {
                    error_id: 'b8f2a103-2c34-4d5e-9f6a-7b8c9d0e1f2a',
                    code: 2101,
                    message: "'name' must be at most 100 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description: 'Conflict\n\nReturned when a department with the given name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '46a05085-ac3f-4a0c-bf37-204c0d645bde',
                code: 3406,
                message: 'Department with this name already exists',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name of the department.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/departments/:department_id',
    describeRoute({
      summary: 'Retrieve a department',
      operationId: 'getDepartment',
      description:
        'Get details of a specific department by its ID.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Teams'],
      responses: {
        '200': {
          description: 'Information about the department.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DepartmentSchema)),
              example: {
                id: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c',
                name: 'Engineering',
                created_at: '2026-06-15T10:30:00.000000Z',
                updated_at: '2026-06-15T10:30:00.000000Z',
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the department that you're trying to retrieve doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'd5d7a8a7-d967-4a69-8359-892b1ce22157',
                code: 3006,
                message: 'Department with id 9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/departments/:department_id',
    describeRoute({
      summary: 'Delete a department',
      operationId: 'deleteDepartment',
      description:
        'Delete a specific department from your business.\n\n:::note\nDeleting a department does not delete the team members assigned to it.\nThe department assignment is simply removed from the team members.\n:::\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Department was deleted.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the department that you're trying to delete doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'f3b8f47d-2e34-4205-a5fb-64d219ba13d6',
                code: 3006,
                message: 'Department with id 9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/departments/:department_id',
    describeRoute({
      summary: 'Update a department',
      operationId: 'updateDepartment',
      description:
        'Update the name of a specific department.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Department was updated.' },
        '400': {
          description:
            'Bad request\n\nReturned when the request body is invalid.\nFor example, when the `name` field is missing or exceeds 100 characters.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                name_missing: {
                  summary: 'Name is required',
                  value: {
                    error_id: 'c9d3b204-3d45-4e6f-0a7b-8c9d0e1f2a3b',
                    code: 2101,
                    message: "'name' is required",
                  },
                },
                name_too_long: {
                  summary: 'Name exceeds 100 characters',
                  value: {
                    error_id: 'd0e4c305-4e56-4f7a-1b8c-9d0e1f2a3b4c',
                    code: 2101,
                    message: "'name' must be at most 100 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the department that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '994fcef2-cb26-4c6a-8f2f-d784d9cf5097',
                code: 3006,
                message: 'Department with id 9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c not found',
              },
            },
          },
        },
        '409': {
          description: 'Conflict\n\nReturned when a department with the given name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '0ce741cc-48e5-43ae-aada-44aa07f44e67',
                code: 3406,
                message: 'Department with this name already exists',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the department.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
