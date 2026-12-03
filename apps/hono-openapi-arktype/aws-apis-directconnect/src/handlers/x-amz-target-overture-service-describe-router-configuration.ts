import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OvertureService.DescribeRouterConfiguration'",
    }),
  ),
  validator('json', DescribeRouterConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
