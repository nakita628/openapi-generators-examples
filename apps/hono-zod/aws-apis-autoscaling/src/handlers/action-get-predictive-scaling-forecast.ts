import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionGetPredictiveScalingForecastHandler = new Hono()
  .get(
    '/#Action=GetPredictiveScalingForecast',
    sValidator(
      'query',
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        PolicyName: z.string().min(1).max(255),
        StartTime: z.iso.datetime({ offset: true }),
        EndTime: z.iso.datetime({ offset: true }),
        Action: z.literal('GetPredictiveScalingForecast'),
        Version: z.literal('2011-01-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetPredictiveScalingForecast',
    sValidator(
      'query',
      z.object({
        Action: z.literal('GetPredictiveScalingForecast'),
        Version: z.literal('2011-01-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
