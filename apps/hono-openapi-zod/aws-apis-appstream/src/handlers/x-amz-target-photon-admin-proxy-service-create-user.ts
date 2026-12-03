import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateUserResultSchema,
  CreateUserRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
  describeRoute({
    operationId: 'CreateUser',
    description: 'Creates a new user in the user pool.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateUserResultSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.CreateUser'),
    }),
  ),
  validator('json', CreateUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
