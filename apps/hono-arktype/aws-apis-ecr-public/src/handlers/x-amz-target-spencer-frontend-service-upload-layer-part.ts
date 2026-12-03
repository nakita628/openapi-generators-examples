import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UploadLayerPartRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceUploadLayerPartHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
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
      'x-amz-target': "'SpencerFrontendService.UploadLayerPart'",
    }),
  ),
  sValidator('json', UploadLayerPartRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
