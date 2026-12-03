import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  CreateFlowTemplateResponseSchema,
  CreateFlowTemplateRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
  describeRoute({
    deprecated: true,
    operationId: 'CreateFlowTemplate',
    description:
      "Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFlowTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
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
      'x-amz-target': "'IotThingsGraphFrontEndService.CreateFlowTemplate'",
    }),
  ),
  validator('json', CreateFlowTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
