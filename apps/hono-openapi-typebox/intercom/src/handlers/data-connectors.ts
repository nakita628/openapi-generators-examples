import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateDataConnectorRequestSchema,
  UpdateDataConnectorRequestSchema,
  DataConnectorDetailSchema,
  DataConnectorExecutionResultSchema,
  DataConnectorExecutionResultListSchema,
  DataConnectorListSchema,
  DataConnectorVersionListSchema,
  DataConnectorVersionSchema,
  UpdateDataConnectorVersionRequestSchema,
  DeletedDataConnectorObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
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

export const dataConnectorsHandler = new Hono()
  .get(
    '/data_connectors',
    describeRoute({
      summary: 'List all data connectors',
      tags: ['Data Connectors'],
      operationId: 'listDataConnectors',
      description:
        'Returns a paginated list of all data connectors for the workspace, ordered by most recently updated first. Data connectors allow workflows and AI agents to make HTTP requests to external APIs.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'data_connector',
                        id: '12345',
                        name: 'Order Status Service',
                        description: 'Fetches order status from external fulfillment API',
                        state: 'live',
                        http_method: 'post',
                        enforce_auth: true,
                        direct_fin_usage: false,
                        created_by_admin_id: '128',
                        updated_by_admin_id: '128',
                        created_at: '2025-11-15T09:30:00Z',
                        updated_at: '2026-01-20T14:22:15Z',
                        execution_results_url: '/data_connectors/12345/execution_results',
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 1,
                      next: { starting_after: 'WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ==' },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Invalid cursor': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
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
    '/data_connectors',
    describeRoute({
      summary: 'Create a data connector',
      tags: ['Data Connectors'],
      operationId: 'createDataConnector',
      description:
        'Create a new data connector. The connector is created in `draft` state. Configure its URL, headers, data inputs, and other settings, then set it to `live` when ready.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      responses: {
        '201': {
          description: 'Data connector created',
          content: {
            'application/json': {
              examples: {
                'Data connector created': {
                  value: {
                    type: 'data_connector',
                    id: '125',
                    name: 'Get Order Status',
                    description: 'Looks up order status from an external service',
                    internal_description: '',
                    state: 'draft',
                    url: 'https://api.example.com/orders/{{order_id}}/status',
                    headers: [{ name: 'Content-Type', value: '****' }],
                    http_method: 'get',
                    direct_fin_usage: true,
                    audiences: ['leads', 'visitors'],
                    execution_type: 'server_side',
                    configuration_response_type: 'test_response_type',
                    data_transformation_type: 'full_access',
                    client_function_timeout_ms: 30000,
                    data_inputs: [
                      {
                        name: 'order_id',
                        type: 'string',
                        description: 'The order ID to look up',
                        required: true,
                        default_value: '',
                      },
                    ],
                    response_fields: [],
                    object_mappings: [],
                    token_ids: [],
                    customer_authentication: true,
                    bypass_authentication: false,
                    enforce_auth: true,
                    validate_missing_attributes: true,
                    created_by_admin_id: '128',
                    updated_by_admin_id: '128',
                    created_at: '2026-03-19T11:27:36Z',
                    updated_at: '2026-03-19T11:27:36Z',
                    execution_results_url: '/data_connectors/125/execution_results',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Unpermitted property in headers': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :description',
                      },
                    ],
                  },
                },
                'Audiences is not an array': {
                  value: {
                    type: 'error.list',
                    request_id: 'f1a2b3c4-d5e6-4f70-8a9b-0c1d2e3f4a5b',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :audiences',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Missing name': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [{ code: 'parameter_not_found', message: 'Name is required' }],
                  },
                },
                'Invalid audiences': {
                  value: {
                    type: 'error.list',
                    request_id: 'c5b56f3d-8b9e-5g4f-0d2b-3e6f9g8b7c4d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid audiences. Must be a subset of: leads, users, visitors',
                      },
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
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateDataConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:id',
    describeRoute({
      summary: 'Retrieve a data connector',
      tags: ['Data Connectors'],
      operationId: 'RetrieveDataConnector',
      description:
        'You can retrieve the full detail of a single data connector by its ID.\n\nThe response includes configuration, data inputs, response fields, and object mappings.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      responses: {
        '200': {
          description: 'Data connector found',
          content: {
            'application/json': {
              examples: {
                'Data connector found': {
                  value: {
                    type: 'data_connector',
                    id: '12345',
                    name: 'Order Status Service',
                    description: 'Fetches order status from external fulfillment API',
                    state: 'live',
                    headers: [],
                    http_method: 'post',
                    direct_fin_usage: false,
                    audiences: ['users', 'leads'],
                    execution_type: 'server_side',
                    configuration_response_type: 'test_response_type',
                    data_transformation_type: 'full_access',
                    client_function_timeout_ms: 30000,
                    data_inputs: [
                      {
                        name: 'conversation_id',
                        type: 'string',
                        description: 'The Intercom conversation ID',
                        required: true,
                        default_value: '',
                      },
                    ],
                    response_fields: [
                      { path: 'status', type: 'string', example_value: 'ok', redacted: false },
                    ],
                    object_mappings: [],
                    token_ids: [],
                    customer_authentication: false,
                    bypass_authentication: false,
                    enforce_auth: true,
                    validate_missing_attributes: true,
                    created_by_admin_id: '456',
                    updated_by_admin_id: '456',
                    created_at: '2025-11-15T09:30:00Z',
                    updated_at: '2026-01-20T14:22:15Z',
                    execution_results_url: '/data_connectors/12345/execution_results',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid state_version parameter',
          content: {
            'application/json': {
              examples: {
                'Invalid state_version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid state_version. Must be one of: draft, live',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state_version: Type.Optional(
            Type.Union([Type.Literal('draft'), Type.Literal('live')], { default: 'live' }),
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
  .delete(
    '/data_connectors/:id',
    describeRoute({
      summary: 'Delete a data connector',
      tags: ['Data Connectors'],
      operationId: 'deleteDataConnector',
      description:
        'Delete an existing data connector. The connector must be in `draft` state and must not be in use by any workflows or AI agents.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      responses: {
        '200': {
          description: 'Data connector deleted',
          content: {
            'application/json': {
              examples: {
                'Data connector deleted': {
                  value: { id: '125', object: 'data_connector', deleted: true },
                },
              },
              schema: resolver(toStandardSchemaV1(DeletedDataConnectorObjectSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              examples: {
                'Data connector in use': {
                  value: {
                    type: 'error.list',
                    request_id: 'd6c78e4f-1a2b-3c4d-5e6f-7a8b9c0d1e2f',
                    errors: [
                      {
                        code: 'data_connector_in_use',
                        message:
                          'Data connector is in use by other resources and cannot be deleted',
                      },
                    ],
                  },
                },
                'Data connector not in draft': {
                  value: {
                    type: 'error.list',
                    request_id: 'e7d89f5g-2b3c-4d5e-6f7g-8a9b0c1d2e3f',
                    errors: [
                      {
                        code: 'conflict',
                        message: 'Data connector must be in draft state to be deleted',
                      },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id',
    describeRoute({
      summary: 'Update a data connector',
      tags: ['Data Connectors'],
      operationId: 'updateDataConnector',
      description:
        "Update an existing data connector. Only provided fields are changed. Set `state` to `live` or `draft` to change the connector's state.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n",
      responses: {
        '200': {
          description: 'Data connector updated',
          content: {
            'application/json': {
              examples: {
                'Data connector updated': {
                  value: {
                    type: 'data_connector',
                    id: '12345',
                    name: 'Updated Connector Name',
                    description: 'Updated description',
                    state: 'draft',
                    headers: [],
                    http_method: 'post',
                    direct_fin_usage: false,
                    audiences: ['users', 'leads'],
                    execution_type: 'server_side',
                    configuration_response_type: 'test_response_type',
                    data_transformation_type: 'full_access',
                    client_function_timeout_ms: 30000,
                    data_inputs: [
                      {
                        name: 'conversation_id',
                        type: 'string',
                        description: 'The Intercom conversation ID',
                        required: true,
                        default_value: '',
                      },
                    ],
                    response_fields: [],
                    object_mappings: [],
                    token_ids: [],
                    customer_authentication: false,
                    bypass_authentication: false,
                    enforce_auth: true,
                    validate_missing_attributes: false,
                    created_by_admin_id: '456',
                    updated_by_admin_id: '456',
                    created_at: '2025-11-15T09:30:00Z',
                    updated_at: '2026-03-24T14:22:15Z',
                    execution_results_url: '/data_connectors/12345/execution_results',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorDetailSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Unpermitted property in headers': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :description',
                      },
                    ],
                  },
                },
                'Audiences is not an array': {
                  value: {
                    type: 'error.list',
                    request_id: 'f1a2b3c4-d5e6-4f70-8a9b-0c1d2e3f4a5b',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :audiences',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b4a45e2c-7a8d-4f3e-9c1a-2d5e8f7a6b3c',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              examples: {
                'Data connector in use': {
                  value: {
                    type: 'error.list',
                    request_id: 'd6c78e4f-1a2b-3c4d-5e6f-7a8b9c0d1e2f',
                    errors: [
                      {
                        code: 'data_connector_in_use',
                        message:
                          'Data connector is in use by other resources and cannot be set to draft',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Invalid audiences': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid audiences. Must be a subset of: leads, users, visitors',
                      },
                    ],
                  },
                },
                'Invalid field value': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
                    errors: [{ code: 'parameter_invalid', message: "Http Method isn't an option" }],
                  },
                },
                'Invalid state': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Invalid state. Must be one of: draft, live',
                      },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateDataConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results',
    describeRoute({
      summary: 'List execution results for a data connector',
      tags: ['Data Connectors'],
      operationId: 'listDataConnectorExecutionResults',
      description:
        'Retrieve paginated execution logs for a specific data connector.\nResults from the last hour are returned by default. Use `start_ts` and `end_ts` to customize the time range.\n\nRequest/response bodies are excluded by default. Use `include_bodies=true` to include them. Apps owned by another workspace never receive them.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'data_connector.execution',
                        id: '99001',
                        data_connector_id: '12345',
                        success: true,
                        http_status: 200,
                        http_method: 'post',
                        request_url: 'https://api.vendor.com/webhook',
                        execution_time_ms: 150,
                        source_type: 'workflow',
                        source_id: '5001',
                        conversation_id: '8001',
                        created_at: '2026-02-10T18:15:32Z',
                      },
                      {
                        type: 'data_connector.execution',
                        id: '99000',
                        data_connector_id: '12345',
                        success: false,
                        http_method: 'post',
                        error_type: '3rd_party_error',
                        error_message: 'Connection refused',
                        source_type: 'inbox',
                        created_at: '2026-02-10T17:45:15Z',
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 2,
                      next: { starting_after: 'WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ==' },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorExecutionResultListSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Invalid error_type': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Invalid error_type. Must be one of: request_configuration_error, faraday_error, 3rd_party_error, response_mapping_error, token_refresh_error, fin_action_response_formatting_error, fin_action_identity_verification_error, email_verification_error, non_fin_standalone_action_identity_verification_error, request_validation_error, client_side_action_error, code_block_transformation_error, otp_preview_not_supported_error',
                      },
                    ],
                  },
                },
                'Invalid timestamp': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'start_ts must be a Unix timestamp (integer)',
                      },
                    ],
                  },
                },
                'Invalid cursor': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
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
      toStandardSchemaV1(Type.Object({ data_connector_id: Type.String({ examples: ['12345'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
          success: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          error_type: Type.Optional(
            Type.Union([
              Type.Literal('request_configuration_error'),
              Type.Literal('faraday_error'),
              Type.Literal('3rd_party_error'),
              Type.Literal('response_mapping_error'),
              Type.Literal('token_refresh_error'),
              Type.Literal('fin_action_response_formatting_error'),
              Type.Literal('fin_action_identity_verification_error'),
              Type.Literal('email_verification_error'),
              Type.Literal('non_fin_standalone_action_identity_verification_error'),
              Type.Literal('request_validation_error'),
              Type.Literal('client_side_action_error'),
              Type.Literal('code_block_transformation_error'),
              Type.Literal('otp_preview_not_supported_error'),
            ]),
          ),
          start_ts: Type.Optional(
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
          end_ts: Type.Optional(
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
          include_bodies: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
    '/data_connectors/:data_connector_id/execution_results/:id',
    describeRoute({
      summary: 'Retrieve an execution result',
      tags: ['Data Connectors'],
      operationId: 'showDataConnectorExecutionResult',
      description:
        'Retrieve details for a specific data connector execution result.\nIncludes the sanitised request URL, and the request/response bodies when they are available. Bodies are omitted when the request comes from a third-party app (an app owned by another workspace).\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'data_connector.execution',
                    id: '99001',
                    data_connector_id: '12345',
                    success: true,
                    http_status: 200,
                    http_method: 'post',
                    execution_time_ms: 150,
                    source_type: 'workflow',
                    source_id: '5001',
                    conversation_id: '8001',
                    created_at: '2026-02-10T18:15:32Z',
                    request_url: 'https://api.example.com/webhook',
                    request_body: '{"channel": "#alerts", "text": "Conversation updated"}',
                    response_body: '{"ok": true}',
                    raw_response_body: '{"ok": true}',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorExecutionResultSchema)),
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
                    request_id: 'test-uuid-replacement',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Execution result not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
                    ],
                  },
                },
                'Execution result not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'test-uuid-replacement',
                    errors: [
                      { code: 'execution_result_not_found', message: 'Execution result not found' },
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
          data_connector_id: Type.String({ examples: ['12345'] }),
          id: Type.String({ examples: ['99001'] }),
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
    '/data_connectors/:id/versions',
    describeRoute({
      summary: 'List versions of a data connector',
      tags: ['Data Connectors'],
      operationId: 'listDataConnectorVersions',
      description:
        "Retrieve the version history of a data connector, newest first. Each entry is a point-in-time snapshot of the connector's configuration, with the status it has today and an optional note.\n\nResults are paginated. `pages.next` is omitted on the last page. A data connector that has never been published returns an empty `data` list.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'data_connector_version',
                        status: 'live',
                        note: 'Switched to the v2 orders endpoint',
                        author: { id: 456, name: 'Alice Admin' },
                        created_at: '2026-09-14T10:02:11Z',
                        entity_version_id: 9821,
                        definition: {
                          name: 'Order Status Service',
                          description: 'Fetches order status from external fulfillment API',
                          internal_description:
                            'Fetches order status from external fulfillment API',
                          state: 'live',
                          url: 'https://api.example.com/v2/orders/{{order_id}}/status',
                          body: '',
                          headers: [{ name: 'Authorization', value: '****' }],
                          http_method: 'get',
                          direct_fin_usage: false,
                          audiences: ['users'],
                          execution_type: 'server_side',
                          configuration_response_type: 'test_response_type',
                          data_transformation_type: 'full_access',
                          client_function_name: null,
                          client_function_timeout_ms: null,
                          data_inputs: [
                            {
                              name: 'order_id',
                              type: 'string',
                              description: 'The order to look up',
                              required: true,
                              default_value: null,
                            },
                          ],
                          response_fields: [
                            {
                              path: 'status',
                              type: 'string',
                              example_value: 'shipped',
                              redacted: false,
                            },
                          ],
                          object_mappings: [],
                          token_ids: [],
                          customer_authentication: false,
                          bypass_authentication: false,
                          enforce_auth: false,
                          validate_missing_attributes: false,
                        },
                      },
                      {
                        type: 'data_connector_version',
                        status: 'previously_live',
                        note: null,
                        author: { id: 456, name: 'Alice Admin' },
                        created_at: '2026-08-02T08:40:05Z',
                        entity_version_id: 9710,
                        definition: null,
                      },
                    ],
                    pages: {
                      type: 'pages',
                      per_page: 20,
                      next: { starting_after: 'WzQ0MDksNDQwOSxudWxsXQ==' },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorVersionListSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Invalid cursor': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'client_error',
                        message:
                          'Invalid starting_after param. Please try again using a starting_after value from a paginated response',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['12345'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starting_after: Type.Optional(Type.String()),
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
    '/data_connectors/:id/versions/:version_id',
    describeRoute({
      summary: 'Retrieve a version of a data connector',
      tags: ['Data Connectors'],
      operationId: 'retrieveDataConnectorVersion',
      description:
        'Retrieve a single version of a data connector, including the connector configuration as it was at that version.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'data_connector_version',
                    status: 'live',
                    note: 'Switched to the v2 orders endpoint',
                    author: { id: 456, name: 'Alice Admin' },
                    created_at: '2026-09-14T10:02:11Z',
                    entity_version_id: 9821,
                    definition: {
                      name: 'Order Status Service',
                      description: 'Fetches order status from external fulfillment API',
                      internal_description: 'Fetches order status from external fulfillment API',
                      state: 'live',
                      url: 'https://api.example.com/v2/orders/{{order_id}}/status',
                      body: '',
                      headers: [{ name: 'Authorization', value: '****' }],
                      http_method: 'get',
                      direct_fin_usage: false,
                      audiences: ['users'],
                      execution_type: 'server_side',
                      configuration_response_type: 'test_response_type',
                      data_transformation_type: 'full_access',
                      client_function_name: null,
                      client_function_timeout_ms: null,
                      data_inputs: [
                        {
                          name: 'order_id',
                          type: 'string',
                          description: 'The order to look up',
                          required: true,
                          default_value: null,
                        },
                      ],
                      response_fields: [
                        {
                          path: 'status',
                          type: 'string',
                          example_value: 'shipped',
                          redacted: false,
                        },
                      ],
                      object_mappings: [],
                      token_ids: [],
                      customer_authentication: false,
                      bypass_authentication: false,
                      enforce_auth: false,
                      validate_missing_attributes: false,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorVersionSchema)),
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector or version not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
                    ],
                  },
                },
                'Version not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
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
          id: Type.String({ examples: ['12345'] }),
          version_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/data_connectors/:id/versions/:version_id',
    describeRoute({
      summary: 'Update the note on a data connector version',
      tags: ['Data Connectors'],
      operationId: 'updateDataConnectorVersion',
      description:
        'Update the note on a data connector version. The note is the only field that can be changed. This does not publish the version or roll the connector back to it.\n\nSend an empty string to clear the note.\n\nRequires the `read_write_data_connector_versions` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Version updated',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'data_connector_version',
                    status: 'live',
                    note: 'Switched to the v2 orders endpoint',
                    author: { id: 456, name: 'Alice Admin' },
                    created_at: '2026-09-14T10:02:11Z',
                    entity_version_id: 9821,
                    definition: {
                      name: 'Order Status Service',
                      description: 'Fetches order status from external fulfillment API',
                      internal_description: 'Fetches order status from external fulfillment API',
                      state: 'live',
                      url: 'https://api.example.com/v2/orders/{{order_id}}/status',
                      body: '',
                      headers: [{ name: 'Authorization', value: '****' }],
                      http_method: 'get',
                      direct_fin_usage: false,
                      audiences: ['users'],
                      execution_type: 'server_side',
                      configuration_response_type: 'test_response_type',
                      data_transformation_type: 'full_access',
                      client_function_name: null,
                      client_function_timeout_ms: null,
                      data_inputs: [
                        {
                          name: 'order_id',
                          type: 'string',
                          description: 'The order to look up',
                          required: true,
                          default_value: null,
                        },
                      ],
                      response_fields: [
                        {
                          path: 'status',
                          type: 'string',
                          example_value: 'shipped',
                          redacted: false,
                        },
                      ],
                      object_mappings: [],
                      token_ids: [],
                      customer_authentication: false,
                      bypass_authentication: false,
                      enforce_auth: false,
                      validate_missing_attributes: false,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(DataConnectorVersionSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameter',
          content: {
            'application/json': {
              examples: {
                'Note missing': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      { code: 'parameter_not_found', message: 'note parameter is required' },
                    ],
                  },
                },
                'Note has the wrong type': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [{ code: 'parameter_invalid', message: 'note must be a string' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Data connector or version not found',
          content: {
            'application/json': {
              examples: {
                'Data connector not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      { code: 'data_connector_not_found', message: 'Data connector not found' },
                    ],
                  },
                },
                'Version not found': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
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
          id: Type.String({ examples: ['12345'] }),
          version_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateDataConnectorVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
