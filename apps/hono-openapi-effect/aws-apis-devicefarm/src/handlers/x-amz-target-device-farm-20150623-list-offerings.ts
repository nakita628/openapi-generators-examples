import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  NotEligibleExceptionSchema,
  ListOfferingsResultSchema,
  ListOfferingsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListOfferingsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListOfferings',
  describeRoute({
    operationId: 'ListOfferings',
    description:
      'Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListOfferingsResultSchema)),
          },
        },
      },
      '480': {
        description: 'ArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NotEligibleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotEligibleExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceAccountExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.ListOfferings'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListOfferingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
