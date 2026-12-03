import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetProtocolsListResponseSchema,
  GetProtocolsListRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetProtocolsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
  describeRoute({
    operationId: 'GetProtocolsList',
    description: 'Returns information about the specified Firewall Manager protocols list.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetProtocolsListResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
      'x-amz-target': "'AWSFMS_20180101.GetProtocolsList'",
    }),
  ),
  validator('json', GetProtocolsListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
