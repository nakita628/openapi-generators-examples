import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  IncompatibleParameterErrorSchema,
  StorageVirtualMachineNotFoundSchema,
  UpdateStorageVirtualMachineResponseSchema,
  UpdateStorageVirtualMachineRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateStorageVirtualMachineHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine',
    describeRoute({
      operationId: 'UpdateStorageVirtualMachine',
      description: 'Updates an Amazon FSx for ONTAP storage virtual machine (SVM).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateStorageVirtualMachineResponseSchema) },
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
        '484': {
          description: 'UnsupportedOperation',
          content: { 'application/json': { schema: resolver(UnsupportedOperationSchema) } },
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
        'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine'",
      }),
    ),
    validator('json', UpdateStorageVirtualMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
