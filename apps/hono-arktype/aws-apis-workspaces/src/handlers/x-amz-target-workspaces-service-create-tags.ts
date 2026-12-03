import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTagsRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceCreateTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateTags',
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
      'x-amz-target': "'WorkspacesService.CreateTags'",
    }),
  ),
  sValidator('json', CreateTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
