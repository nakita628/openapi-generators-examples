import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddInstanceGroupsOutputSchema,
  AddInstanceGroupsInputSchema,
  InternalServerErrorSchema,
} from '../components'

export const xAmzTargetElasticMapReduceAddInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
  describeRoute({
    operationId: 'AddInstanceGroups',
    description: 'Adds one or more instance groups to a running cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AddInstanceGroupsOutputSchema)),
          },
        },
      },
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.AddInstanceGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddInstanceGroupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
