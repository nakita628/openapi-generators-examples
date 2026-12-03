import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  CreateCollectionRequestSchema,
  CollectionListSchema,
  CollectionModelSchema,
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

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'List collections',
      description:
        'List all collections in a project.\nServerless indexes do not support collections.\n',
      operationId: 'list_collections',
      responses: {
        '200': {
          description: 'List all the collections in your current project.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionListSchema)),
              examples: {
                'multiple-collections': {
                  summary: 'Multiple collections with different states',
                  value: {
                    collections: [
                      {
                        dimension: 3,
                        environment: 'us-east1-gcp',
                        name: 'small-collection',
                        size: 3126700,
                        status: 'Ready',
                        vector_count: 99,
                      },
                      {
                        dimension: 3,
                        environment: 'us-east1-gcp',
                        name: 'small-collection-new',
                        size: 3126700,
                        status: 'Initializing',
                        vector_count: 99,
                      },
                      {
                        dimension: 1536,
                        environment: 'us-east1-gcp',
                        name: 'big-collection',
                        size: 160087040000000,
                        status: 'Ready',
                        vector_count: 10000000,
                      },
                    ],
                  },
                },
                'no-collections': {
                  summary: 'No collections created yet',
                  value: { collections: [] },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Create a collection',
      description:
        'Create a Pinecone collection.\n  \nServerless indexes do not support collections.\n',
      operationId: 'create_collection',
      responses: {
        '201': {
          description: 'The collection has been successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionModelSchema)) },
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
          description: "You've exceed your collections quota.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                unauthorized: {
                  summary: 'Forbidden',
                  value: {
                    error: {
                      code: 'FORBIDDEN',
                      message:
                        'Collection exceeds quota. Maximum allowed on your account is 1. Currently have 1.',
                    },
                    status: 403,
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Collection of given name already exists.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'collection-name-already-exists': {
                  summary: 'Collection name needs to be unique.',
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
    validator('json', toStandardSchemaV1(CreateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Describe a collection',
      description:
        'Get a description of a collection.\nServerless indexes do not support collections.\n',
      operationId: 'describe_collection',
      responses: {
        '200': {
          description: 'Configuration information and status of the collection.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionModelSchema)),
              examples: {
                'tiny-collection': {
                  summary: 'A small collection.',
                  value: {
                    dimension: 3,
                    environment: 'us-east1-gcp',
                    name: 'tiny-collection',
                    size: 3126700,
                    status: 'Ready',
                    vector_count: 99,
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
          description: 'Collection not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'collection-not-found': {
                  summary: 'Collection not found.',
                  value: {
                    error: {
                      code: 'NOT_FOUND',
                      message: 'Collection example-collection not found.',
                    },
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_name',
    describeRoute({
      tags: ['Manage Indexes'],
      summary: 'Delete a collection',
      description:
        'Delete an existing collection.\nServerless indexes do not support collections.\n',
      operationId: 'delete_collection',
      responses: {
        '202': { description: 'The collection has been successfully deleted.' },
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
          description: 'Collection not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'collection-not-found': {
                  summary: 'Collection not found.',
                  value: {
                    error: {
                      code: 'NOT_FOUND',
                      message: 'Collection example-collection not found.',
                    },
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
