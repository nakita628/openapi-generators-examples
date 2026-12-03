import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceUnavailableExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListProfilesResponseSchema,
  ListProfilesRequestSchema,
} from '../components'

export const xAmzTargetTransferServiceListProfilesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListProfiles',
  describeRoute({
    operationId: 'ListProfiles',
    description:
      'Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing profiles from where you left off.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListProfilesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServiceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('TransferService.ListProfiles'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListProfilesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
