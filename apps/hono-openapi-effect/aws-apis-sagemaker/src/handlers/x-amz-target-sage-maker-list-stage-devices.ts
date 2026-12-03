import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListStageDevicesResponseSchema, ListStageDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerListStageDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStageDevices',
  describeRoute({
    operationId: 'ListStageDevices',
    description:
      'Lists devices allocated to the stage, containing detailed device information and deployment status.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListStageDevicesResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('SageMaker.ListStageDevices'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListStageDevicesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
