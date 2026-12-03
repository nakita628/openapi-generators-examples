import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  RemoveTagsFromResourceResultSchema,
  RemoveTagsFromResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmRemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
  describeRoute({
    operationId: 'RemoveTagsFromResource',
    description: 'Removes tag keys from the specified resource.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveTagsFromResourceResultSchema)),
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
      '483': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.RemoveTagsFromResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveTagsFromResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
