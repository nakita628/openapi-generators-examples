import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RemoveAutoTerminationPolicyOutputSchema,
  RemoveAutoTerminationPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
  describeRoute({
    operationId: 'RemoveAutoTerminationPolicy',
    description: 'Removes an auto-termination policy from an Amazon EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveAutoTerminationPolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.RemoveAutoTerminationPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveAutoTerminationPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
