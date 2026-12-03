import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UndeploySystemInstanceRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.UndeploySystemInstance'",
    }),
  ),
  sValidator('json', UndeploySystemInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
