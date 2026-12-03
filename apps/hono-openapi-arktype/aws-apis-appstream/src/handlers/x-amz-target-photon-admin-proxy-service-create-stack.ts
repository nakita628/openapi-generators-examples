import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  InvalidRoleExceptionSchema,
  CreateStackResultSchema,
  CreateStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
  describeRoute({
    operationId: 'CreateStack',
    description:
      'Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateStackResultSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '483': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': "'PhotonAdminProxyService.CreateStack'",
    }),
  ),
  validator('json', CreateStackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
