import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UnassignVolumeRequestSchema } from '../components'

export const xAmzTargetOpsWorks20130218UnassignVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UnassignVolume',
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
      'x-amz-target': "'OpsWorks_20130218.UnassignVolume'",
    }),
  ),
  sValidator('json', UnassignVolumeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
