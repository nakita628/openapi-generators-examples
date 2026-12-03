import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeFileSystemAssociationsOutputSchema,
  DescribeFileSystemAssociationsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    describeRoute({
      operationId: 'DescribeFileSystemAssociations',
      description:
        'Gets the file system association information. This operation is only supported for FSx File Gateways.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeFileSystemAssociationsOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidGatewayRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
          'x-amz-target': Schema.Literal('StorageGateway_20130630.DescribeFileSystemAssociations'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeFileSystemAssociationsInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
