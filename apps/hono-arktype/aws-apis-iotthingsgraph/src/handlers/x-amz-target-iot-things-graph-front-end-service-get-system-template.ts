import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSystemTemplateRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.GetSystemTemplate'",
    }),
  ),
  sValidator('json', GetSystemTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
