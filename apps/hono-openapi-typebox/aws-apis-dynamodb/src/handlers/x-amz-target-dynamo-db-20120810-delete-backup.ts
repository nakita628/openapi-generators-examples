import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  DeleteBackupOutputSchema,
  DeleteBackupInputSchema,
  BackupNotFoundExceptionSchema,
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

export const xAmzTargetDynamoDb20120810DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
  describeRoute({
    operationId: 'DeleteBackup',
    description:
      '<p>Deletes an existing backup of a table.</p> <p>You can call <code>DeleteBackup</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DeleteBackupOutputSchema)) },
        },
      },
      '480': {
        description: 'BackupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BackupNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BackupInUseException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BackupInUseExceptionSchema)) },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('DynamoDB_20120810.DeleteBackup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
