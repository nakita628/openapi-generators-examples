import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeReturnShippingLabel'),
      }),
    ),
    validator('json', DescribeReturnShippingLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
