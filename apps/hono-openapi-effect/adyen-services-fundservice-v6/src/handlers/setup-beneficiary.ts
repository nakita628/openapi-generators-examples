import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceErrorSchema,
  SetupBeneficiaryRequestSchema,
  SetupBeneficiaryResponseSchema,
} from '../components'

export const setupBeneficiaryHandler = new Hono().post(
  '/setupBeneficiary',
  describeRoute({
    tags: ['General'],
    summary: "Designate a beneficiary account and transfer the benefactor's current balance",
    description:
      'Defines a benefactor and a beneficiary relationship between two accounts. At the time of benefactor/beneficiary setup, the funds in the benefactor account are transferred to the beneficiary account, and any further payments to the benefactor account are automatically sent to the beneficiary account. A series of benefactor/beneficiaries may not exceed four beneficiaries and may not have a cycle in it.',
    operationId: 'post-setupBeneficiary',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SetupBeneficiaryResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SetupBeneficiaryResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(SetupBeneficiaryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
