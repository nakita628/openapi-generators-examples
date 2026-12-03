import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClaimDevicesByClaimCodeResponseSchema,
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ForbiddenExceptionSchema,
} from '../components'

export const claimsHandler = new Hono().put(
  '/claims/:claimCode',
  describeRoute({
    operationId: 'ClaimDevicesByClaimCode',
    description:
      'Adds device(s) to your account (i.e., claim one or more devices) if and only if you\n received a claim code with the device(s).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClaimDevicesByClaimCodeResponseSchema)),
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
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ForbiddenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ claimCode: Schema.String }))),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
