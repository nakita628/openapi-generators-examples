import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines'),
      }),
    ),
    validator('json', DescribeStorageVirtualMachinesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
