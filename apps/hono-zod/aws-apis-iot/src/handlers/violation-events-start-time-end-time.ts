import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const violationEventsStartTimeEndTimeHandler = new Hono().get(
  '/violation-events#startTime&endTime',
  sValidator(
    'query',
    z.object({
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
      thingName: z.string().min(1).max(128).exactOptional(),
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
      listSuppressedAlerts: z.stringbool().exactOptional(),
      verificationState: z
        .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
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
  (c) => { throw new Error('Not implemented') },
)
