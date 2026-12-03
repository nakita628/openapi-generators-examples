import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutRegistryCatalogDataRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServicePutRegistryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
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
      'x-amz-target': "'SpencerFrontendService.PutRegistryCatalogData'",
    }),
  ),
  sValidator('json', PutRegistryCatalogDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
