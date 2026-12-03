import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeleteRetentionPolicyResponseSchema,
  DeleteRetentionPolicyRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeleteRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
  describeRoute({
    operationId: 'DeleteRetentionPolicy',
    description: 'Deletes the specified retention policy from the specified organization.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteRetentionPolicyResponseSchema) } },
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
      'x-amz-target': "'WorkMailService.DeleteRetentionPolicy'",
    }),
  ),
  validator('json', DeleteRetentionPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
