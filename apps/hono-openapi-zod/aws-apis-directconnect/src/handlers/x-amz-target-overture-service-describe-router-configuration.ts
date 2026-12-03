import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeRouterConfigurationResponseSchema,
  DescribeRouterConfigurationRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeRouterConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeRouterConfiguration',
  describeRoute({
    operationId: 'DescribeRouterConfiguration',
    description: ' Details about the router. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeRouterConfigurationResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DescribeRouterConfiguration'),
    }),
  ),
  validator('json', DescribeRouterConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
