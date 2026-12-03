import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Union([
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TypeNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ custom_object_type_identifier: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          references_contact_id: Type.Optional(Type.String()),
          references_conversation_id: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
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
              schema: resolver(toStandardSchemaV1(CustomObjectInstanceSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TypeNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ custom_object_type_identifier: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateOrUpdateCustomObjectInstanceRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(CustomObjectInstanceDeletedSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ custom_object_type_identifier: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.Object(
            { external_id: Type.String() },
            {
              description:
                'The unique identifier for the instance in the external system it originated from.',
            },
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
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
                toStandardSchemaV1(
                  Type.Union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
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
      toStandardSchemaV1(
        Type.Object({
          custom_object_type_identifier: Type.String(),
          custom_object_instance_id: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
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
              schema: resolver(toStandardSchemaV1(CustomObjectInstanceDeletedSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          custom_object_type_identifier: Type.String(),
          custom_object_instance_id: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
