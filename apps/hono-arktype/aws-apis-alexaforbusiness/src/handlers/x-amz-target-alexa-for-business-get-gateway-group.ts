import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetGatewayGroupRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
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
      'x-amz-target': "'AlexaForBusiness.GetGatewayGroup'",
    }),
  ),
  sValidator('json', GetGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
