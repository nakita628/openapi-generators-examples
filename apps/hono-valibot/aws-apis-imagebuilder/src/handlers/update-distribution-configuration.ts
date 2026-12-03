import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DistributionSchema } from '../components'

export const updateDistributionConfigurationHandler = new Hono().put(
  '/UpdateDistributionConfiguration',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      distributionConfigurationArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The description of the distribution configuration.'),
        ),
      ),
      distributions: v.pipe(
        v.array(DistributionSchema),
        v.description('The distributions of the distribution configuration.'),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description('The idempotency token of the distribution configuration.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
