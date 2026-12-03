import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RemoveAutoScalingPolicyOutputSchema,
  RemoveAutoScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
  describeRoute({
    operationId: 'RemoveAutoScalingPolicy',
    description:
      'Removes an automatic scaling policy from a specified instance group within an EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveAutoScalingPolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.RemoveAutoScalingPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveAutoScalingPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
