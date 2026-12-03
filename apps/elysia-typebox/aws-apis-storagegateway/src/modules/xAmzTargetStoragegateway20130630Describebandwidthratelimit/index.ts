import { Elysia } from 'elysia'
import {
  BandwidthDownloadRateLimitSchema,
  BandwidthUploadRateLimitSchema,
  DescribeBandwidthRateLimitInputSchema,
  DescribeBandwidthRateLimitOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribebandwidthratelimitModel } from './model'

export const xAmzTargetStoragegateway20130630Describebandwidthratelimit = new Elysia()
  .model({
    BandwidthDownloadRateLimit: BandwidthDownloadRateLimitSchema,
    BandwidthUploadRateLimit: BandwidthUploadRateLimitSchema,
    DescribeBandwidthRateLimitInput: DescribeBandwidthRateLimitInputSchema,
    DescribeBandwidthRateLimitOutput: DescribeBandwidthRateLimitOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630DescribebandwidthratelimitModel.DescribeBandwidthRateLimitHeaders,
      body: 'DescribeBandwidthRateLimitInput',
      response: {
        200: 'DescribeBandwidthRateLimitOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the bandwidth rate limits of a gateway. By default, these limits are not set, which means no bandwidth rate limiting is in effect. This operation is supported only for the stored volume, cached volume, and tape gateway types. To describe bandwidth rate limits for S3 file gateways, use <a>DescribeBandwidthRateLimitSchedule</a>.</p> <p>This operation returns a value for a bandwidth rate limit only if the limit is set. If no limits are set for the gateway, then this operation returns only the gateway ARN in the response body. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>',
        operationId: 'DescribeBandwidthRateLimit',
      },
    },
  )
