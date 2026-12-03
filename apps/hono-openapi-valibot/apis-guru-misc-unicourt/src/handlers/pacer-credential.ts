import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(PacerCredentialListResponseSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [1] }),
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
              schema: resolver(SuccessSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Add Pacer Credential.',
      tags: ['PACER Credential API'],
    }),
    validator('json', PacerCredentialRequestSchema),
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
              schema: resolver(PacerCredentialSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
      v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }),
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
              schema: resolver(SuccessSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
      v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
