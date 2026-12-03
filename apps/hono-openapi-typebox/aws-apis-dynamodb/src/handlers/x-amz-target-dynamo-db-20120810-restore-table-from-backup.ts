import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  TableInUseExceptionSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  BackupNotFoundExceptionSchema,
  RestoreTableFromBackupOutputSchema,
  RestoreTableFromBackupInputSchema,
  TableAlreadyExistsExceptionSchema,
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

export const xAmzTargetDynamoDb20120810RestoreTableFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
  describeRoute({
    operationId: 'RestoreTableFromBackup',
    description:
      '<p>Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. </p> <p>You can call <code>RestoreTableFromBackup</code> at a maximum rate of 10 times per second.</p> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestoreTableFromBackupOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TableAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TableAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TableInUseException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TableInUseExceptionSchema)) },
        },
      },
      '482': {
        description: 'BackupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BackupNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'BackupInUseException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BackupInUseExceptionSchema)) },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Type.Literal('DynamoDB_20120810.RestoreTableFromBackup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RestoreTableFromBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
