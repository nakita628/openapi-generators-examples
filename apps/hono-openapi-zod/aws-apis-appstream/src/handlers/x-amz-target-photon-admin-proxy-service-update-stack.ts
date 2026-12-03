import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
  InvalidRoleExceptionSchema,
  ResourceInUseExceptionSchema,
  UpdateStackResultSchema,
  UpdateStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
  describeRoute({
    operationId: 'UpdateStack',
    description: 'Updates the specified fields for the specified stack.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateStackResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '486': {
        description: 'IncompatibleImageException',
        content: { 'application/json': { schema: resolver(IncompatibleImageExceptionSchema) } },
      },
      '487': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '488': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.UpdateStack'),
    }),
  ),
  validator('json', UpdateStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
