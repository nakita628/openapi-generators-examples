import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  DeleteImagePermissionsResultSchema,
  DeleteImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
  describeRoute({
    operationId: 'DeleteImagePermissions',
    description:
      'Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteImagePermissionsResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotAvailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotAvailableExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.DeleteImagePermissions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteImagePermissionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
