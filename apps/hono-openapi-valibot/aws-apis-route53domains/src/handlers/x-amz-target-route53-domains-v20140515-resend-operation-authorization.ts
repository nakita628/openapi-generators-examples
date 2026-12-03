import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.ResendOperationAuthorization'),
    }),
  ),
  validator('json', ResendOperationAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
