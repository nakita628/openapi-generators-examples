import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  DescribeRemediationExecutionStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    describeRoute({
      operationId: 'DescribeRemediationExecutionStatus',
      description:
        'Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeRemediationExecutionStatusResponseSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchRemediationConfigurationException',
          content: {
            'application/json': { schema: resolver(NoSuchRemediationConfigurationExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeRemediationExecutionStatus'),
      }),
    ),
    validator('json', DescribeRemediationExecutionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
