import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EphemerisStatusSchema } from '../components'

export const ephemeridesHandler = new Hono().post(
  '/ephemerides',
  sValidator(
    'query',
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9-\/+_.=]+$/)
        .min(3)
        .max(1000)
        .exactOptional(),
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
  sValidator(
    'json',
    z.object({
      endTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        }),
      satelliteId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128)
        .meta({ description: 'The AWS Ground Station satellite ID to list ephemeris for.' }),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        }),
      statusList: z
        .array(EphemerisStatusSchema)
        .min(0)
        .max(500)
        .meta({ description: 'The list of ephemeris status to return.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
