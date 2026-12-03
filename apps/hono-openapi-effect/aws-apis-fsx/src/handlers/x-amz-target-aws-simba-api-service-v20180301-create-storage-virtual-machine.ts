import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateStorageVirtualMachineResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ActiveDirectoryError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActiveDirectoryErrorSchema)),
            },
          },
        },
        '481': {
          description: 'BadRequest',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '482': {
          description: 'FileSystemNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileSystemNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'IncompatibleParameterError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
            },
          },
        },
        '484': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
            },
          },
        },
        '486': {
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
            'AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateStorageVirtualMachineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
