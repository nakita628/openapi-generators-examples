import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddTagsOutputSchema,
  AccessPointNameSchema,
  TagSchema,
  AccessPointNotFoundExceptionSchema,
  TooManyTagsExceptionSchema,
  DuplicateTagKeysExceptionSchema,
} from '../components'

export const actionAddTagsHandler = new Hono()
  .get(
    '/#Action=AddTags',
    describeRoute({
      operationId: 'GET_AddTags',
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(AddTagsOutputSchema)) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '482': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerNames: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(AccessPointNameSchema)),
          ),
          Tags: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
          ),
          Action: Schema.Literal('AddTags'),
          Version: Schema.Literal('2012-06-01'),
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
    '/#Action=AddTags',
    describeRoute({
      operationId: 'POST_AddTags',
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(AddTagsOutputSchema)) },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
        '482': {
          description: 'DuplicateTagKeysException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('AddTags'), Version: Schema.Literal('2012-06-01') }),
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
