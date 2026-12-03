import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  KMSThrottlingFaultSchema,
  ModifyEventSubscriptionResponseSchema,
  ModifyEventSubscriptionMessageSchema,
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

export const xAmzTargetAmazonDmSv20160101ModifyEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
  describeRoute({
    operationId: 'ModifyEventSubscription',
    description: 'Modifies an existing DMS event notification subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ModifyEventSubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
        },
      },
      '482': {
        description: 'SNSInvalidTopicFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SNSInvalidTopicFaultSchema)) },
        },
      },
      '483': {
        description: 'SNSNoAuthorizationFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SNSNoAuthorizationFaultSchema)),
          },
        },
      },
      '484': {
        description: 'KMSAccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedFaultSchema)) },
        },
      },
      '485': {
        description: 'KMSDisabledFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSDisabledFaultSchema)) },
        },
      },
      '486': {
        description: 'KMSInvalidStateFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInvalidStateFaultSchema)) },
        },
      },
      '487': {
        description: 'KMSNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSNotFoundFaultSchema)) },
        },
      },
      '488': {
        description: 'KMSThrottlingFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSThrottlingFaultSchema)) },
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.ModifyEventSubscription'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ModifyEventSubscriptionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
