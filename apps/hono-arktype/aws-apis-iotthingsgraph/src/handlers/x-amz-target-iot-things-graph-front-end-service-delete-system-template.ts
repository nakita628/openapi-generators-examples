import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteSystemTemplateRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.DeleteSystemTemplate'",
    }),
  ),
  sValidator('json', DeleteSystemTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
