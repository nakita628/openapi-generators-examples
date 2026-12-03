import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  DisabledApiExceptionSchema,
  ResolveCustomerResultSchema,
  ResolveCustomerRequestSchema,
  InvalidTokenExceptionSchema,
  ExpiredTokenExceptionSchema,
} from '../components'

export const xAmzTargetAwsmpMeteringServiceResolveCustomerHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
  describeRoute({
    operationId: 'ResolveCustomer',
    description:
      '<p> <code>ResolveCustomer</code> is called by a SaaS application during the registration process. When a buyer visits your website during the registration process, the buyer submits a registration token through their browser. The registration token is resolved through this API to obtain a <code>CustomerIdentifier</code> along with the <code>CustomerAWSAccountId</code> and <code>ProductCode</code>.</p> <note> <p>The API needs to called from the seller account id used to publish the SaaS application to successfully resolve the token.</p> <p>For an example of using <code>ResolveCustomer</code>, see <a href="https://docs.aws.amazon.com/marketplace/latest/userguide/saas-code-examples.html#saas-resolvecustomer-example"> ResolveCustomer code example</a> in the <i>AWS Marketplace Seller Guide</i>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResolveCustomerResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ExpiredTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExpiredTokenExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DisabledApiException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisabledApiExceptionSchema)),
          },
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
        'x-amz-target': Schema.Literal('AWSMPMeteringService.ResolveCustomer'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ResolveCustomerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
