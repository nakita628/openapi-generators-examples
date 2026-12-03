import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeConnectorResponseSchema,
  DescribeConnectorRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceDescribeConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeConnector',
  describeRoute({
    operationId: 'DescribeConnector',
    description: "Describes the connector that's identified by the <code>ConnectorId.</code> ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeConnectorResponseSchema) } },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('TransferService.DescribeConnector'),
    }),
  ),
  validator('json', DescribeConnectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
