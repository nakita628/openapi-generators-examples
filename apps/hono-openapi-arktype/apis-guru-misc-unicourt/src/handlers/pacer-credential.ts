import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
