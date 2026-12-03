import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SearchNetworkProfilesResponseSchema,
  SearchNetworkProfilesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
  describeRoute({
    operationId: 'SearchNetworkProfiles',
    description:
      'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchNetworkProfilesResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.SearchNetworkProfiles'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SearchNetworkProfilesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
