import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeSubscribedWorkteamResponseSchema,
  DescribeSubscribedWorkteamRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeSubscribedWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSubscribedWorkteam',
  describeRoute({
    operationId: 'DescribeSubscribedWorkteam',
    description:
      'Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeSubscribedWorkteamResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeSubscribedWorkteam'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeSubscribedWorkteamRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
