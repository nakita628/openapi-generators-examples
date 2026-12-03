import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  DescribeReportDefinitionsResponseSchema,
  DescribeReportDefinitionsRequestSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    describeRoute({
      operationId: 'DescribeReportDefinitions',
      description: 'Lists the AWS Cost and Usage reports available to this account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeReportDefinitionsResponseSchema) },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.DescribeReportDefinitions'),
      }),
    ),
    validator('json', DescribeReportDefinitionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
