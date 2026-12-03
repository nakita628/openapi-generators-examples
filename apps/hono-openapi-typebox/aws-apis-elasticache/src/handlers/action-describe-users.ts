import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserNotFoundFaultSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DescribeUsersResultSchema,
  FilterSchema,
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

export const actionDescribeUsersHandler = new Hono()
  .get(
    '/#Action=DescribeUsers',
    describeRoute({
      operationId: 'GET_DescribeUsers',
      description: 'Returns a list of users.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeUsersResultSchema)) },
          },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.Optional(Type.String({ pattern: '[a-zA-Z]*' })),
          UserId: Type.Optional(Type.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-]*', minLength: 1 })),
          Filters: Type.Optional(Type.Array(FilterSchema)),
          MaxRecords: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Marker: Type.Optional(Type.String()),
          Action: Type.Literal('DescribeUsers'),
          Version: Type.Literal('2015-02-02'),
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
    '/#Action=DescribeUsers',
    describeRoute({
      operationId: 'POST_DescribeUsers',
      description: 'Returns a list of users.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeUsersResultSchema)) },
          },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
          Action: Type.Literal('DescribeUsers'),
          Version: Type.Literal('2015-02-02'),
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
