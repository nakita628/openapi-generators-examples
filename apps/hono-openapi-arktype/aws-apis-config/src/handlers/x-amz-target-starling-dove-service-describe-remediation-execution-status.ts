import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribeRemediationExecutionStatus'",
      }),
    ),
    validator('json', DescribeRemediationExecutionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
