import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetAdminAccountResponseSchema,
  GetAdminAccountRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetAdminAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
  describeRoute({
    operationId: 'GetAdminAccount',
    description:
      'Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAdminAccountResponseSchema) } },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': "'AWSFMS_20180101.GetAdminAccount'",
    }),
  ),
  validator('json', GetAdminAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
