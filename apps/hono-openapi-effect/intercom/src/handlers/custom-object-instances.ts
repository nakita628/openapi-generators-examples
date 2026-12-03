import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstancesPaginatedListSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UnauthorizedResponse,
  TypeNotFoundResponse,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    describeRoute({
      summary: 'List Custom Object Instances',
      tags: ['Custom Object Instances'],
      operationId: 'listCustomObjectInstances',
      description:
        'List instances of a custom object type. Three modes are supported:\n- **No filter** — returns all instances for the type.\n- **`references_contact_id`** — returns instances associated with the given contact.\n- **`references_conversation_id`** — returns instances associated with the given conversation.\n\nWhen **`external_id`** is provided, returns a single matching instance (not a list). If no instance matches, the response is still `200`, with the same body the single-instance endpoint returns for a miss.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { type: 'pages', page: 1, per_page: 20, total_pages: 1 },
                    total_count: 2,
                    data: [
                      {
                        id: '2',
                        type: 'Order',
                        custom_attributes: { order_number: 'ORDER-98765', total_amount: 149.99 },
                        external_id: 'order_002',
                        external_created_at: null,
                        external_updated_at: null,
                        created_at: 1734537800,
                        updated_at: 1734537800,
                      },
                      {
                        id: '1',
                        type: 'Order',
                        custom_attributes: { order_number: 'ORDER-12345', total_amount: 99.99 },
                        external_id: 'order_001',
                        external_created_at: 1734537100,
                        external_updated_at: 1734537100,
                        created_at: 1734537100,
                        updated_at: 1734537100,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    CustomObjectInstancesPaginatedListSchema,
                    CustomObjectInstanceSchema,
                    CustomObjectInstanceNotFoundSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Both reference filters given': {
                  value: {
                    type: 'error.list',
                    request_id: '7d2b9e54-6c13-4a87-95f0-2e8b4c71d9a3',
                    errors: [
                      {
                        code: 'bad_request',
                        message:
                          'Cannot provide both references_contact_id and references_conversation_id',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TypeNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          references_contact_id: Schema.optionalKey(Schema.String),
          references_conversation_id: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(150)),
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
    '/custom_object_instances/:custom_object_type_identifier',
    describeRoute({
      summary: 'Create or Update a Custom Object Instance',
      tags: ['Custom Object Instances'],
      operationId: 'createCustomObjectInstances',
      description:
        'Create or update a custom object instance\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '22',
                    type: 'Order',
                    custom_attributes: { order_number: 'ORDER-12345', total_amount: 99.99 },
                    external_id: '123',
                    external_created_at: 1392036272,
                    external_updated_at: 1392036272,
                    created_at: 1734537745,
                    updated_at: 1734537745,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CustomObjectInstanceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Reserved external_id': {
                  value: {
                    type: 'error.list',
                    request_id: '3f1a6d2b-9c47-4e58-8a01-6b7d2e4f9c13',
                    errors: [{ code: 'bad_request', message: 'Invalid external_id value' }],
                  },
                },
                'Value does not match the attribute type': {
                  value: {
                    type: 'error.list',
                    request_id: '5c8e4b17-2a6d-49f3-b0e5-71c9a3d82f46',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Invalid value 'yesterday' for attribute 'ordered_at'",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TypeNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOrUpdateCustomObjectInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    describeRoute({
      summary: 'Delete a Custom Object Instance by External ID',
      tags: ['Custom Object Instances'],
      operationId: 'deleteCustomObjectInstancesByExternalId',
      description:
        'Delete a single Custom Object instance by external_id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '26', object: 'Order', deleted: true } } },
              schema: resolver(Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Custom object type or instance not found',
          content: {
            'application/json': {
              examples: {
                'Instance not found': {
                  value: {
                    type: 'error.list',
                    request_id: '9e4c1a86-3d75-42b9-8c60-5f1a7b93e2d4',
                    errors: [{ code: 'not_found', message: 'Custom object instance not found' }],
                  },
                },
                'Type not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2a7f5c93-8b14-46e0-97d2-3c6e1b85a07f',
                    errors: [
                      { code: 'not_found', message: 'Custom object type `undefined` not found' },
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_object_type_identifier: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.Struct({ external_id: Schema.String }).annotate({
            description:
              'The unique identifier for the instance in the external system it originated from.',
          }),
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
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    describeRoute({
      summary: 'Get Custom Object Instance by ID',
      tags: ['Custom Object Instances'],
      operationId: 'getCustomObjectInstancesById',
      description:
        'Fetch a Custom Object Instance by id.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description:
            'successful. If the custom object type exists but no instance matches, the response is still `200` with `found: false`.',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '25',
                    type: 'Order',
                    custom_attributes: { order_number: 'ORDER-12345', total_amount: 99.99 },
                    external_id: '123',
                    external_created_at: null,
                    external_updated_at: null,
                    created_at: 1734537750,
                    updated_at: 1734537750,
                  },
                },
                not_found_instance: {
                  summary: 'Instance not found',
                  value: {
                    id: '999999',
                    type: 'Order',
                    custom_attributes: {},
                    external_id: null,
                    external_created_at: null,
                    external_updated_at: null,
                    created_at: null,
                    updated_at: null,
                    found: false,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TypeNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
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
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    describeRoute({
      summary: 'Delete a Custom Object Instance by ID',
      tags: ['Custom Object Instances'],
      operationId: 'deleteCustomObjectInstancesById',
      description:
        'Delete a single Custom Object instance using the Intercom defined id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '26', object: 'Order', deleted: true } } },
              schema: resolver(Schema.toStandardSchemaV1(CustomObjectInstanceDeletedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Custom object type or instance not found',
          content: {
            'application/json': {
              examples: {
                'Instance not found': {
                  value: {
                    type: 'error.list',
                    request_id: '4b6d8e01-7f29-4c53-a1b8-9d3e5c270f84',
                    errors: [{ code: 'not_found', message: 'Custom object instance not found' }],
                  },
                },
                'Type not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6e9a3c47-1b58-4d02-83f7-c5214a9e6b30',
                    errors: [
                      { code: 'not_found', message: 'Custom object type `undefined` not found' },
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_type_identifier: Schema.String,
          custom_object_instance_id: Schema.String,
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
