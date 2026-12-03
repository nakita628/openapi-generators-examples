import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UpdateNumberOfDomainControllersResultSchema,
  UpdateNumberOfDomainControllersRequestSchema,
  DomainControllerLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    describeRoute({
      operationId: 'UpdateNumberOfDomainControllers',
      description:
        'Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateNumberOfDomainControllersResultSchema) },
          },
        },
        '480': {
          description: 'EntityDoesNotExistException',
          content: { 'application/json': { schema: resolver(EntityDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'DirectoryUnavailableException',
          content: {
            'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) },
          },
        },
        '482': {
          description: 'DomainControllerLimitExceededException',
          content: {
            'application/json': { schema: resolver(DomainControllerLimitExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '485': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '486': {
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
        'x-amz-target': "'DirectoryService_20150416.UpdateNumberOfDomainControllers'",
      }),
    ),
    validator('json', UpdateNumberOfDomainControllersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
