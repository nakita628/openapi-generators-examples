import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteTagsRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteTags',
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
      'x-amz-target': "'WorkspacesService.DeleteTags'",
    }),
  ),
  sValidator('json', DeleteTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
