import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateApplicationResponseSchema,
  CreateApplicationRequestSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  TagsAlreadyExistExceptionSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceCreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
  describeRoute({
    operationId: 'CreateApplication',
    description: 'Adds an application that is created from a resource group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateApplicationResponseSchema) } },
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
      '484': {
        description: 'TagsAlreadyExistException',
        content: { 'application/json': { schema: resolver(TagsAlreadyExistExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('EC2WindowsBarleyService.CreateApplication'),
    }),
  ),
  validator('json', CreateApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
