import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeDomainControllersResultSchema,
  DescribeDomainControllersRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DescribeDomainControllersHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
  describeRoute({
    operationId: 'DescribeDomainControllers',
    description: 'Provides information about any domain controllers in your directory.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeDomainControllersResultSchema)),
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
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.DescribeDomainControllers'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeDomainControllersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
