import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ProjectNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListTagsForProjectResultSchema,
  ListTagsForProjectRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListTagsForProjectHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
  describeRoute({
    operationId: 'ListTagsForProject',
    description: 'Gets the tags for a project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForProjectResultSchema)),
          },
        },
      },
      '480': {
        description: 'ProjectNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeStar_20170419.ListTagsForProject'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForProjectRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
