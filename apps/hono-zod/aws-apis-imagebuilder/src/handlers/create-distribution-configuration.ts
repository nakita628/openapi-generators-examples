import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, DistributionSchema } from '../components'

export const createDistributionConfigurationHandler = new Hono().put(
  '/CreateDistributionConfiguration',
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
      name: z
        .string()
        .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .meta({ description: 'The name of the distribution configuration.' }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The description of the distribution configuration.' })
        .exactOptional(),
      distributions: z
        .array(DistributionSchema)
        .meta({ description: 'The distributions of the distribution configuration.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags of the distribution configuration.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token of the distribution configuration.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
