import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidCertificateAuthorityExceptionSchema,
  InvalidSecretsManagerResourceExceptionSchema,
  NameInUseExceptionSchema,
  UpdateNetworkProfileResponseSchema,
  UpdateNetworkProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
  describeRoute({
    operationId: 'UpdateNetworkProfile',
    description: 'Updates a network profile by the network profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateNetworkProfileResponseSchema)),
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
        description: 'NameInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidCertificateAuthorityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCertificateAuthorityExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.UpdateNetworkProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateNetworkProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
