import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  GetRegistryCatalogDataResponseSchema,
  GetRegistryCatalogDataRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceGetRegistryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
  describeRoute({
    operationId: 'GetRegistryCatalogData',
    description: 'Retrieves catalog metadata for a public registry.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetRegistryCatalogDataResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnsupportedCommandException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedCommandExceptionSchema)),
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
        'x-amz-target': Schema.Literal('SpencerFrontendService.GetRegistryCatalogData'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetRegistryCatalogDataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
