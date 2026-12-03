import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceExceptionSchema,
  DescribeAddressesResultSchema,
  DescribeAddressesRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeAddressesHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
  describeRoute({
    operationId: 'DescribeAddresses',
    description:
      'Returns a specified number of <code>ADDRESS</code> objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAddressesResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.DescribeAddresses'),
    }),
  ),
  validator('json', DescribeAddressesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
