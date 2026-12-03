import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RemoveTagsFromResourceRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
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
      'x-amz-target': "'CloudHsmFrontendService.RemoveTagsFromResource'",
    }),
  ),
  sValidator('json', RemoveTagsFromResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
