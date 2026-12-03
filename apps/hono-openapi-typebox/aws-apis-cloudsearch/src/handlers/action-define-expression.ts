import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  StandardNameSchema,
  InvalidTypeExceptionSchema,
  DefineExpressionResponseSchema,
  ExpressionValueSchema,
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

export const actionDefineExpressionHandler = new Hono()
  .get(
    '/#Action=DefineExpression',
    describeRoute({
      operationId: 'GET_DefineExpression',
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DefineExpressionResponseSchema)) },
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
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '485': {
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
          Expression: Type.Object(
            { ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema },
            {
              description:
                'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
            },
          ),
          Action: Type.Literal('DefineExpression'),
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
    '/#Action=DefineExpression',
    describeRoute({
      operationId: 'POST_DefineExpression',
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DefineExpressionResponseSchema)) },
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
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '485': {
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
          Action: Type.Literal('DefineExpression'),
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
