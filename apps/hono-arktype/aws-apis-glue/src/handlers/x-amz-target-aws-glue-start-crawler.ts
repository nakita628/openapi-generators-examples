import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartCrawlerRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartCrawler',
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
      'x-amz-target': "'AWSGlue.StartCrawler'",
    }),
  ),
  sValidator('json', StartCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
