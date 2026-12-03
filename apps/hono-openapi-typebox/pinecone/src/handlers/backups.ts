import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  CreateIndexFromBackupRequestSchema,
  BackupListSchema,
  CreateIndexFromBackupResponseSchema,
  BackupModelSchema,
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

export const backupsHandler = new Hono()
  .get(
    '/backups',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'List backups for all indexes in a project',
      description: 'List all backups for a project.',
      operationId: 'list_project_backups',
      responses: {
        '200': {
          description:
            'This operation returns a list of all the backups for the given index that you have previously created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BackupListSchema)),
              examples: {
                backups: {
                  summary: 'A list containing backups.',
                  value: {
                    data: [
                      {
                        backup_id: '670e8400-e29b-41d4-a716-446655440000',
                        cloud: 'aws',
                        created_at: '2024-03-15T10:30:00Z',
                        description: 'Monthly backup of production index',
                        dimension: 1536,
                        metric: 'cosine',
                        name: 'backup_2024_03_15',
                        namespace_count: 3,
                        record_count: 120000,
                        region: 'us-east-1',
                        size_bytes: 10000000,
                        source_index_id: 'idx_456',
                        source_index_name: 'my-index',
                        status: 'Ready',
                        tags: { environment: 'production', type: 'monthly' },
                      },
                      {
                        backup_id: '670e8400-e29b-41d4-a716-446655440001',
                        cloud: 'aws',
                        created_at: '2024-03-20T15:45:00Z',
                        description: 'Pre-deployment safety backup',
                        dimension: 1536,
                        metric: 'cosine',
                        name: 'backup_2024_03_20',
                        namespace_count: 4,
                        record_count: 125000,
                        region: 'us-east-1',
                        size_bytes: 10500000,
                        source_index_id: 'idx_789',
                        source_index_name: 'my-index-2',
                        status: 'Ready',
                        tags: { environment: 'production', type: 'pre-deploy' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginationToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:backup_id',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Describe a backup',
      description: 'Get a description of a backup.',
      operationId: 'describe_backup',
      responses: {
        '200': {
          description: 'Configuration information and deployment status of the backup.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BackupModelSchema)),
              examples: {
                backup: {
                  summary: 'A backup',
                  value: {
                    backup_id: '670e8400-e29b-41d4-a716-446655440000',
                    cloud: 'aws',
                    created_at: '2024-03-15T10:30:00Z',
                    description: 'Monthly backup of production index',
                    dimension: 1536,
                    metric: 'cosine',
                    name: 'backup_2024_03_15',
                    namespace_count: 3,
                    record_count: 120000,
                    region: 'us-east-1',
                    size_bytes: 10000000,
                    source_index_id: '670e8400-e29b-41d4-a716-446655440001',
                    source_index_name: 'my-index',
                    status: 'Ready',
                    tags: { environment: 'production', type: 'monthly' },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'backup-not-found': {
                  summary: 'Backup not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Backup bkp_123abc not found.' },
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backup_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:backup_id',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Delete a backup',
      description: 'Delete a backup.',
      operationId: 'delete_backup',
      responses: {
        '202': { description: 'The request to delete the backup has been accepted.' },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'backup-not-found': {
                  summary: 'Backup not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Backup bkp_123abc not found.' },
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '412': {
          description: 'There is a pending restore job created from this backup.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'pending-restore': {
                  summary: 'There is a pending restore job from this backup.',
                  value: {
                    error: {
                      code: 'FAILED_PRECONDITION',
                      message:
                        "Unable to delete backup. There are pending restore jobs for this backup: ['670e8400-e29b-41d4-a716-446655440000']",
                    },
                    status: 412,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backup_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/:backup_id/create-index',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Create an index from a backup',
      description: 'Create an index from a backup.',
      operationId: 'create_index_from_backup_operation',
      responses: {
        '202': {
          description: 'The request to create the index has been accepted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateIndexFromBackupResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request. The request body included invalid request parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-metric-validation-error': {
                  summary: 'Validation error',
                  value: {
                    error: {
                      code: 'INVALID_ARGUMENT',
                      message: 'Bad request. The request body included invalid request parameters.',
                    },
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized. Possible causes: Invalid API key.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Unauthorized',
                  value: {
                    error: { code: 'UNAUTHENTICATED', message: 'Invalid API key.' },
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '402': {
          description:
            'Payment required. Organization is on a paid plan and is delinquent on payment.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'payment-required': {
                  summary: 'Payment required',
                  value: {
                    error: {
                      code: 'PAYMENT_REQUIRED',
                      message:
                        'Request failed. Pay all past due invoices to lift restrictions on your account.',
                    },
                    status: 402,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "You've exceed your pod quota.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Forbidden',
                  value: {
                    error: {
                      code: 'FORBIDDEN',
                      message: 'Increase your quota or upgrade to create more indexes.',
                    },
                    status: 403,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Backup not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'backup-not-found': {
                  summary: 'Backup not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Backup bkp_123abc not found.' },
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Index of given name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity. The request body could not be deserialized.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'missing-field': {
                  summary: 'Unprocessable entity',
                  value: {
                    error: {
                      code: 'UNPROCESSABLE_ENTITY',
                      message:
                        'Failed to deserialize the JSON body into the target type: missing field `metric` at line 1 column 16',
                    },
                    status: 422,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'internal-server-error': {
                  summary: 'Internal server error',
                  value: {
                    error: { code: 'UNKNOWN', message: 'Internal server error' },
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backup_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateIndexFromBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
