import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeSimulationApplicationHandler = new Hono().post(
  '/describeSimulationApplication',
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
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The application information for the simulation application.' }),
      applicationVersion: z
        .string()
        .regex(/(\$LATEST)|[0-9]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The version of the simulation application to describe.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
