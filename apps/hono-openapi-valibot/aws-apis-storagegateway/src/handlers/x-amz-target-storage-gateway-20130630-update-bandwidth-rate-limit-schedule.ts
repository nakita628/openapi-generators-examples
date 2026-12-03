import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateBandwidthRateLimitScheduleOutputSchema,
  UpdateBandwidthRateLimitScheduleInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
    describeRoute({
      operationId: 'UpdateBandwidthRateLimitSchedule',
      description:
        " Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateBandwidthRateLimitScheduleOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) },
          },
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
        'x-amz-target': v.literal('StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'),
      }),
    ),
    validator('json', UpdateBandwidthRateLimitScheduleInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
