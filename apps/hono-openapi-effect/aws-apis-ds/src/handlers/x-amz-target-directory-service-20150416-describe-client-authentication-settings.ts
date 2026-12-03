import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DescribeClientAuthenticationSettingsRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    describeRoute({
      operationId: 'DescribeClientAuthenticationSettings',
      description:
        'Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only <code>SmartCard</code> is supported. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeClientAuthenticationSettingsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DirectoryDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
          description: 'ClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
            },
          },
        },
        '485': {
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
          'x-amz-target': Schema.Literal(
            'DirectoryService_20150416.DescribeClientAuthenticationSettings',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeClientAuthenticationSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
