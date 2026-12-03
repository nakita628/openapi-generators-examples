import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'),
      }),
    ),
    validator('json', UpdateBandwidthRateLimitScheduleInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
