import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAdditionalAssignmentsForHITRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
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
        'x-amz-target': "'MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'",
      }),
    ),
    sValidator('json', CreateAdditionalAssignmentsForHITRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
