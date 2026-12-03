import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  DeleteUserResponseSchema,
  DeleteUserRequestSchema,
} from '../components'

export const xAmzTargetRekognitionServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteUser',
  describeRoute({
    operationId: 'DeleteUser',
    description:
      'Deletes the specified UserID within the collection. Faces that are associated with the UserID are disassociated from the UserID before deleting the specified UserID. If the specified <code>Collection</code> or <code>UserID</code> is already deleted or not found, a <code>ResourceNotFoundException</code> will be thrown. If the action is successful with a 200 response, an empty HTTP body is returned. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteUserResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '487': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': v.literal('RekognitionService.DeleteUser'),
    }),
  ),
  validator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
