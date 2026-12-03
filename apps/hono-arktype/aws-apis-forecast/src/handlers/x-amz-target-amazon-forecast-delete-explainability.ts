import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteExplainabilityRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDeleteExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteExplainability',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteExplainability'",
    }),
  ),
  sValidator('json', DeleteExplainabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
