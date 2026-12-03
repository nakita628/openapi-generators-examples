import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  JoinDomainOutputSchema,
  JoinDomainInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630JoinDomainHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.JoinDomain',
  describeRoute({
    operationId: 'JoinDomain',
    description:
      'Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(JoinDomainOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.JoinDomain'",
    }),
  ),
  validator('json', JoinDomainInputSchema),
  (c) => { throw new Error('Not implemented') },
)
