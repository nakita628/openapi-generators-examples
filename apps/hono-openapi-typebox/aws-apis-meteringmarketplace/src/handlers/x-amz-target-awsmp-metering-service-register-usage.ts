import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceErrorExceptionSchema,
  InvalidProductCodeExceptionSchema,
  ThrottlingExceptionSchema,
  DisabledApiExceptionSchema,
  CustomerNotEntitledExceptionSchema,
  RegisterUsageResultSchema,
  RegisterUsageRequestSchema,
  InvalidRegionExceptionSchema,
  InvalidPublicKeyVersionExceptionSchema,
  PlatformNotSupportedExceptionSchema,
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

export const xAmzTargetAwsmpMeteringServiceRegisterUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
  describeRoute({
    operationId: 'RegisterUsage',
    description:
      "<p>Paid container software products sold through AWS Marketplace must integrate with the AWS Marketplace Metering Service and call the <code>RegisterUsage</code> operation for software entitlement and metering. Free and BYOL products for Amazon ECS or Amazon EKS aren't required to call <code>RegisterUsage</code>, but you may choose to do so if you would like to receive usage data in your seller reports. The sections below explain the behavior of <code>RegisterUsage</code>. <code>RegisterUsage</code> performs two primary functions: metering and entitlement.</p> <ul> <li> <p> <i>Entitlement</i>: <code>RegisterUsage</code> allows you to verify that the customer running your paid software is subscribed to your product on AWS Marketplace, enabling you to guard against unauthorized use. Your container image that integrates with <code>RegisterUsage</code> is only required to guard against unauthorized use at container startup, as such a <code>CustomerNotSubscribedException</code> or <code>PlatformNotSupportedException</code> will only be thrown on the initial call to <code>RegisterUsage</code>. Subsequent calls from the same Amazon ECS task instance (e.g. task-id) or Amazon EKS pod will not throw a <code>CustomerNotSubscribedException</code>, even if the customer unsubscribes while the Amazon ECS task or Amazon EKS pod is still running.</p> </li> <li> <p> <i>Metering</i>: <code>RegisterUsage</code> meters software use per ECS task, per hour, or per pod for Amazon EKS with usage prorated to the second. A minimum of 1 minute of usage applies to tasks that are short lived. For example, if a customer has a 10 node Amazon ECS or Amazon EKS cluster and a service configured as a Daemon Set, then Amazon ECS or Amazon EKS will launch a task on all 10 cluster nodes and the customer will be charged: (10 * hourly_rate). Metering for software use is automatically handled by the AWS Marketplace Metering Control Plane -- your software is not required to perform any metering specific actions, other than call <code>RegisterUsage</code> once for metering of software use to commence. The AWS Marketplace Metering Control Plane will also continue to bill customers for running ECS tasks and Amazon EKS pods, regardless of the customers subscription state, removing the need for your software to perform entitlement checks at runtime.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RegisterUsageResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidProductCodeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidProductCodeExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRegionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRegionExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPublicKeyVersionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPublicKeyVersionExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PlatformNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PlatformNotSupportedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CustomerNotEntitledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomerNotEntitledExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '486': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '487': {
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
        'x-amz-target': Type.Literal('AWSMPMeteringService.RegisterUsage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RegisterUsageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
