import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  ListTagsForResourceResultSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      '<p>Returns a list of the tags assigned to the specified resource.</p> <p>For information about the ID format for each supported resource type, see <a>AddTagsToResource</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceTypeSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceIdSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
