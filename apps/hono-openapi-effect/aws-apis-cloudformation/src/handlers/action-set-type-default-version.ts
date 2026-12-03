import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CFNRegistryExceptionSchema,
  TypeNotFoundExceptionSchema,
  SetTypeDefaultVersionOutputSchema,
} from '../components'

export const actionSetTypeDefaultVersionHandler = new Hono()
  .get(
    '/#Action=SetTypeDefaultVersion',
    describeRoute({
      operationId: 'GET_SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetTypeDefaultVersionOutputSchema)),
            },
          },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CFNRegistryExceptionSchema)) },
          },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TypeNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
              ),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          Type: Schema.optionalKey(Schema.Literals(['RESOURCE', 'MODULE', 'HOOK'])),
          TypeName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/,
              ),
              Schema.makeFilter((input) => [...input].length >= 10, {
                expected: 'a string of at least 10 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 204, {
                expected: 'a string of at most 204 characters',
              }),
            ),
          ),
          VersionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          Action: Schema.Literal('SetTypeDefaultVersion'),
          Version: Schema.Literal('2010-05-15'),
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
    '/#Action=SetTypeDefaultVersion',
    describeRoute({
      operationId: 'POST_SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetTypeDefaultVersionOutputSchema)),
            },
          },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CFNRegistryExceptionSchema)) },
          },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TypeNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetTypeDefaultVersion'),
          Version: Schema.Literal('2010-05-15'),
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
