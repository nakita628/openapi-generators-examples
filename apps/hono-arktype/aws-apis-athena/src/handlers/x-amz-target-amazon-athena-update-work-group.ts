import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateWorkGroupInputSchema } from '../components'

export const xAmzTargetAmazonAthenaUpdateWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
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
      'x-amz-target': "'AmazonAthena.UpdateWorkGroup'",
    }),
  ),
  sValidator('json', UpdateWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
