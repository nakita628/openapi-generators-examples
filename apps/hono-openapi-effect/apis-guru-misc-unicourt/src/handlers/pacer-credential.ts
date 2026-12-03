import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ExceptionSchema,
  PacerCredentialSchema,
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  SuccessSchema,
} from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    describeRoute({
      description: 'List registered PACER credentials.',
      operationId: 'getPacerCredential',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { sampleResponse: { $ref: '#/components/examples/pacerCredentialList' } },
              schema: resolver(Schema.toStandardSchemaV1(PacerCredentialListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400Response: {
                  value: {
                    code: 'UN400',
                    details: 'Invalid request. Please check the `pageNumber`',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Pacer Credential List.',
      tags: ['PACER Credential API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pacerCredential',
    describeRoute({
      description: 'Register PACER credentials with UniCourt.',
      operationId: 'addPacerCredential',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                PacerCredentialAdded: {
                  value: { message: 'Added Successfully.', object: 'Success' },
                },
                PacerCredentialUpdated: {
                  value: { message: 'Updated Successfully.', object: 'Success' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400Response: {
                  value: {
                    code: 'UN400',
                    details: 'Invalid request. Please check the `pacerUserId`.',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                sample429Response: {
                  value: {
                    code: 'UN429',
                    details: 'Update is already in progress, please try again after some time.',
                    message: 'TOO_MANY_REQUESTS',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Add Pacer Credential.',
      tags: ['PACER Credential API'],
    }),
    validator('json', Schema.toStandardSchemaV1(PacerCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCredential/:pacerUserId',
    describeRoute({
      description: 'Retrieve the PACER credentials for the specified PACER username.',
      operationId: 'getPacerCredentialById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { sampleResponse: { $ref: '#/components/examples/pacerCredential' } },
              schema: resolver(Schema.toStandardSchemaV1(PacerCredentialSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Response: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `pacerUserId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Pacer Credential for a requested pacer User Id.',
      tags: ['PACER Credential API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    describeRoute({
      description: 'De-register the PACER credentials for the specified PACER username.',
      operationId: 'removePacerCredentialById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                PacerCredentialDeleted: {
                  value: { message: 'Deleted successfully.', object: 'Success' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Response: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `pacerUserId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove Pacer credential for a specific Pacer User Id.',
      tags: ['PACER Credential API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
