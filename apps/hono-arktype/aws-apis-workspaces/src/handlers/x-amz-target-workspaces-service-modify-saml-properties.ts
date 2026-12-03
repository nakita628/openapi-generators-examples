import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifySamlPropertiesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifySamlPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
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
      'x-amz-target': "'WorkspacesService.ModifySamlProperties'",
    }),
  ),
  sValidator('json', ModifySamlPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
