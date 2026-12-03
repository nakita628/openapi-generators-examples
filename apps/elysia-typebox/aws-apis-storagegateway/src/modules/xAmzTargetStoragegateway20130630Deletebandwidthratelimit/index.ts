import { Elysia } from 'elysia'
import {
  BandwidthTypeSchema,
  DeleteBandwidthRateLimitInputSchema,
  DeleteBandwidthRateLimitOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletebandwidthratelimitModel } from './model'

export const xAmzTargetStoragegateway20130630Deletebandwidthratelimit = new Elysia()
  .model({
    BandwidthType: BandwidthTypeSchema,
    DeleteBandwidthRateLimitInput: DeleteBandwidthRateLimitInputSchema,
    DeleteBandwidthRateLimitOutput: DeleteBandwidthRateLimitOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DeletebandwidthratelimitModel.DeleteBandwidthRateLimitHeaders,
      body: 'DeleteBandwidthRateLimitInput',
      response: {
        200: 'DeleteBandwidthRateLimitOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types.',
        operationId: 'DeleteBandwidthRateLimit',
      },
    },
  )
