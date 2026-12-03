import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyCertificateBasedAuthPropertiesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler =
  new Hono().post(
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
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
        'x-amz-target': "'WorkspacesService.ModifyCertificateBasedAuthProperties'",
      }),
    ),
    sValidator('json', ModifyCertificateBasedAuthPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
