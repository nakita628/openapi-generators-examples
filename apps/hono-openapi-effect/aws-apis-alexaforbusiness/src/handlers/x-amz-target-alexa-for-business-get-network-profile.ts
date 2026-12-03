import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  GetNetworkProfileResponseSchema,
  GetNetworkProfileRequestSchema,
  InvalidSecretsManagerResourceExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
  describeRoute({
    operationId: 'GetNetworkProfile',
    description: 'Gets the network profile details by the network profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetNetworkProfileResponseSchema)),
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
      '481': {
        description: 'InvalidSecretsManagerResourceException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidSecretsManagerResourceExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.GetNetworkProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetNetworkProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
