import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotifyResourceDeploymentStatusChangeInputSchema } from '../components'

export const xAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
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
        'x-amz-target': "'AwsProton20200720.NotifyResourceDeploymentStatusChange'",
      }),
    ),
    sValidator('json', NotifyResourceDeploymentStatusChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
