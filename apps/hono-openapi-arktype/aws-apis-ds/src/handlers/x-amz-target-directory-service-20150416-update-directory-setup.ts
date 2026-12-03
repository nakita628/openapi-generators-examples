import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  SnapshotLimitExceededExceptionSchema,
  UpdateDirectorySetupResultSchema,
  UpdateDirectorySetupRequestSchema,
  DirectoryInDesiredStateExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416UpdateDirectorySetupHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
  describeRoute({
    operationId: 'UpdateDirectorySetup',
    description: ' Updates the directory for a particular update type. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDirectorySetupResultSchema) } },
      },
      '480': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '481': {
        description: 'DirectoryInDesiredStateException',
        content: {
          'application/json': { schema: resolver(DirectoryInDesiredStateExceptionSchema) },
        },
      },
      '482': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'SnapshotLimitExceededException',
        content: { 'application/json': { schema: resolver(SnapshotLimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '485': {
        description: 'DirectoryDoesNotExistException',
        content: { 'application/json': { schema: resolver(DirectoryDoesNotExistExceptionSchema) } },
      },
      '486': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '487': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '488': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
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
      'x-amz-target': "'DirectoryService_20150416.UpdateDirectorySetup'",
    }),
  ),
  validator('json', UpdateDirectorySetupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
