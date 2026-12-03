import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidClusterStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  ListTagsResponseSchema,
  ListTagsRequestSchema,
  InvalidARNFaultSchema,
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

export const xAmzTargetAmazonDaxv3ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description:
      'List all of the tags for a DAX cluster. You can call <code>ListTags</code> up to 10 times per second, per account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListTagsResponseSchema)) },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
        },
      },
      '481': {
        description: 'InvalidARNFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidARNFaultSchema)) },
        },
      },
      '482': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Type.Literal('AmazonDAXV3.ListTags'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListTagsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
