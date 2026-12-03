import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListQualificationTypesRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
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
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListQualificationTypes'",
      }),
    ),
    sValidator('json', ListQualificationTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
