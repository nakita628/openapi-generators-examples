import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ListVpcConnectorsResponseSchema,
  ListVpcConnectorsRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerListVpcConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListVpcConnectors',
  describeRoute({
    operationId: 'ListVpcConnectors',
    description: 'Returns a list of App Runner VPC connectors in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListVpcConnectorsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AppRunner.ListVpcConnectors'),
    }),
  ),
  validator('json', ListVpcConnectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
