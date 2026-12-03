import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetProtectionStatusResponseSchema,
  GetProtectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetProtectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
  describeRoute({
    operationId: 'GetProtectionStatus',
    description:
      'If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetProtectionStatusResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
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
      '482': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSFMS_20180101.GetProtectionStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetProtectionStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
