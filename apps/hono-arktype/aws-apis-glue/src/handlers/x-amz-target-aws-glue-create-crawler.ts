import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCrawlerRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreateCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateCrawler',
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
      'x-amz-target': "'AWSGlue.CreateCrawler'",
    }),
  ),
  sValidator('json', CreateCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
