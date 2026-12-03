import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const createApplicationHandler = new Hono().post(
  '/CreateApplication',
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
      description: z
        .string()
        .regex(/^[^\x00]*$/)
        .min(0)
        .max(600)
        .meta({ description: 'Application description.' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[^\s\x00]( *[^\s\x00])*$/)
        .min(1)
        .max(256)
        .meta({ description: 'Application name.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Application tags.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
