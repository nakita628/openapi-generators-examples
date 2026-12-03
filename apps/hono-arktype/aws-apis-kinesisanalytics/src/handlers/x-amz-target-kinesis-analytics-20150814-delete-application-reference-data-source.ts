import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteApplicationReferenceDataSourceRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource',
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
        'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'",
      }),
    ),
    sValidator('json', DeleteApplicationReferenceDataSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
