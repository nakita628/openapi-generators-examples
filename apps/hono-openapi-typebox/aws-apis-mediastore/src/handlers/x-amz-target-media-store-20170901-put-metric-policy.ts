import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PutMetricPolicyOutputSchema,
  PutMetricPolicyInputSchema,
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

export const xAmzTargetMediaStore20170901PutMetricPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
  describeRoute({
    operationId: 'PutMetricPolicy',
    description:
      'The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PutMetricPolicyOutputSchema)) },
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
        'x-amz-target': Type.Literal('MediaStore_20170901.PutMetricPolicy'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutMetricPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
