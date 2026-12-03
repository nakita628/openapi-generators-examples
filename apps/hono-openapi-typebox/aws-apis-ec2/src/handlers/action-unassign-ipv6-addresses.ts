import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StringSchema, UnassignIpv6AddressesResultSchema } from '../components'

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

export const actionUnassignIpv6AddressesHandler = new Hono()
  .get(
    '/#Action=UnassignIpv6Addresses',
    describeRoute({
      operationId: 'GET_UnassignIpv6Addresses',
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnassignIpv6AddressesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Ipv6Addresses: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          Ipv6Prefix: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          NetworkInterfaceId: Type.String(),
          Action: Type.Literal('UnassignIpv6Addresses'),
          Version: Type.Literal('2016-11-15'),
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
    '/#Action=UnassignIpv6Addresses',
    describeRoute({
      operationId: 'POST_UnassignIpv6Addresses',
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnassignIpv6AddressesResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UnassignIpv6Addresses'),
          Version: Type.Literal('2016-11-15'),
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
