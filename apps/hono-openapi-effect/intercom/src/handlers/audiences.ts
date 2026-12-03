import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AudienceSchema,
  AudienceListSchema,
  CreateAudienceRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UpdateAudienceRequestSchema,
} from '../components'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    describeRoute({
      summary: 'List all audiences',
      tags: ['Audiences'],
      operationId: 'listAudiences',
      description:
        'You can fetch a list of all audiences for the workspace.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'audience',
                        id: '123',
                        name: 'VIP Customers',
                        predicates: [
                          {
                            attribute: 'company.name',
                            type: 'string',
                            comparison: 'contains',
                            value: 'Acme',
                          },
                        ],
                        role_predicates: [
                          {
                            attribute: 'role',
                            type: 'role',
                            comparison: 'in',
                            value: ['user_role', 'contact_role', 'visitor_role'],
                          },
                        ],
                        created_at: 1717200000,
                        updated_at: 1717200000,
                      },
                      {
                        type: 'audience',
                        id: '456',
                        name: 'Enterprise Accounts',
                        predicates: [
                          {
                            attribute: 'custom_attributes.plan',
                            type: 'string',
                            comparison: 'eq',
                            value: 'enterprise',
                          },
                        ],
                        role_predicates: [
                          {
                            attribute: 'role',
                            type: 'role',
                            comparison: 'in',
                            value: ['user_role', 'contact_role', 'visitor_role'],
                          },
                        ],
                        created_at: 1717200000,
                        updated_at: 1717200000,
                      },
                    ],
                    total_count: 2,
                    page: 1,
                    per_page: 50,
                    total_pages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AudienceListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b1939528-98f0-4a63-a442-2cc9203fc8c7',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'ca9d1103-eb54-42e8-8da4-45c95f943584',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences',
    describeRoute({
      summary: 'Create an audience',
      tags: ['Audiences'],
      operationId: 'createAudience',
      description:
        'You can create a new audience by making a POST request to `https://api.intercom.io/audiences`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      responses: {
        '201': {
          description: 'Audience created',
          content: {
            'application/json': {
              examples: {
                'Audience created': {
                  value: {
                    type: 'audience',
                    id: '789',
                    name: 'VIP Customers',
                    predicates: [
                      {
                        attribute: 'company.name',
                        type: 'string',
                        comparison: 'contains',
                        value: 'Acme',
                      },
                    ],
                    role_predicates: [
                      {
                        attribute: 'role',
                        type: 'role',
                        comparison: 'in',
                        value: ['user_role', 'contact_role', 'visitor_role'],
                      },
                    ],
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AudienceSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '66178beb-eb7f-43da-b4e9-7376cb2f7df9',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              examples: {
                'Validation error': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'validation_error', message: 'Name is required' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAudienceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:id',
    describeRoute({
      summary: 'Retrieve an audience',
      tags: ['Audiences'],
      operationId: 'retrieveAudience',
      description:
        'You can fetch the details of a single audience by making a GET request to `https://api.intercom.io/audiences/{id}`.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Audience found',
          content: {
            'application/json': {
              examples: {
                'Audience found': {
                  value: {
                    type: 'audience',
                    id: '123',
                    name: 'VIP Customers',
                    predicates: [
                      {
                        attribute: 'company.name',
                        type: 'string',
                        comparison: 'contains',
                        value: 'Acme',
                      },
                    ],
                    role_predicates: [
                      {
                        attribute: 'role',
                        type: 'role',
                        comparison: 'in',
                        value: ['user_role', 'contact_role', 'visitor_role'],
                      },
                    ],
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AudienceSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c4d5e6f7-8a9b-0c1d-2e3f-4a5b6c7d8e9f',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'e8cd397d-4b39-428b-b05d-5834060184e3',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Audience not found',
          content: {
            'application/json': {
              examples: {
                'Audience not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Audience not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/audiences/:id',
    describeRoute({
      summary: 'Update an audience',
      tags: ['Audiences'],
      operationId: 'updateAudience',
      description:
        'You can update the details of a single audience by making a PUT request to `https://api.intercom.io/audiences/{id}`.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Audience updated',
          content: {
            'application/json': {
              examples: {
                'Audience updated': {
                  value: {
                    type: 'audience',
                    id: '123',
                    name: 'Enterprise Accounts',
                    predicates: [
                      {
                        attribute: 'custom_attributes.plan',
                        type: 'string',
                        comparison: 'eq',
                        value: 'enterprise',
                      },
                    ],
                    role_predicates: [
                      {
                        attribute: 'role',
                        type: 'role',
                        comparison: 'in',
                        value: ['user_role', 'contact_role', 'visitor_role'],
                      },
                    ],
                    created_at: 1717200000,
                    updated_at: 1717200100,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AudienceSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'f8a9b0c1-2d3e-4f5a-6b7c-8d9e0f1a2b3c',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a97359e1-abb7-4055-9af3-f7e7554012c9',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Audience not found',
          content: {
            'application/json': {
              examples: {
                'Audience not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Audience not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              examples: {
                'Name cannot be blank': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'validation_error', message: 'Name cannot be blank' }],
                  },
                },
                'Audience has no ruleset': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'validation_error', message: 'Audience has no ruleset' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAudienceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audiences/:id',
    describeRoute({
      summary: 'Delete an audience',
      tags: ['Audiences'],
      operationId: 'deleteAudience',
      description:
        'You can delete a single audience by making a DELETE request to `https://api.intercom.io/audiences/{id}`.\n\nAn audience that is still used by other objects, such as a workflow, cannot be deleted.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      responses: {
        '204': { description: 'Audience deleted' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Audience has dependent objects': {
                  value: {
                    type: 'error.list',
                    request_id: '5b5800b4-d2ef-4a6c-8b4c-ac586553b4de',
                    errors: [
                      {
                        code: 'audience_has_dependent_objects',
                        message: 'Unable to delete audience with dependent objects.',
                        data: { dependent_count: 2 },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b2c3d4e5-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a700781a-7897-4cdc-93d9-dfb1becab382',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Audience not found',
          content: {
            'application/json': {
              examples: {
                'Audience not found': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'not_found', message: 'Audience not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
