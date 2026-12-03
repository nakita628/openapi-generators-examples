import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.ExpireSession'),
    }),
  ),
  validator('json', ExpireSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
