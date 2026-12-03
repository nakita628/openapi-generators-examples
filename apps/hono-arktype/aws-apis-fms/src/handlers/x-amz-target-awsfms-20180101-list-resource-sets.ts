import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListResourceSetsRequestSchema } from '../components'

export const xAmzTargetAwsfms20180101ListResourceSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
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
      'x-amz-target': "'AWSFMS_20180101.ListResourceSets'",
    }),
  ),
  sValidator('json', ListResourceSetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
