import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  ResumeWorkflowRunResponseSchema,
  ResumeWorkflowRunRequestSchema,
  ConcurrentRunsExceededExceptionSchema,
  IllegalWorkflowStateExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueResumeWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
  describeRoute({
    operationId: 'ResumeWorkflowRun',
    description:
      'Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ResumeWorkflowRunResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentRunsExceededException',
        content: {
          'application/json': { schema: resolver(ConcurrentRunsExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'IllegalWorkflowStateException',
        content: { 'application/json': { schema: resolver(IllegalWorkflowStateExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSGlue.ResumeWorkflowRun'),
    }),
  ),
  validator('json', ResumeWorkflowRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
