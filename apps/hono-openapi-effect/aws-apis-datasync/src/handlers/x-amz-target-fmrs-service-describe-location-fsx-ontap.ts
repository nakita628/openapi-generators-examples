import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationFsxOntapResponseSchema,
  DescribeLocationFsxOntapRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationFsxOntapHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
  describeRoute({
    operationId: 'DescribeLocationFsxOntap',
    description:
      "<p>Provides details about how an DataSync location for an Amazon FSx for NetApp ONTAP file system is configured.</p> <note> <p>If your location uses SMB, the <code>DescribeLocationFsxOntap</code> operation doesn't actually return a <code>Password</code>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeLocationFsxOntapResponseSchema)),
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
        'x-amz-target': Schema.Literal('FmrsService.DescribeLocationFsxOntap'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeLocationFsxOntapRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
