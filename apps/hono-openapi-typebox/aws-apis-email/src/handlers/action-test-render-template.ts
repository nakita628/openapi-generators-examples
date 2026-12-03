import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TemplateDoesNotExistExceptionSchema,
  TestRenderTemplateResponseSchema,
  InvalidRenderingParameterExceptionSchema,
  MissingRenderingAttributeExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'text/xml': { schema: resolver(toStandardSchemaV1(TestRenderTemplateResponseSchema)) },
          },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidRenderingParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRenderingAttributeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TemplateName: Type.String(),
          TemplateData: Type.String({ maxLength: 262144 }),
          Action: Type.Literal('TestRenderTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
            'text/xml': { schema: resolver(toStandardSchemaV1(TestRenderTemplateResponseSchema)) },
          },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidRenderingParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRenderingAttributeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('TestRenderTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
