import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SearchAddressBooksResponseSchema, SearchAddressBooksRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessSearchAddressBooksHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
  describeRoute({
    operationId: 'SearchAddressBooks',
    description:
      'Searches address books and lists the ones that meet a set of filter and sort criteria.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchAddressBooksResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.SearchAddressBooks'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SearchAddressBooksRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
