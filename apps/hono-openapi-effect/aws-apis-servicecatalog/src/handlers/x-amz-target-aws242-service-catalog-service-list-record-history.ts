import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParametersExceptionSchema,
  ListRecordHistoryOutputSchema,
  ListRecordHistoryInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListRecordHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
  describeRoute({
    operationId: 'ListRecordHistory',
    description: 'Lists the specified requests or all performed requests.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListRecordHistoryOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParametersException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParametersExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ListRecordHistory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListRecordHistoryInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
