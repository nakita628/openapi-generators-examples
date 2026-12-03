import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  UnauthenticatedExceptionSchema,
  AttachLoadBalancerTlsCertificateResultSchema,
  AttachLoadBalancerTlsCertificateRequestSchema,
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

export const xAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
  describeRoute({
    operationId: 'AttachLoadBalancerTlsCertificate',
    description:
      '<p>Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>Once you create and validate your certificate, you can attach it to your load balancer. You can also use this API to rotate the certificates on your account. Use the <code>AttachLoadBalancerTlsCertificate</code> action with the non-attached certificate, and it will replace the existing one and become the attached certificate.</p> <p>The <code>AttachLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachLoadBalancerTlsCertificateResultSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '483': {
        description: 'OperationFailureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationFailureExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '485': {
        description: 'AccountSetupInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AccountSetupInProgressExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'UnauthenticatedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnauthenticatedExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('Lightsail_20161128.AttachLoadBalancerTlsCertificate'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AttachLoadBalancerTlsCertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
