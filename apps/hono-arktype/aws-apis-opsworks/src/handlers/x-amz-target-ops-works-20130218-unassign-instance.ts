import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UnassignInstanceRequestSchema } from '../components'

export const xAmzTargetOpsWorks20130218UnassignInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UnassignInstance',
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
      'x-amz-target': "'OpsWorks_20130218.UnassignInstance'",
    }),
  ),
  sValidator('json', UnassignInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
