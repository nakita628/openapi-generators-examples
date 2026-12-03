import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExceptionSchema,
  PacerCredentialSchema,
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  SuccessSchema,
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
              schema: resolver(toStandardSchemaV1(PacerCredentialListResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(SuccessSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Add Pacer Credential.',
      tags: ['PACER Credential API'],
    }),
    validator('json', toStandardSchemaV1(PacerCredentialRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(PacerCredentialSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({ pacerUserId: Type.String({ minLength: 6, maxLength: 40 }) }),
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
              schema: resolver(toStandardSchemaV1(SuccessSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({ pacerUserId: Type.String({ minLength: 6, maxLength: 40 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
