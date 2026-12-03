import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeAddress'",
    }),
  ),
  validator('json', DescribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
