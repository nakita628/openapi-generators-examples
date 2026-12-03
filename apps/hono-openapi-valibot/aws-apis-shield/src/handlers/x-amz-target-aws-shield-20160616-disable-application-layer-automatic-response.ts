import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
  DisableApplicationLayerAutomaticResponseRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DisableApplicationLayerAutomaticResponseHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    describeRoute({
      operationId: 'DisableApplicationLayerAutomaticResponse',
      description:
        'Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisableApplicationLayerAutomaticResponseResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'OptimisticLockException',
          content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
        },
        '484': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSShield_20160616.DisableApplicationLayerAutomaticResponse'),
      }),
    ),
    validator('json', DisableApplicationLayerAutomaticResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
