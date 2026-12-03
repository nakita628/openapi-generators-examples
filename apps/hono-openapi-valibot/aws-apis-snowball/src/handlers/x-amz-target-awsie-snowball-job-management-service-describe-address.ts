import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceExceptionSchema,
  DescribeAddressResultSchema,
  DescribeAddressRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
  describeRoute({
    operationId: 'DescribeAddress',
    description:
      'Takes an <code>AddressId</code> and returns specific details about that address in the form of an <code>Address</code> object.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAddressResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeAddress'),
    }),
  ),
  validator('json', DescribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
