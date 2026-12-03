import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetGatewayGroupRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.GetGatewayGroup'),
    }),
  ),
  sValidator('json', GetGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
