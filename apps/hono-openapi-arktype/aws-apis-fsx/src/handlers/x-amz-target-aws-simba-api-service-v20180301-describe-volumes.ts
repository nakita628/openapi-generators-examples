import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  VolumeNotFoundSchema,
  DescribeVolumesResponseSchema,
  DescribeVolumesRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeVolumesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeVolumes',
  describeRoute({
    operationId: 'DescribeVolumes',
    description:
      'Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeVolumesResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'VolumeNotFound',
        content: { 'application/json': { schema: resolver(VolumeNotFoundSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeVolumes'",
    }),
  ),
  validator('json', DescribeVolumesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
