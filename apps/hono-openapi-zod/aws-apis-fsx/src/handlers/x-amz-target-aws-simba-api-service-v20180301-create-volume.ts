import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateVolume'),
    }),
  ),
  validator('json', CreateVolumeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
