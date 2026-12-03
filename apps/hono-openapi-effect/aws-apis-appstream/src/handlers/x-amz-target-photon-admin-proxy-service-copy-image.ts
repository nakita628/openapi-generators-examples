import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
  CopyImageResponseSchema,
  CopyImageRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotAvailableExceptionSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCopyImageHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
  describeRoute({
    operationId: 'CopyImage',
    description:
      'Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CopyImageResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotAvailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotAvailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidAccountStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAccountStatusExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IncompatibleImageException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleImageExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.CopyImage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CopyImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
