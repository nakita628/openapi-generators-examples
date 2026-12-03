import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InvalidTypeExceptionSchema,
  DeleteAnalysisSchemeResponseSchema,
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

export const actionDeleteAnalysisSchemeHandler = new Hono()
  .get(
    '/#Action=DeleteAnalysisScheme',
    describeRoute({
      operationId: 'GET_DeleteAnalysisScheme',
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeleteAnalysisSchemeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) } },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          AnalysisSchemeName: Type.String({
            pattern: '[a-z][a-z0-9_]*',
            minLength: 1,
            maxLength: 64,
            description:
              'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
          }),
          Action: Type.Literal('DeleteAnalysisScheme'),
          Version: Type.Literal('2013-01-01'),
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
    '/#Action=DeleteAnalysisScheme',
    describeRoute({
      operationId: 'POST_DeleteAnalysisScheme',
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeleteAnalysisSchemeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) } },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteAnalysisScheme'),
          Version: Type.Literal('2013-01-01'),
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
