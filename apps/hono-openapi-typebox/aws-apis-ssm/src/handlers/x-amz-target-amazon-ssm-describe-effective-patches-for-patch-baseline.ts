import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
  DescribeEffectivePatchesForPatchBaselineRequestSchema,
  UnsupportedOperatingSystemSchema,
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

export const xAmzTargetAmazonSsmDescribeEffectivePatchesForPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
  describeRoute({
    operationId: 'DescribeEffectivePatchesForPatchBaseline',
    description:
      'Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(DescribeEffectivePatchesForPatchBaselineResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidResourceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidResourceIdSchema)) },
        },
      },
      '481': {
        description: 'DoesNotExistException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DoesNotExistExceptionSchema)) },
        },
      },
      '482': {
        description: 'UnsupportedOperatingSystem',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedOperatingSystemSchema)),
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
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-target': Type.Literal('AmazonSSM.DescribeEffectivePatchesForPatchBaseline'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DescribeEffectivePatchesForPatchBaselineRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
