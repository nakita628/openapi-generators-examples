import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DescribeFleetsResultSchema,
  DescribeFleetsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeFleetsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
  describeRoute({
    operationId: 'DescribeFleets',
    description:
      'Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFleetsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.DescribeFleets'),
    }),
  ),
  validator('json', DescribeFleetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
