import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ResendOperationAuthorization'",
    }),
  ),
  validator('json', ResendOperationAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
