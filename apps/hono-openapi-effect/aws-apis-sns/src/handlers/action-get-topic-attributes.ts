import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  InvalidSecurityExceptionSchema,
  GetTopicAttributesResponseSchema,
} from '../components'

export const actionGetTopicAttributesHandler = new Hono()
  .get(
    '/#Action=GetTopicAttributes',
    describeRoute({
      operationId: 'GET_GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetTopicAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          Action: Schema.Literal('GetTopicAttributes'),
          Version: Schema.Literal('2010-03-31'),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetTopicAttributes',
    describeRoute({
      operationId: 'POST_GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetTopicAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetTopicAttributes'),
          Version: Schema.Literal('2010-03-31'),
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
    (c) => { throw new Error('Not implemented') },
  )
