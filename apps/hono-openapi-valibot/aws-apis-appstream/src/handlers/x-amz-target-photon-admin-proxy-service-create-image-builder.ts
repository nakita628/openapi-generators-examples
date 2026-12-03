import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  InvalidRoleExceptionSchema,
  RequestLimitExceededExceptionSchema,
  CreateImageBuilderResultSchema,
  CreateImageBuilderRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
  describeRoute({
    operationId: 'CreateImageBuilder',
    description:
      '<p>Creates an image builder. An image builder is a virtual machine that is used to create an image.</p> <p>The initial state of the builder is <code>PENDING</code>. When it is ready, the state is <code>RUNNING</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateImageBuilderResultSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'RequestLimitExceededException',
        content: { 'application/json': { schema: resolver(RequestLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '483': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
      '489': {
        description: 'IncompatibleImageException',
        content: { 'application/json': { schema: resolver(IncompatibleImageExceptionSchema) } },
      },
      '490': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.CreateImageBuilder'),
    }),
  ),
  validator('json', CreateImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
