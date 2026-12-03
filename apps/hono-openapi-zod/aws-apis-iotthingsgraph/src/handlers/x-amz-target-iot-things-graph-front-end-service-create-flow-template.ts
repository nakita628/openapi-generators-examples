import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.CreateFlowTemplate'),
    }),
  ),
  validator('json', CreateFlowTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
