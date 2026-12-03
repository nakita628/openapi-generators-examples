import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TemplateDoesNotExistExceptionSchema,
  TestRenderTemplateResponseSchema,
  InvalidRenderingParameterExceptionSchema,
  MissingRenderingAttributeExceptionSchema,
} from '../components'

export const actionTestRenderTemplateHandler = new Hono()
  .get(
    '/#Action=TestRenderTemplate',
    describeRoute({
      operationId: 'GET_TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TestRenderTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRenderingParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRenderingAttributeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          TemplateData: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 262144, {
              expected: 'a string of at most 262144 characters',
            }),
          ),
          Action: Schema.Literal('TestRenderTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
    '/#Action=TestRenderTemplate',
    describeRoute({
      operationId: 'POST_TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TestRenderTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRenderingParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRenderingAttributeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('TestRenderTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
