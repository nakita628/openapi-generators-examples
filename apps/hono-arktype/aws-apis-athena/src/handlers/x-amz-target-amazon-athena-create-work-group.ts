import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWorkGroupInputSchema } from '../components'

export const xAmzTargetAmazonAthenaCreateWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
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
      'x-amz-target': "'AmazonAthena.CreateWorkGroup'",
    }),
  ),
  sValidator('json', CreateWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
