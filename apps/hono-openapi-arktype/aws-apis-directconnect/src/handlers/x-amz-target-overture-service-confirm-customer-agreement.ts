import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConfirmCustomerAgreementResponseSchema,
  ConfirmCustomerAgreementRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceConfirmCustomerAgreementHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmCustomerAgreement',
  describeRoute({
    operationId: 'ConfirmCustomerAgreement',
    description:
      ' The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ConfirmCustomerAgreementResponseSchema) },
        },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OvertureService.ConfirmCustomerAgreement'",
    }),
  ),
  validator('json', ConfirmCustomerAgreementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
