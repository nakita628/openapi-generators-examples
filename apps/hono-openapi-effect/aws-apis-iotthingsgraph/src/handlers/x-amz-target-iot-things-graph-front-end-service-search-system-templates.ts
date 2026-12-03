import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  SearchSystemTemplatesResponseSchema,
  SearchSystemTemplatesRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
  describeRoute({
    deprecated: true,
    operationId: 'SearchSystemTemplates',
    description:
      "Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchSystemTemplatesResponseSchema)),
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
        'x-amz-target': Schema.Literal('IotThingsGraphFrontEndService.SearchSystemTemplates'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SearchSystemTemplatesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
