import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  CreateLogPatternResponseSchema,
  CreateLogPatternRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceCreateLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
  describeRoute({
    operationId: 'CreateLogPattern',
    description: 'Adds an log pattern to a <code>LogPatternSet</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLogPatternResponseSchema) } },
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
      'x-amz-target': v.literal('EC2WindowsBarleyService.CreateLogPattern'),
    }),
  ),
  validator('json', CreateLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
