import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateNetworkProfileResponseSchema,
  CreateNetworkProfileRequestSchema,
  InvalidCertificateAuthorityExceptionSchema,
  InvalidServiceLinkedRoleStateExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
  describeRoute({
    operationId: 'CreateNetworkProfile',
    description: 'Creates a network profile with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateNetworkProfileResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        description: 'InvalidServiceLinkedRoleStateException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidServiceLinkedRoleStateExceptionSchema),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.CreateNetworkProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateNetworkProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
