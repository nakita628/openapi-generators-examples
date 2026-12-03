import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociatePersonasFromEntitiesRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDisassociatePersonasFromEntitiesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities',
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
        'x-amz-target': "'AWSKendraFrontendService.DisassociatePersonasFromEntities'",
      }),
    ),
    sValidator('json', DisassociatePersonasFromEntitiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
