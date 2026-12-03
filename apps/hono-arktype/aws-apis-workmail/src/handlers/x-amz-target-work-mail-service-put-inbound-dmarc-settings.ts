import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutInboundDmarcSettingsRequestSchema } from '../components'

export const xAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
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
      'x-amz-target': "'WorkMailService.PutInboundDmarcSettings'",
    }),
  ),
  sValidator('json', PutInboundDmarcSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
