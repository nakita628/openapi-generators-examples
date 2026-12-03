import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AllocateConnectionOnInterconnectRequestSchema } from '../components'

export const xAmzTargetOvertureServiceAllocateConnectionOnInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect',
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
      'x-amz-target': "'OvertureService.AllocateConnectionOnInterconnect'",
    }),
  ),
  sValidator('json', AllocateConnectionOnInterconnectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
