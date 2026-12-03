import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  ActionNotFoundExceptionSchema,
  PutApprovalResultOutputSchema,
  PutApprovalResultInputSchema,
  InvalidApprovalTokenExceptionSchema,
  ApprovalAlreadyCompletedExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutApprovalResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
  describeRoute({
    operationId: 'PutApprovalResult',
    description:
      'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutApprovalResultOutputSchema) } },
      },
      '480': {
        description: 'InvalidApprovalTokenException',
        content: { 'application/json': { schema: resolver(InvalidApprovalTokenExceptionSchema) } },
      },
      '481': {
        description: 'ApprovalAlreadyCompletedException',
        content: {
          'application/json': { schema: resolver(ApprovalAlreadyCompletedExceptionSchema) },
        },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'StageNotFoundException',
        content: { 'application/json': { schema: resolver(StageNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ActionNotFoundException',
        content: { 'application/json': { schema: resolver(ActionNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.PutApprovalResult'",
    }),
  ),
  validator('json', PutApprovalResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
