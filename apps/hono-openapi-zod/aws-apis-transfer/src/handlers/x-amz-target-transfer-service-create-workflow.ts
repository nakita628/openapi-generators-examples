import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceExistsExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateWorkflowResponseSchema,
  CreateWorkflowRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceCreateWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateWorkflow',
  describeRoute({
    operationId: 'CreateWorkflow',
    description:
      ' Allows you to create a workflow with specified steps and step details the workflow invokes after file transfer completes. After creating a workflow, you can associate the workflow created with any transfer servers by specifying the <code>workflow-details</code> field in <code>CreateServer</code> and <code>UpdateServer</code> operations. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorkflowResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '484': {
        description: 'ResourceExistsException',
        content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('TransferService.CreateWorkflow'),
    }),
  ),
  validator('json', CreateWorkflowRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
