import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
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

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskInvocationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    describeRoute({
      operationId: 'GetMaintenanceWindowExecutionTaskInvocation',
      description: 'Retrieves information about a specific task running on a specific target.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetMaintenanceWindowExecutionTaskInvocationResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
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
          'x-amz-target': Type.Literal('AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GetMaintenanceWindowExecutionTaskInvocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
