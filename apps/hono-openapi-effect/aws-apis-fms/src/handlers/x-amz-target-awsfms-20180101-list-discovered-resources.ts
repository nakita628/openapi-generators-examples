import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  InternalErrorExceptionSchema,
  ListDiscoveredResourcesResponseSchema,
  ListDiscoveredResourcesRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
  describeRoute({
    operationId: 'ListDiscoveredResources',
    description:
      "Returns an array of resources in the organization's accounts that are available to be associated with a resource set.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListDiscoveredResourcesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSFMS_20180101.ListDiscoveredResources'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListDiscoveredResourcesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
