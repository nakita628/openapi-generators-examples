import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(ModifyEventSubscriptionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
        description: 'SNSInvalidTopicFault',
        content: { 'application/json': { schema: resolver(SNSInvalidTopicFaultSchema) } },
      },
      '483': {
        description: 'SNSNoAuthorizationFault',
        content: { 'application/json': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
      },
      '484': {
        description: 'KMSAccessDeniedFault',
        content: { 'application/json': { schema: resolver(KMSAccessDeniedFaultSchema) } },
      },
      '485': {
        description: 'KMSDisabledFault',
        content: { 'application/json': { schema: resolver(KMSDisabledFaultSchema) } },
      },
      '486': {
        description: 'KMSInvalidStateFault',
        content: { 'application/json': { schema: resolver(KMSInvalidStateFaultSchema) } },
      },
      '487': {
        description: 'KMSNotFoundFault',
        content: { 'application/json': { schema: resolver(KMSNotFoundFaultSchema) } },
      },
      '488': {
        description: 'KMSThrottlingFault',
        content: { 'application/json': { schema: resolver(KMSThrottlingFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.ModifyEventSubscription'),
    }),
  ),
  validator('json', ModifyEventSubscriptionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
