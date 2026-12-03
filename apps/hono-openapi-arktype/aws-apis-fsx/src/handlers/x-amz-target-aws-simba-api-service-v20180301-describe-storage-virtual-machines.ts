import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  StorageVirtualMachineNotFoundSchema,
  DescribeStorageVirtualMachinesResponseSchema,
  DescribeStorageVirtualMachinesRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeStorageVirtualMachinesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines',
    describeRoute({
      operationId: 'DescribeStorageVirtualMachines',
      description:
        'Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeStorageVirtualMachinesResponseSchema) },
          },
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
          description: 'StorageVirtualMachineNotFound',
          content: {
            'application/json': { schema: resolver(StorageVirtualMachineNotFoundSchema) },
          },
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
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines'",
      }),
    ),
    validator('json', DescribeStorageVirtualMachinesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
