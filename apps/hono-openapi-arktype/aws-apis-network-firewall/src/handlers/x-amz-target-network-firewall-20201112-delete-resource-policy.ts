import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyRequestSchema,
  InvalidResourcePolicyExceptionSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
  describeRoute({
    operationId: 'DeleteResourcePolicy',
    description:
      'Deletes a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InvalidResourcePolicyException',
        content: { 'application/json': { schema: resolver(InvalidResourcePolicyExceptionSchema) } },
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
      'x-amz-target': "'NetworkFirewall_20201112.DeleteResourcePolicy'",
    }),
  ),
  validator('json', DeleteResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
