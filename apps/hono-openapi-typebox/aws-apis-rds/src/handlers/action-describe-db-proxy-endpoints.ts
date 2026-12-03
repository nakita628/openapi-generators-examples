import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBProxyNotFoundFaultSchema,
  DBProxyEndpointNotFoundFaultSchema,
  FilterSchema,
  DescribeDBProxyEndpointsResponseSchema,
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

export const actionDescribeDbProxyEndpointsHandler = new Hono()
  .get(
    '/#Action=DescribeDBProxyEndpoints',
    describeRoute({
      operationId: 'GET_DescribeDBProxyEndpoints',
      description: 'Returns information about DB proxy endpoints.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeDBProxyEndpointsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBProxyName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
              minLength: 1,
              maxLength: 63,
            }),
          ),
          DBProxyEndpointName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
              minLength: 1,
              maxLength: 63,
            }),
          ),
          Filters: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
          Marker: Type.Optional(Type.String()),
          MaxRecords: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 20,
                  () => 'must be >= 20',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Action: Type.Literal('DescribeDBProxyEndpoints'),
          Version: Type.Literal('2014-10-31'),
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
    '/#Action=DescribeDBProxyEndpoints',
    describeRoute({
      operationId: 'POST_DescribeDBProxyEndpoints',
      description: 'Returns information about DB proxy endpoints.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DescribeDBProxyEndpointsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxRecords: Type.Optional(Type.String()),
          Marker: Type.Optional(Type.String()),
          Action: Type.Literal('DescribeDBProxyEndpoints'),
          Version: Type.Literal('2014-10-31'),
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
