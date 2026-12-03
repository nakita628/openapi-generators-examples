import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DescribeWorkteamResponseSchema, DescribeWorkteamRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeWorkteam',
  describeRoute({
    operationId: 'DescribeWorkteam',
    description:
      "Gets information about a specific work team. You can see information such as the create date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN).",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeWorkteamResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeWorkteam'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeWorkteamRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
