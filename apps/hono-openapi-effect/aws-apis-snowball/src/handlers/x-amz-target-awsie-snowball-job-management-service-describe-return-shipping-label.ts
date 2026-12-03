import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  ConflictExceptionSchema,
  DescribeReturnShippingLabelResultSchema,
  DescribeReturnShippingLabelRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    describeRoute({
      operationId: 'DescribeReturnShippingLabel',
      description:
        'Information on the shipping label of a Snow device that is being returned to Amazon Web Services.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeReturnShippingLabelResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeReturnShippingLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
