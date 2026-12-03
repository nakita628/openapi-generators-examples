import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  IncompatibleParameterErrorSchema,
  VolumeNotFoundSchema,
  MissingVolumeConfigurationSchema,
  UpdateVolumeResponseSchema,
  UpdateVolumeRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateVolume',
  describeRoute({
    operationId: 'UpdateVolume',
    description:
      'Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateVolumeResponseSchema) } },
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
        description: 'MissingVolumeConfiguration',
        content: { 'application/json': { schema: resolver(MissingVolumeConfigurationSchema) } },
      },
      '484': {
        description: 'VolumeNotFound',
        content: { 'application/json': { schema: resolver(VolumeNotFoundSchema) } },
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
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateVolume'),
    }),
  ),
  validator('json', UpdateVolumeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
