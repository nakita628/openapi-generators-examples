import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListComplianceItemsResultSchema,
  ListComplianceItemsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
  describeRoute({
    operationId: 'ListComplianceItems',
    description:
      'For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListComplianceItemsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceTypeSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceIdSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidFilterSchema)) },
        },
      },
      '484': {
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListComplianceItems'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListComplianceItemsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
