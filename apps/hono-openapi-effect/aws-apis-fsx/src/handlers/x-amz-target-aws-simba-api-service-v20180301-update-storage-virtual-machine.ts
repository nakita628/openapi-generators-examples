import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateStorageVirtualMachineResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BadRequest',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
        '483': {
          description: 'StorageVirtualMachineNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageVirtualMachineNotFoundSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateStorageVirtualMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
