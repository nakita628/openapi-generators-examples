import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DebitAccountHolderRequestSchema,
  DebitAccountHolderResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const debitAccountHolderHandler = new Hono().post(
  '/debitAccountHolder',
  describeRoute({
    tags: ['General'],
    summary: 'Send a direct debit request',
    description:
      "Sends a direct debit request to an account holder's bank account. If the direct debit is successful, the funds are settled in the accounts specified in the split instructions. Adyen sends the result of the direct debit in a [`DIRECT_DEBIT_INITIATED`](https://docs.adyen.com/api-explorer/#/NotificationService/latest/post/DIRECT_DEBIT_INITIATED) notification webhook.\n\n To learn more about direct debits, see [Top up accounts](https://docs.adyen.com/classic-platforms/top-up-accounts).",
    operationId: 'post-debitAccountHolder',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'debit-account-holder': {
                $ref: '#/components/examples/post-debitAccountHolder-debit-account-holder-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(DebitAccountHolderResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DebitAccountHolderResponseSchema)),
          },
        },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DebitAccountHolderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
