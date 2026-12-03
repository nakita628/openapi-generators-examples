import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateEntityToThingRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.AssociateEntityToThing'",
    }),
  ),
  sValidator('json', AssociateEntityToThingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
