import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DeleteComponentResponseSchema,
  DeleteComponentRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDeleteComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
  describeRoute({
    operationId: 'DeleteComponent',
    description:
      'Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteComponentResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'EC2WindowsBarleyService.DeleteComponent'",
    }),
  ),
  validator('json', DeleteComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
