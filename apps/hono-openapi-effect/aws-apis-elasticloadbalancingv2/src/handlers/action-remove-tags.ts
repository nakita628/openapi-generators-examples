import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ListenerNotFoundExceptionSchema,
  ResourceArnSchema,
  TooManyTagsExceptionSchema,
  LoadBalancerNotFoundExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  RuleNotFoundExceptionSchema,
  RemoveTagsOutputSchema,
  TagKeySchema,
} from '../components'

export const actionRemoveTagsHandler = new Hono()
  .get(
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'GET_RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RemoveTagsOutputSchema)) },
          },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TargetGroupNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListenerNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ResourceArnSchema)),
          ),
          TagKeys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(TagKeySchema)),
          ),
          Action: Schema.Literal('RemoveTags'),
          Version: Schema.Literal('2015-12-01'),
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
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'POST_RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RemoveTagsOutputSchema)) },
          },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TargetGroupNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListenerNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveTags'),
          Version: Schema.Literal('2015-12-01'),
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
