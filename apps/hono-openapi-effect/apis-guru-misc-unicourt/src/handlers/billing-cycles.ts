import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { BillingCyclesResponseSchema, ExceptionSchema } from '../components'

export const billingCyclesHandler = new Hono().get(
  '/billingCycles',
  describeRoute({
    description: 'An endpoint to obtain information on the previous 12 billing cycles.',
    operationId: 'getBillingCycles',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  billingCycleArray: [
                    '2023-01-10to2023-02-09',
                    '2022-12-10to2022-01-09',
                    '2022-11-10to2022-12-09',
                  ],
                  object: 'BillingCyclesResponse',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(BillingCyclesResponseSchema)),
          },
        },
        description: 'OK',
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
    summary: 'Get all the previous 12 billing cycles.',
    tags: ['Usage API'],
  }),
  (c) => { throw new Error('Not implemented') },
)
