import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PhotonAdminProxyService.ExpireSession'),
    }),
  ),
  validator('json', ExpireSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
