import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  BackupListSchema,
  CreateIndexRequestSchema,
  IndexListSchema,
  CreateIndexForModelRequestSchema,
  ConfigureIndexRequestSchema,
  IndexModelSchema,
  CreateBackupRequestSchema,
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

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'List indexes',
      description: 'List all indexes in a project.',
      operationId: 'list_indexes',
      responses: {
        '200': {
          description:
            'This operation returns a list of all the indexes that you have previously created, and which are associated with the given project',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndexListSchema)),
              examples: {
                'multiple-indexes': {
                  summary: 'A list containing one serverless index and one pod-based index.',
                  value: {
                    indexes: [
                      {
                        dimension: 384,
                        host: 'semantic-search-c01b5b5.svc.us-west1-gcp.pinecone.io',
                        metric: 'cosine',
                        name: 'semantic-search',
                        spec: {
                          pod: {
                            environment: 'us-west1-gcp',
                            pod_type: 'p1.x1',
                            pods: 4,
                            replicas: 2,
                            shards: 2,
                          },
                        },
                        status: { ready: true, state: 'Ready' },
                        vector_type: 'dense',
                      },
                      {
                        dimension: 200,
                        host: 'image-search-a31f9c1.svc.us-east1-gcp.pinecone.io',
                        metric: 'dotproduct',
                        name: 'image-search',
                        spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
                        status: { ready: false, state: 'Initializing' },
                        vector_type: 'dense',
                      },
                      {
                        host: 'sparse-index-1a2b3c4d.svc.us-east1-gcp.pinecone.io',
                        metric: 'dotproduct',
                        name: 'sparse-index',
                        spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
                        status: { ready: true, state: 'Ready' },
                        vector_type: 'sparse',
                      },
                    ],
                  },
                },
                'one-index': {
                  summary: 'A list containing one serverless index.',
                  value: {
                    indexes: [
                      {
                        dimension: 1536,
                        host: 'movie-embeddings-c01b5b5.svc.us-east1-gcp.pinecone.io',
                        metric: 'cosine',
                        name: 'movie-embeddings',
                        spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
                        status: { ready: false, state: 'Initializing' },
                        vector_type: 'dense',
                      },
                    ],
                  },
                },
                'no-indexes': { summary: 'No indexes created yet.', value: { indexes: [] } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Create an index',
      description:
        'Create a Pinecone index. This is where you specify the measure of similarity, the dimension of vectors to be stored in the index, which cloud provider you would like to deploy with, and more.\n  \nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index).\n',
      operationId: 'create_index',
      responses: {
        '201': {
          description: 'The index has been successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndexModelSchema)) },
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
          description: 'Unknown cloud or region when creating a serverless index.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'serverless-spec-cloud-not-found': {
                  summary: 'Cannot create serverless index with invalid spec.',
                  value: {
                    error: {
                      code: 'NOT_FOUND',
                      message: 'Resource cloud: aws region: us-west1 not found.',
                    },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-name-already-exists': {
                  summary: 'Index name needs to be unique.',
                  value: {
                    error: { code: 'ALREADY_EXISTS', message: 'Resource already exists.' },
                    status: 409,
                  },
                },
              },
            },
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
    validator('json', toStandardSchemaV1(CreateIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Describe an index',
      description: 'Get a description of an index.',
      operationId: 'describe_index',
      responses: {
        '200': {
          description: 'Configuration information and deployment status of the index.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndexModelSchema)),
              examples: {
                'movie-recommendations-serverless': {
                  summary: 'A serverless index',
                  value: {
                    dimension: 1536,
                    host: 'movie-recommendations-c01b5b5.svc.us-east1-gcp.pinecone.io',
                    metric: 'cosine',
                    name: 'movie-recommendations',
                    spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
                    status: { ready: false, state: 'Initializing' },
                    vector_type: 'dense',
                  },
                },
                'movie-recommendations-pod': {
                  summary: 'A pod-based index',
                  value: {
                    dimension: 1536,
                    host: 'movie-recommendations-c01b5b5.svc.us-east1-gcp.pinecone.io',
                    metric: 'cosine',
                    name: 'movie-recommendations',
                    spec: {
                      pod: {
                        environment: 'us-east-1-aws',
                        metadata_config: { indexed: ['genre', 'title', 'imdb_rating'] },
                        pod_type: 'p1.x1',
                        pods: 1,
                        replicas: 1,
                        shards: 1,
                      },
                    },
                    status: { ready: false, state: 'Initializing' },
                    vector_type: 'dense',
                  },
                },
              },
            },
          },
          links: {
            UpsertVector: { operationId: 'upsert', server: { url: '$response.body#/host' } },
            UpdateVector: { operationId: 'update', server: { url: '$response.body#/host' } },
            QueryVector: { operationId: 'query', server: { url: '$response.body#/host' } },
            FetchVector: { operationId: 'fetch', server: { url: '$response.body#/host' } },
            DeleteOneVector: { operationId: 'delete1', server: { url: '$response.body#/host' } },
            DeleteVector: { operationId: 'delete', server: { url: '$response.body#/host' } },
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
          description: 'Index not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-not-found': {
                  summary: 'Index not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Index example-index not found.' },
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
    validator('param', toStandardSchemaV1(Type.Object({ index_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:index_name',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Delete an index',
      description: 'Delete an existing index.',
      operationId: 'delete_index',
      responses: {
        '202': { description: 'The request to delete the index has been accepted.' },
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
        '403': {
          description: 'Forbidden. Deletion protection enabled.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'deletion-protection': {
                  summary: 'Forbidden',
                  value: {
                    error: {
                      code: 'FORBIDDEN',
                      message:
                        'Deletion protection is enabled for this index. Disable deletion protection before retrying.',
                    },
                    status: 403,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Index not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-not-found': {
                  summary: 'Index not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Index example-index not found.' },
                    status: 404,
                  },
                },
              },
            },
          },
        },
        '412': {
          description: 'There is a pending collection created from this index.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'pending-collection': {
                  summary: 'There is a pending collection from this index.',
                  value: {
                    error: {
                      code: 'FAILED_PRECONDITION',
                      message:
                        "Unable to delete an index. There are pending collections for this index: ['test-collection']",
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
    validator('param', toStandardSchemaV1(Type.Object({ index_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:index_name',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Configure an index',
      description:
        'Configure an existing index. For serverless indexes, you can configure index deletion protection, tags, and integrated inference embedding settings for the index. For pod-based indexes, you can configure the pod size, number of replicas, tags, and index deletion protection.\n\nIt is not possible to change the pod type of a pod-based index. However, you can create a collection from a pod-based index and then [create a new pod-based index with a different pod type](http://docs.pinecone.io/guides/indexes/pods/create-a-pod-based-index#create-a-pod-index-from-a-collection) from the collection. For guidance and examples, see [Configure an index](http://docs.pinecone.io/guides/indexes/pods/manage-pod-based-indexes).',
      operationId: 'configure_index',
      responses: {
        '202': {
          description:
            'The request to configure the index has been accepted. Check the  index status to see when the change has been applied.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndexModelSchema)) },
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
          description: 'Index not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-not-found': {
                  summary: 'Index not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Index example-index not found.' },
                    status: 404,
                  },
                },
              },
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ index_name: Type.String() }))),
    validator('json', toStandardSchemaV1(ConfigureIndexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:index_name/backups',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'List backups for an index',
      description: 'List all backups for an index.',
      operationId: 'list_index_backups',
      responses: {
        '200': {
          description:
            'This operation returns a list of all the backups that you have previously created, and which are associated with the given index.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BackupListSchema)),
              examples: {
                backups: {
                  summary: 'A list containing backups.',
                  value: {
                    data: [
                      {
                        backup_id: 'bkp_123abc',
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
                        backup_id: 'bkp_789xyz',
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
                        source_index_id: 'idx_456',
                        source_index_name: 'my-index',
                        status: 'Ready',
                        tags: { environment: 'production', type: 'pre-deploy' },
                      },
                    ],
                    pagination: { next: 'dXNlcl9pZD11c2VyXzE=' },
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
          description: 'Index not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-not-found': {
                  summary: 'Index not found',
                  value: {
                    error: { code: 'NOT_FOUND', message: 'Index example-index not found.' },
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
    validator('param', toStandardSchemaV1(Type.Object({ index_name: Type.String() }))),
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
  .post(
    '/indexes/:index_name/backups',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Create a backup of an index',
      description: 'Create a backup of an index.\n',
      operationId: 'create_backup',
      responses: {
        '201': {
          description: 'The backup has been successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackupModelSchema)) },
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
          description: "You've exceed your backup quota.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Forbidden',
                  value: {
                    error: {
                      code: 'FORBIDDEN',
                      message: 'Increase your quota or upgrade to create more backups.',
                    },
                    status: 403,
                  },
                },
              },
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ index_name: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/create-for-model',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Create an index with integrated embedding',
      description:
        'Create an index with integrated embedding.\n\nWith this type of index, you provide source text, and Pinecone uses a [hosted embedding model](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) to convert the text automatically during [upsert](https://docs.pinecone.io/reference/api/2025-01/data-plane/upsert_records) and [search](https://docs.pinecone.io/reference/api/2025-01/data-plane/search_records).\n\nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index#integrated-embedding).',
      operationId: 'create_index_for_model',
      responses: {
        '201': {
          description: 'The index has successfully been created for the embedding model.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndexModelSchema)) },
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
        '404': {
          description: 'Unknown cloud or region when creating a serverless index.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'serverless-spec-cloud-not-found': {
                  summary: 'Cannot create serverless index with invalid spec.',
                  value: {
                    error: {
                      code: 'NOT_FOUND',
                      message: 'Resource cloud: aws region: us-west1 not found.',
                    },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'index-name-already-exists': {
                  summary: 'Index name needs to be unique',
                  value: {
                    error: { code: 'ALREADY_EXISTS', message: 'Resource already exists.' },
                    status: 409,
                  },
                },
              },
            },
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
    validator('json', toStandardSchemaV1(CreateIndexForModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
