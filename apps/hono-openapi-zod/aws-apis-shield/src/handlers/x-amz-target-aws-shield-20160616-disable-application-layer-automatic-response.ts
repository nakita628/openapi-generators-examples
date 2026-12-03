import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSShield_20160616.DisableApplicationLayerAutomaticResponse'),
      }),
    ),
    validator('json', DisableApplicationLayerAutomaticResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
