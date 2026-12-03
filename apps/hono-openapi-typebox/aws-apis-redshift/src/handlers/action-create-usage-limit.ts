import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  LimitExceededFaultSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  UsageLimitSchema,
  UsageLimitAlreadyExistsFaultSchema,
  InvalidUsageLimitFaultSchema,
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

export const actionCreateUsageLimitHandler = new Hono()
  .get(
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'GET_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UsageLimitAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUsageLimitFaultSchema)) },
          },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '486': {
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
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          FeatureType: Type.Union([
            Type.Literal('spectrum'),
            Type.Literal('concurrency-scaling'),
            Type.Literal('cross-region-datasharing'),
          ]),
          LimitType: Type.Union([Type.Literal('time'), Type.Literal('data-scanned')]),
          Amount: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Period: Type.Optional(
            Type.Union([Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')]),
          ),
          BreachAction: Type.Optional(
            Type.Union([Type.Literal('log'), Type.Literal('emit-metric'), Type.Literal('disable')]),
          ),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateUsageLimit'),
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
    '/#Action=CreateUsageLimit',
    describeRoute({
      operationId: 'POST_CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UsageLimitSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'UsageLimitAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UsageLimitAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidUsageLimitFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidUsageLimitFaultSchema)) },
          },
        },
        '485': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '486': {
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
          Action: Type.Literal('CreateUsageLimit'),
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
