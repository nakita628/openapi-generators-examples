import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeNFSFileSharesOutputSchema,
  DescribeNFSFileSharesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeNfsFileSharesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
  describeRoute({
    operationId: 'DescribeNFSFileShares',
    description:
      'Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeNFSFileSharesOutputSchema)),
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.DescribeNFSFileShares'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeNFSFileSharesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
