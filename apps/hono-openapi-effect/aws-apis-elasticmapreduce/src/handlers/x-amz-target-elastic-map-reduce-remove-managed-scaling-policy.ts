import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RemoveManagedScalingPolicyOutputSchema,
  RemoveManagedScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
  describeRoute({
    operationId: 'RemoveManagedScalingPolicy',
    description: ' Removes a managed scaling policy from a specified EMR cluster. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveManagedScalingPolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.RemoveManagedScalingPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveManagedScalingPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
