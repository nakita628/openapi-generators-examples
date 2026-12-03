import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidAccessExceptionSchema,
  NonEmptyStringSchema,
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
} from '../components'

export const securityControlsHandler = new Hono()
  .post(
    '/securityControls/batchGet',
    describeRoute({
      operationId: 'BatchGetSecurityControls',
      description:
        ' Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchGetSecurityControlsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAccessException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidInputException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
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
          SecurityControlIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/securityControls/definitions',
    describeRoute({
      operationId: 'ListSecurityControlDefinitions',
      description: ' Lists all of the security controls that apply to a specified standard. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListSecurityControlDefinitionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAccessException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsArn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/.*\S.*/))),
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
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
    (c) => { throw new Error('Not implemented') },
  )
