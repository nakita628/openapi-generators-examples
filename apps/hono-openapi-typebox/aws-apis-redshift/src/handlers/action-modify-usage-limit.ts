import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnsupportedOperationFaultSchema,
  UsageLimitSchema,
  InvalidUsageLimitFaultSchema,
  UsageLimitNotFoundFaultSchema,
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

export const actionModifyUsageLimitHandler = new Hono()
  .get(
    '/#Action=ModifyUsageLimit',
    describeRoute({
      operationId: 'GET_ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitSchema)) } },
        },
        '480': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUsageLimitFaultSchema)) },
          },
        },
        '481': {
          description: 'UsageLimitNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UsageLimitId: Type.String({ maxLength: 2147483647 }),
          Amount: Type.Optional(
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
          BreachAction: Type.Optional(
            Type.Union([Type.Literal('log'), Type.Literal('emit-metric'), Type.Literal('disable')]),
          ),
          Action: Type.Literal('ModifyUsageLimit'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=ModifyUsageLimit',
    describeRoute({
      operationId: 'POST_ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitSchema)) } },
        },
        '480': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUsageLimitFaultSchema)) },
          },
        },
        '481': {
          description: 'UsageLimitNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyUsageLimit'),
          Version: Type.Literal('2012-12-01'),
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
