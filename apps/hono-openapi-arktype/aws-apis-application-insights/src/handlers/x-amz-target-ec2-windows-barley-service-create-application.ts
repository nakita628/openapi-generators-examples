import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'EC2WindowsBarleyService.CreateApplication'",
    }),
  ),
  validator('json', CreateApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
