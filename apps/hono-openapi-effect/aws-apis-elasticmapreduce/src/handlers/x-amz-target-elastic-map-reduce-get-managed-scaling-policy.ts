import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetManagedScalingPolicyOutputSchema,
  GetManagedScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
  describeRoute({
    operationId: 'GetManagedScalingPolicy',
    description: 'Fetches the attached managed scaling policy for an Amazon EMR cluster. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetManagedScalingPolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.GetManagedScalingPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetManagedScalingPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
