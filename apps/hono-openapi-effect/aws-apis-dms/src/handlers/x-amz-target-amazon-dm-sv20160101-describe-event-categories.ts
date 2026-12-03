import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeEventCategoriesResponseSchema,
  DescribeEventCategoriesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEventCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
  describeRoute({
    operationId: 'DescribeEventCategories',
    description:
      'Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEventCategoriesResponseSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.DescribeEventCategories'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEventCategoriesMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
