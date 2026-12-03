import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ElasticBeanstalkServiceExceptionSchema,
  DescribeEnvironmentHealthResultSchema,
  EnvironmentHealthAttributeSchema,
  InvalidRequestExceptionSchema,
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

export const actionDescribeEnvironmentHealthHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentHealth',
    describeRoute({
      operationId: 'GET_DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeEnvironmentHealthResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
          EnvironmentId: Type.Optional(Type.String()),
          AttributeNames: Type.Optional(Type.Array(EnvironmentHealthAttributeSchema)),
          Action: Type.Literal('DescribeEnvironmentHealth'),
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
    '/#Action=DescribeEnvironmentHealth',
    describeRoute({
      operationId: 'POST_DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeEnvironmentHealthResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DescribeEnvironmentHealth'),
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
