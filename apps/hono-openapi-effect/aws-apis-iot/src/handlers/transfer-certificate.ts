import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  CertificateStateExceptionSchema,
  TransferCertificateResponseSchema,
  TransferConflictExceptionSchema,
} from '../components'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  describeRoute({
    operationId: 'TransferCertificate',
    description:
      '<p>Transfers the specified certificate to the specified Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TransferCertificate</a> action.</p> <p>You can cancel the transfer until it is acknowledged by the recipient.</p> <p>No notification is sent to the transfer destination\'s account. It is up to the caller to notify the transfer target.</p> <p>The certificate being transferred must not be in the ACTIVE state. You can use the <a>UpdateCertificate</a> action to deactivate it.</p> <p>The certificate must not have any policies attached to it. You can use the <a>DetachPolicy</a> action to detach them.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransferCertificateResponseSchema)),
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
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CertificateStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CertificateStateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TransferConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransferConflictExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnauthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '487': {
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
        certificateId: Schema.String.check(
          Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
          Schema.makeFilter((input) => [...input].length === 64, {
            expected: 'a string of 64 characters',
          }),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        targetAwsAccount: Schema.String.check(
          Schema.isPattern(/[0-9]+/),
          Schema.makeFilter((input) => [...input].length === 12, {
            expected: 'a string of 12 characters',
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
        transferMessage: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The transfer message.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
