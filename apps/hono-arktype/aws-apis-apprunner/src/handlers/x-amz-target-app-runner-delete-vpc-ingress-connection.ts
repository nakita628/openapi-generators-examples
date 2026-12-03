import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteVpcIngressConnectionRequestSchema } from '../components'

export const xAmzTargetAppRunnerDeleteVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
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
      'x-amz-target': "'AppRunner.DeleteVpcIngressConnection'",
    }),
  ),
  sValidator('json', DeleteVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
