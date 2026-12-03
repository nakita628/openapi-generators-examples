import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description:
        'Lists the tags (metadata key/value pairs) which you have assigned to the resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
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
  .post(
    '/tags/:resourceArn',
    describeRoute({
      operationId: 'TagResource',
      description:
        'Creates or modifies tags for a resource. Tags are key/value pairs (metadata) that can be used to manage a resource. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resourceArn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description: 'Removes one or more tags (metadata key/value pairs) from a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UntagResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagKeys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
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
