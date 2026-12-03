import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine'",
      }),
    ),
    validator('json', DeleteStorageVirtualMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
