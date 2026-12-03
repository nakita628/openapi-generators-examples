import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ValidateE911AddressResponseSchema,
} from '../components'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
  describeRoute({
    operationId: 'ValidateE911Address',
    description:
      'Validates an address to be used for 911 calls made with Amazon Chime Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point.',
    responses: {
      '202': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidateE911AddressResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnauthorizedClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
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
      '483': {
        description: 'BadRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ThrottledClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        AwsAccountId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The AWS account ID.',
        }),
        StreetNumber: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
        }),
        StreetInfo: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address street information, such as <code>8th Avenue</code>.',
        }),
        City: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address city, such as <code>Portland</code>.',
        }),
        State: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address state, such as <code>ME</code>.',
        }),
        Country: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address country, such as <code>US</code>. ',
        }),
        PostalCode: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address postal code, such as <code>04352</code>.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
