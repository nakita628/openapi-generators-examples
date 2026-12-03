import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  CancelCommandResultSchema,
  CancelCommandRequestSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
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

export const xAmzTargetAmazonSsmCancelCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelCommand',
  describeRoute({
    operationId: 'CancelCommand',
    description:
      'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CancelCommandResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidCommandId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidCommandIdSchema)) },
        },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInstanceIdSchema)) },
        },
      },
      '483': {
        description: 'DuplicateInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateInstanceIdSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.CancelCommand'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CancelCommandRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
