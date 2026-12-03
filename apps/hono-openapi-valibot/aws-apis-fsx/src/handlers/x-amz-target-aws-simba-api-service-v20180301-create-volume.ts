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
  CreateVolumeResponseSchema,
  CreateVolumeRequestSchema,
  MissingVolumeConfigurationSchema,
  StorageVirtualMachineNotFoundSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolume',
  describeRoute({
    operationId: 'CreateVolume',
    description: 'Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateVolumeResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'FileSystemNotFound',
        content: { 'application/json': { schema: resolver(FileSystemNotFoundSchema) } },
      },
      '482': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '484': {
        description: 'MissingVolumeConfiguration',
        content: { 'application/json': { schema: resolver(MissingVolumeConfigurationSchema) } },
      },
      '485': {
        description: 'ServiceLimitExceeded',
        content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
      },
      '486': {
        description: 'StorageVirtualMachineNotFound',
        content: { 'application/json': { schema: resolver(StorageVirtualMachineNotFoundSchema) } },
      },
      '487': {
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
      'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.CreateVolume'),
    }),
  ),
  validator('json', CreateVolumeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
