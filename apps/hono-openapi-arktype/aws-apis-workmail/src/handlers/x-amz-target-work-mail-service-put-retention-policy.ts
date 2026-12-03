import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutRetentionPolicy'",
    }),
  ),
  validator('json', PutRetentionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
