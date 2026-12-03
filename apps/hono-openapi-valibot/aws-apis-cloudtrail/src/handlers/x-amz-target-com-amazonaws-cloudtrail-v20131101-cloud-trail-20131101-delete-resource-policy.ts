import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyRequestSchema,
  ResourceARNNotValidExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
    describeRoute({
      operationId: 'DeleteResourcePolicy',
      description: ' Deletes the resource-based policy attached to the CloudTrail channel. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteResourcePolicyResponseSchema) } },
        },
        '480': {
          description: 'ResourceARNNotValidException',
          content: { 'application/json': { schema: resolver(ResourceARNNotValidExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ResourcePolicyNotFoundException',
          content: {
            'application/json': { schema: resolver(ResourcePolicyNotFoundExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceTypeNotSupportedException',
          content: {
            'application/json': { schema: resolver(ResourceTypeNotSupportedExceptionSchema) },
          },
        },
        '484': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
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
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
        ),
      }),
    ),
    validator('json', DeleteResourcePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
