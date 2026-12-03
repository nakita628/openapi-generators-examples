import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  UpdateLogPatternResponseSchema,
  UpdateLogPatternRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceUpdateLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
  describeRoute({
    operationId: 'UpdateLogPattern',
    description: 'Adds a log pattern to a <code>LogPatternSet</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateLogPatternResponseSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('EC2WindowsBarleyService.UpdateLogPattern'),
    }),
  ),
  validator('json', UpdateLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
