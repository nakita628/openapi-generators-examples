import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  ActiveDirectoryErrorSchema,
  CreateStorageVirtualMachineResponseSchema,
  CreateStorageVirtualMachineRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine',
    describeRoute({
      operationId: 'CreateStorageVirtualMachine',
      description:
        'Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateStorageVirtualMachineResponseSchema) },
          },
        },
        '480': {
          description: 'ActiveDirectoryError',
          content: { 'application/json': { schema: resolver(ActiveDirectoryErrorSchema) } },
        },
        '481': {
          description: 'BadRequest',
          content: { 'application/json': { schema: resolver(BadRequestSchema) } },
        },
        '482': {
          description: 'FileSystemNotFound',
          content: { 'application/json': { schema: resolver(FileSystemNotFoundSchema) } },
        },
        '483': {
          description: 'IncompatibleParameterError',
          content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
        },
        '484': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '485': {
          description: 'ServiceLimitExceeded',
          content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
        },
        '486': {
          description: 'UnsupportedOperation',
          content: { 'application/json': { schema: resolver(UnsupportedOperationSchema) } },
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
        'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine'),
      }),
    ),
    validator('json', CreateStorageVirtualMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
