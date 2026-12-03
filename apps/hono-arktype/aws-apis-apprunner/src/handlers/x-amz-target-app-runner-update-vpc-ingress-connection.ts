import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateVpcIngressConnectionRequestSchema } from '../components'

export const xAmzTargetAppRunnerUpdateVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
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
      'x-amz-target': "'AppRunner.UpdateVpcIngressConnection'",
    }),
  ),
  sValidator('json', UpdateVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
