import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  LimitExceededExceptionSchema,
  PutRetentionPolicyResponseSchema,
  PutRetentionPolicyRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServicePutRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
  describeRoute({
    operationId: 'PutRetentionPolicy',
    description: 'Puts a retention policy to the specified organization.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutRetentionPolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.PutRetentionPolicy'),
    }),
  ),
  validator('json', PutRetentionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
