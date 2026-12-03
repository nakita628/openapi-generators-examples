import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationS3RequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationS3Handler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationS3',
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
      'x-amz-target': "'FmrsService.CreateLocationS3'",
    }),
  ),
  sValidator('json', CreateLocationS3RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
