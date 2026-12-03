import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  PreviewAgentsResponseSchema,
  PreviewAgentsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServicePreviewAgentsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.PreviewAgents',
  describeRoute({
    operationId: 'PreviewAgents',
    description:
      'Previews the agents installed on the EC2 instances that are part of the specified assessment target.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PreviewAgentsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
      '484': {
        description: 'InvalidCrossAccountRoleException',
        content: {
          'application/json': { schema: resolver(InvalidCrossAccountRoleExceptionSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'InspectorService.PreviewAgents'",
    }),
  ),
  validator('json', PreviewAgentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
