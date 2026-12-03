import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateVolume'",
    }),
  ),
  validator('json', UpdateVolumeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
