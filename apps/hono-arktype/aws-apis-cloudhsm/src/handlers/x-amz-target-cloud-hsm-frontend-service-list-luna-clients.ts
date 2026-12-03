import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListLunaClientsRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceListLunaClientsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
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
      'x-amz-target': "'CloudHsmFrontendService.ListLunaClients'",
    }),
  ),
  sValidator('json', ListLunaClientsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
