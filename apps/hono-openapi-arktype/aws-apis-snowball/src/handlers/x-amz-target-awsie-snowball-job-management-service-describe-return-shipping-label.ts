import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  ConflictExceptionSchema,
  DescribeReturnShippingLabelResultSchema,
  DescribeReturnShippingLabelRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    describeRoute({
      operationId: 'DescribeReturnShippingLabel',
      description:
        'Information on the shipping label of a Snow device that is being returned to Amazon Web Services.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeReturnShippingLabelResultSchema) },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        'x-amz-target': "'AWSIESnowballJobManagementService.DescribeReturnShippingLabel'",
      }),
    ),
    validator('json', DescribeReturnShippingLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
