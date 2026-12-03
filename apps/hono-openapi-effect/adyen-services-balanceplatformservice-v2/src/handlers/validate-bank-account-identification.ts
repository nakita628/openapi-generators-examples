import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BankAccountIdentificationValidationRequestSchema,
  RestServiceErrorSchema,
} from '../components'

export const validateBankAccountIdentificationHandler = new Hono().post(
  '/validateBankAccountIdentification',
  describeRoute({
    tags: ['Bank account validation'],
    summary: 'Validate a bank account',
    description:
      'Validates bank account identification details. You can use this endpoint to validate bank account details before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) or [create a transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments).',
    operationId: 'post-validateBankAccountIdentification',
    responses: {
      '200': {
        description:
          'No Content - look at the actual response code for the status of the request. ',
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: {
              generic: { $ref: '#/components/examples/generic-422' },
              validateBankAccountIdentificationIban: {
                $ref: '#/components/examples/post-validateBankAccountIdentification-validateBankAccountIdentificationIban-422',
              },
              validateBankAccountIdentificationUs: {
                $ref: '#/components/examples/post-validateBankAccountIdentification-validateBankAccountIdentificationUs-422',
              },
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(BankAccountIdentificationValidationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
