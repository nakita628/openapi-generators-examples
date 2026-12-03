import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  InterconnectsSchema,
  DescribeInterconnectsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeInterconnectsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeInterconnects',
  describeRoute({
    operationId: 'DescribeInterconnects',
    description:
      'Lists the interconnects owned by the Amazon Web Services account or only the specified interconnect.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InterconnectsSchema)) },
        },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectConnectServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectConnectClientExceptionSchema)),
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
        'x-amz-target': Schema.Literal('OvertureService.DescribeInterconnects'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeInterconnectsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
