import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FilterSchema,
  ReservedDBInstancesOfferingMessageSchema,
  ReservedDBInstancesOfferingNotFoundFaultSchema,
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

export const actionDescribeReservedDbInstancesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedDBInstancesOfferings',
    describeRoute({
      operationId: 'GET_DescribeReservedDBInstancesOfferings',
      description: 'Lists available reserved DB instance offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReservedDBInstancesOfferingId: Type.Optional(Type.String()),
          DBInstanceClass: Type.Optional(Type.String()),
          Duration: Type.Optional(Type.String()),
          ProductDescription: Type.Optional(Type.String()),
          OfferingType: Type.Optional(Type.String()),
          MultiAZ: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Filters: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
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
          Action: Type.Literal('DescribeReservedDBInstancesOfferings'),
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
    '/#Action=DescribeReservedDBInstancesOfferings',
    describeRoute({
      operationId: 'POST_DescribeReservedDBInstancesOfferings',
      description: 'Lists available reserved DB instance offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema)),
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
          Action: Type.Literal('DescribeReservedDBInstancesOfferings'),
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
