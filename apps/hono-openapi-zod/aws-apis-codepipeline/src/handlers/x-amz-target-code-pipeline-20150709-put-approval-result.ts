import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.PutApprovalResult'),
    }),
  ),
  validator('json', PutApprovalResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
