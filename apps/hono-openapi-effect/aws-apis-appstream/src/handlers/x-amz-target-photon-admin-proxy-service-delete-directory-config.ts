import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteDirectoryConfigResultSchema,
  DeleteDirectoryConfigRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
  describeRoute({
    operationId: 'DeleteDirectoryConfig',
    description:
      'Deletes the specified Directory Config object from AppStream 2.0. This object includes the information required to join streaming instances to an Active Directory domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteDirectoryConfigResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.DeleteDirectoryConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteDirectoryConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
