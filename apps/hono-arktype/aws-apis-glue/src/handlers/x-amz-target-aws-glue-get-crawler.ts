import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCrawlerRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawler',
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
      'x-amz-target': "'AWSGlue.GetCrawler'",
    }),
  ),
  sValidator('json', GetCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
