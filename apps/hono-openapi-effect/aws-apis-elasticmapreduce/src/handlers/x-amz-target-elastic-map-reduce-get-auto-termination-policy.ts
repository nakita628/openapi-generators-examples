import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetAutoTerminationPolicyOutputSchema,
  GetAutoTerminationPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
  describeRoute({
    operationId: 'GetAutoTerminationPolicy',
    description: 'Returns the auto-termination policy for an Amazon EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetAutoTerminationPolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.GetAutoTerminationPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetAutoTerminationPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
