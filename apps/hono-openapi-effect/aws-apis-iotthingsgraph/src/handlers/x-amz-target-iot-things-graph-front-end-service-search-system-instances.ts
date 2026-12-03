import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  SearchSystemInstancesResponseSchema,
  SearchSystemInstancesRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
  describeRoute({
    deprecated: true,
    operationId: 'SearchSystemInstances',
    description: "Searches for system instances in the user's account.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchSystemInstancesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('IotThingsGraphFrontEndService.SearchSystemInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SearchSystemInstancesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
