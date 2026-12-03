import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ListSmartHomeAppliancesResponseSchema,
  ListSmartHomeAppliancesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
  describeRoute({
    operationId: 'ListSmartHomeAppliances',
    description: 'Lists all of the smart home appliances associated with a room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListSmartHomeAppliancesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.ListSmartHomeAppliances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListSmartHomeAppliancesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
