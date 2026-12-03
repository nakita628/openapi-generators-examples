import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  IncompatibleParameterErrorSchema,
  StorageVirtualMachineNotFoundSchema,
  DeleteStorageVirtualMachineResponseSchema,
  DeleteStorageVirtualMachineRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine',
    describeRoute({
      operationId: 'DeleteStorageVirtualMachine',
      description:
        'Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteStorageVirtualMachineResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequest',
          content: { 'application/json': { schema: resolver(BadRequestSchema) } },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
        },
        '482': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '483': {
          description: 'StorageVirtualMachineNotFound',
          content: {
            'application/json': { schema: resolver(StorageVirtualMachineNotFoundSchema) },
          },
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
        'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine'),
      }),
    ),
    validator('json', DeleteStorageVirtualMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
