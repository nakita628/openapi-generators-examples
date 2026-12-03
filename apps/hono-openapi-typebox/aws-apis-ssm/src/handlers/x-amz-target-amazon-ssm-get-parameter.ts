import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  ParameterNotFoundSchema,
  GetParameterResultSchema,
  GetParameterRequestSchema,
  InvalidKeyIdSchema,
  ParameterVersionNotFoundSchema,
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

export const xAmzTargetAmazonSsmGetParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameter',
  describeRoute({
    operationId: 'GetParameter',
    description:
      '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetParameterResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidKeyId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidKeyIdSchema)) },
        },
      },
      '482': {
        description: 'ParameterNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ParameterNotFoundSchema)) },
        },
      },
      '483': {
        description: 'ParameterVersionNotFound',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterVersionNotFoundSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.GetParameter'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetParameterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
