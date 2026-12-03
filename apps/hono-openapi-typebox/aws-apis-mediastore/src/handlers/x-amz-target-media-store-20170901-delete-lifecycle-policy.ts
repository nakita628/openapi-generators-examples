import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  DeleteLifecyclePolicyOutputSchema,
  DeleteLifecyclePolicyInputSchema,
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

export const xAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
  describeRoute({
    operationId: 'DeleteLifecyclePolicy',
    description:
      'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteLifecyclePolicyOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ContainerInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ContainerInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PolicyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PolicyNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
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
        'x-amz-target': Type.Literal('MediaStore_20170901.DeleteLifecyclePolicy'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteLifecyclePolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
