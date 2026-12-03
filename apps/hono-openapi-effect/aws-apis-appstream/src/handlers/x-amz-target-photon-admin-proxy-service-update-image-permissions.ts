import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  UpdateImagePermissionsResultSchema,
  UpdateImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
  describeRoute({
    operationId: 'UpdateImagePermissions',
    description: 'Adds or updates permissions for the specified private image. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateImagePermissionsResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotAvailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotAvailableExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.UpdateImagePermissions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateImagePermissionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
