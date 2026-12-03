import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateInterconnectRequestSchema } from '../components'

export const xAmzTargetOvertureServiceCreateInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateInterconnect',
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
      'x-amz-target': "'OvertureService.CreateInterconnect'",
    }),
  ),
  sValidator('json', CreateInterconnectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
