import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
  PutPermissionsBoundaryToPermissionSetRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServicePutPermissionsBoundaryToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    describeRoute({
      operationId: 'PutPermissionsBoundaryToPermissionSet',
      description:
        'Attaches an AWS managed or customer managed policy to the specified <a>PermissionSet</a> as a permissions boundary.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutPermissionsBoundaryToPermissionSetResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        'x-amz-target': "'SWBExternalService.PutPermissionsBoundaryToPermissionSet'",
      }),
    ),
    validator('json', PutPermissionsBoundaryToPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
