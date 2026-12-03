import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeTapeRecoveryPointsOutputSchema,
  DescribeTapeRecoveryPointsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
  describeRoute({
    operationId: 'DescribeTapeRecoveryPoints',
    description:
      '<p>Returns a list of virtual tape recovery points that are available for the specified tape gateway.</p> <p>A recovery point is a point-in-time view of a virtual tape at which all the data on the virtual tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway. This operation is only supported in the tape gateway type.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeTapeRecoveryPointsOutputSchema) },
        },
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
  validator('query', v.partial(v.object({ Limit: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('StorageGateway_20130630.DescribeTapeRecoveryPoints'),
    }),
  ),
  validator('json', DescribeTapeRecoveryPointsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
