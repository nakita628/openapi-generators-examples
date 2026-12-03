import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  ListVolumeInitiatorsOutputSchema,
  ListVolumeInitiatorsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
  describeRoute({
    operationId: 'ListVolumeInitiators',
    description:
      'Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListVolumeInitiatorsOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.ListVolumeInitiators'",
    }),
  ),
  validator('json', ListVolumeInitiatorsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
