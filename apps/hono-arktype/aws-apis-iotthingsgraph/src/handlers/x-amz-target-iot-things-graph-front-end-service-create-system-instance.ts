import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSystemInstanceRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.CreateSystemInstance'",
    }),
  ),
  sValidator('json', CreateSystemInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
