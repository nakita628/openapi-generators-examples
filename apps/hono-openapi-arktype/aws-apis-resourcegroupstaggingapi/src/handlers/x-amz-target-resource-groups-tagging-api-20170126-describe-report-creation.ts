import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeReportCreationOutputSchema,
  DescribeReportCreationInputSchema,
  ConstraintViolationExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottledExceptionSchema,
} from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126DescribeReportCreationHandler =
  new Hono().post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    describeRoute({
      operationId: 'DescribeReportCreation',
      description:
        "<p>Describes the status of the <code>StartReportCreation</code> operation. </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeReportCreationOutputSchema) } },
        },
        '480': {
          description: 'ConstraintViolationException',
          content: { 'application/json': { schema: resolver(ConstraintViolationExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledException',
          content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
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
        'x-amz-target': "'ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'",
      }),
    ),
    validator('json', DescribeReportCreationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
