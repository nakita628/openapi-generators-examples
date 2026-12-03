import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InvalidInputSchema, ResendOperationAuthorizationRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
  describeRoute({
    operationId: 'ResendOperationAuthorization',
    description: ' Resend the form of authorization email for this operation. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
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
      'x-amz-target': z.literal('Route53Domains_v20140515.ResendOperationAuthorization'),
    }),
  ),
  validator('json', ResendOperationAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
