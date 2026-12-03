import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(ModifyEventSubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'SNSInvalidTopicFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SNSInvalidTopicFaultSchema)),
          },
        },
      },
      '483': {
        description: 'SNSNoAuthorizationFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SNSNoAuthorizationFaultSchema)),
          },
        },
      },
      '484': {
        description: 'KMSAccessDeniedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedFaultSchema)),
          },
        },
      },
      '485': {
        description: 'KMSDisabledFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSDisabledFaultSchema)),
          },
        },
      },
      '486': {
        description: 'KMSInvalidStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateFaultSchema)),
          },
        },
      },
      '487': {
        description: 'KMSNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundFaultSchema)),
          },
        },
      },
      '488': {
        description: 'KMSThrottlingFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSThrottlingFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyEventSubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyEventSubscriptionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
