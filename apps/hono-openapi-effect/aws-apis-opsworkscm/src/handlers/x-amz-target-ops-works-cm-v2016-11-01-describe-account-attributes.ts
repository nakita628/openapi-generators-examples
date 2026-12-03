import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeAccountAttributesResponseSchema,
  DescribeAccountAttributesRequestSchema,
} from '../components'

export const xAmzTargetOpsWorksCmV20161101DescribeAccountAttributesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
  describeRoute({
    operationId: 'DescribeAccountAttributes',
    description:
      '<p> Describes your OpsWorks-CM account attributes. </p> <p> This operation is synchronous. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAccountAttributesResponseSchema)),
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
        'x-amz-target': Schema.Literal('OpsWorksCM_V2016_11_01.DescribeAccountAttributes'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAccountAttributesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
