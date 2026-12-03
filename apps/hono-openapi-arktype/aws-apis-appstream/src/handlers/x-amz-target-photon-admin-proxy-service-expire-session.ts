import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExpireSessionResultSchema, ExpireSessionRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceExpireSessionHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
  describeRoute({
    operationId: 'ExpireSession',
    description: 'Immediately stops the specified streaming session.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExpireSessionResultSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ExpireSession'",
    }),
  ),
  validator('json', ExpireSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
