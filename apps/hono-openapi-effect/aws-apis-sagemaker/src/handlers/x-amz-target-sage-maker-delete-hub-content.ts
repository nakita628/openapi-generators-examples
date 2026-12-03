import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ResourceInUseSchema,
  DeleteHubContentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteHubContentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteHubContent',
  describeRoute({
    operationId: 'DeleteHubContent',
    description:
      '<p>Delete the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteHubContent'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteHubContentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
