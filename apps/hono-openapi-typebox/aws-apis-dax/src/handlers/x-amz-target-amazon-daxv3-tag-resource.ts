import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidClusterStateFaultSchema,
  TagQuotaPerResourceExceededSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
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

export const xAmzTargetAmazonDaxv3TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TagResourceResponseSchema)) },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
        },
      },
      '481': {
        description: 'TagQuotaPerResourceExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidARNFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidARNFaultSchema)) },
        },
      },
      '483': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.TagResource'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
