import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListHITsForQualificationTypeRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListHiTsForQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListHITsForQualificationType'",
      }),
    ),
    sValidator('json', ListHITsForQualificationTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
