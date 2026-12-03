import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  PutVerificationStateOnViolationResponseSchema,
} from '../components'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  describeRoute({
    operationId: 'PutVerificationStateOnViolation',
    description:
      'Set a verification state and provide a description of that verification state on a violation (detect alarm).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PutVerificationStateOnViolationResponseSchema),
            ),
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
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        violationId: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9\-]+/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      }),
    ),
  ),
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
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        verificationState: Schema.Literals([
          'FALSE_POSITIVE',
          'BENIGN_POSITIVE',
          'TRUE_POSITIVE',
          'UNKNOWN',
        ]).annotate({ description: 'The verification state of the violation.' }),
        verificationStateDescription: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[^\p{Cntrl}]*/u),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'The description of the verification state of the violation (detect alarm).',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
