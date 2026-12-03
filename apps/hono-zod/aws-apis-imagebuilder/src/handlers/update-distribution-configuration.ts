import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DistributionSchema } from '../components'

export const updateDistributionConfigurationHandler = new Hono().put(
  '/UpdateDistributionConfiguration',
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
      distributionConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
        }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The description of the distribution configuration.' })
        .exactOptional(),
      distributions: z
        .array(DistributionSchema)
        .meta({ description: 'The distributions of the distribution configuration.' }),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token of the distribution configuration.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
