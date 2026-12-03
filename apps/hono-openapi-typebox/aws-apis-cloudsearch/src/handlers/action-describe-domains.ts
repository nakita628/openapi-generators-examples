import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  DescribeDomainsResponseSchema,
  DomainNameSchema,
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

export const actionDescribeDomainsHandler = new Hono()
  .get(
    '/#Action=DescribeDomains',
    describeRoute({
      operationId: 'GET_DescribeDomains',
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeDomainsResponseSchema)) },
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
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DomainNames: Type.Optional(
            Type.Array(DomainNameSchema, { description: 'A list of domain names.' }),
          ),
          Action: Type.Literal('DescribeDomains'),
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
    '/#Action=DescribeDomains',
    describeRoute({
      operationId: 'POST_DescribeDomains',
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeDomainsResponseSchema)) },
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
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DescribeDomains'),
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
