import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InternalServerErrorSchema, ModifyInstanceGroupsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceModifyInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
  describeRoute({
    operationId: 'ModifyInstanceGroups',
    description:
      'ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.',
    responses: {
      '200': { description: 'Success' },
      '480': {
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.ModifyInstanceGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyInstanceGroupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
