import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationFsxLustreResponseSchema,
  DescribeLocationFsxLustreRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
  describeRoute({
    operationId: 'DescribeLocationFsxLustre',
    description:
      'Provides details about how an DataSync location for an Amazon FSx for Lustre file system is configured.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeLocationFsxLustreResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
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
        'x-amz-target': Schema.Literal('FmrsService.DescribeLocationFsxLustre'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeLocationFsxLustreRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
