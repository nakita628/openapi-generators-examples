import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationHdfsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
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
      'x-amz-target': "'FmrsService.CreateLocationHdfs'",
    }),
  ),
  sValidator('json', CreateLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
