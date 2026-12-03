import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateNumberOfDomainControllersResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'EntityDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DirectoryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DomainControllerLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DomainControllerLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'DirectoryService_20150416.UpdateNumberOfDomainControllers',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateNumberOfDomainControllersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
