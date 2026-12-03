import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeReturnShippingLabel'),
      }),
    ),
    validator('json', DescribeReturnShippingLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
