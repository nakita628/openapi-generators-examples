import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.ResendOperationAuthorization'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ResendOperationAuthorizationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
