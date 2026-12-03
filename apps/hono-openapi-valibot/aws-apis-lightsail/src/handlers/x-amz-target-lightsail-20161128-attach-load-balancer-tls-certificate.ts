import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(AttachLoadBalancerTlsCertificateResultSchema) },
        },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OperationFailureException',
        content: { 'application/json': { schema: resolver(OperationFailureExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'AccountSetupInProgressException',
        content: {
          'application/json': { schema: resolver(AccountSetupInProgressExceptionSchema) },
        },
      },
      '486': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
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
      'x-amz-target': v.literal('Lightsail_20161128.AttachLoadBalancerTlsCertificate'),
    }),
  ),
  validator('json', AttachLoadBalancerTlsCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
