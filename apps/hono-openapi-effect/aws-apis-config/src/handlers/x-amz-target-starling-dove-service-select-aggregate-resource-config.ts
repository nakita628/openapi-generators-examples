import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  SelectAggregateResourceConfigResponseSchema,
  SelectAggregateResourceConfigRequestSchema,
  InvalidExpressionExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
  describeRoute({
    operationId: 'SelectAggregateResourceConfig',
    description:
      "<p>Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href=\"https://docs.aws.amazon.com/config/latest/developerguide/query-components.html\"> <b>Query Components</b> </a> section in the Config Developer Guide.</p> <note> <p>If you run an aggregation query (i.e., using <code>GROUP BY</code> or using aggregate functions such as <code>COUNT</code>; e.g., <code>SELECT resourceId, COUNT(*) WHERE resourceType = 'AWS::IAM::Role' GROUP BY resourceId</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 500.</p> <p>If you run a non-aggregation query (i.e., not using <code>GROUP BY</code> or aggregate function; e.g., <code>SELECT * WHERE resourceType = 'AWS::IAM::Role'</code>) and do not specify the <code>MaxResults</code> or the <code>Limit</code> query parameters, the default page size is set to 25.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(SelectAggregateResourceConfigResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidExpressionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExpressionExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoSuchConfigurationAggregatorException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchConfigurationAggregatorExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'InvalidLimitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.SelectAggregateResourceConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SelectAggregateResourceConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
