import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  DisabledApiExceptionSchema,
  ResolveCustomerResultSchema,
  ResolveCustomerRequestSchema,
  InvalidTokenExceptionSchema,
  ExpiredTokenExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(ResolveCustomerResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidTokenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTokenExceptionSchema)) },
        },
      },
      '481': {
        description: 'ExpiredTokenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ExpiredTokenExceptionSchema)) },
        },
      },
      '482': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DisabledApiException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DisabledApiExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSMPMeteringService.ResolveCustomer'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ResolveCustomerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
