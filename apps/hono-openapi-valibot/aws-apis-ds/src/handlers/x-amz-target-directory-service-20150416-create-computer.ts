import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  CreateComputerResultSchema,
  CreateComputerRequestSchema,
  AuthenticationFailedExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416CreateComputerHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateComputer',
  describeRoute({
    operationId: 'CreateComputer',
    description: 'Creates an Active Directory computer object in the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateComputerResultSchema) } },
      },
      '480': {
        description: 'AuthenticationFailedException',
        content: { 'application/json': { schema: resolver(AuthenticationFailedExceptionSchema) } },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'EntityAlreadyExistsException',
        content: { 'application/json': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
      },
      '483': {
        description: 'EntityDoesNotExistException',
        content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '485': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '486': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '487': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('DirectoryService_20150416.CreateComputer'),
    }),
  ),
  validator('json', CreateComputerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
