import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdatePrimaryRegionRequestSchema } from '../components'

export const xAmzTargetTrentServiceUpdatePrimaryRegionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdatePrimaryRegion',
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
      'x-amz-target': "'TrentService.UpdatePrimaryRegion'",
    }),
  ),
  sValidator('json', UpdatePrimaryRegionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
