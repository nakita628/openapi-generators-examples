import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationFsxWindowsResponseSchema,
  DescribeLocationFsxWindowsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
  describeRoute({
    operationId: 'DescribeLocationFsxWindows',
    description:
      'Returns metadata about an Amazon FSx for Windows File Server location, such as information about its path.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeLocationFsxWindowsResponseSchema)),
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
        'x-amz-target': Schema.Literal('FmrsService.DescribeLocationFsxWindows'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeLocationFsxWindowsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
