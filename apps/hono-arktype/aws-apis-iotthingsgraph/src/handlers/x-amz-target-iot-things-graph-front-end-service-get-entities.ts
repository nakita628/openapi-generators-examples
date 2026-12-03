import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEntitiesRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.GetEntities'",
    }),
  ),
  sValidator('json', GetEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
