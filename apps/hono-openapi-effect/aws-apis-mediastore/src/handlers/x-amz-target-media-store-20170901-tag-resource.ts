import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  TagResourceOutputSchema,
  TagResourceInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ContainerInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ContainerInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('MediaStore_20170901.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
