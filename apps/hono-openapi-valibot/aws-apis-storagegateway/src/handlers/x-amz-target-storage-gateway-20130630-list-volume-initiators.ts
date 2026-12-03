import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.ListVolumeInitiators'),
    }),
  ),
  validator('json', ListVolumeInitiatorsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
