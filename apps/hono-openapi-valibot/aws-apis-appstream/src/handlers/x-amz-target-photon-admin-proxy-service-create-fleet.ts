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
  CreateFleetResultSchema,
  CreateFleetRequestSchema,
  RequestLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
  describeRoute({
    operationId: 'CreateFleet',
    description:
      'Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFleetResultSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'RequestLimitExceededException',
        content: { 'application/json': { schema: resolver(RequestLimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.CreateFleet'),
    }),
  ),
  validator('json', CreateFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
