import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceContentionFaultSchema,
  DescribeAutoScalingNotificationTypesAnswerSchema,
} from '../components'

export const actionDescribeAutoScalingNotificationTypesHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingNotificationTypes',
    describeRoute({
      operationId: 'GET_DescribeAutoScalingNotificationTypes',
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeAutoScalingNotificationTypesAnswerSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceContentionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeAutoScalingNotificationTypes'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeAutoScalingNotificationTypes',
    describeRoute({
      operationId: 'POST_DescribeAutoScalingNotificationTypes',
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeAutoScalingNotificationTypesAnswerSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceContentionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeAutoScalingNotificationTypes'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
