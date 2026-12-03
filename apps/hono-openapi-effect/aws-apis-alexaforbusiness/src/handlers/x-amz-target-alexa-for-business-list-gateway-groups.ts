import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListGatewayGroupsResponseSchema, ListGatewayGroupsRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessListGatewayGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
  describeRoute({
    operationId: 'ListGatewayGroups',
    description:
      'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListGatewayGroupsResponseSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.ListGatewayGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListGatewayGroupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
