import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteDBClusterAutomatedBackupResultSchema,
  InvalidDBClusterAutomatedBackupStateFaultSchema,
  DBClusterAutomatedBackupNotFoundFaultSchema,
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

export const actionDeleteDbClusterAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterAutomatedBackup',
    describeRoute({
      operationId: 'GET_DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeleteDBClusterAutomatedBackupResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBClusterAutomatedBackupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBClusterAutomatedBackupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterAutomatedBackupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DbClusterResourceId: Type.String(),
          Action: Type.Literal('DeleteDBClusterAutomatedBackup'),
          Version: Type.Literal('2014-10-31'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBClusterAutomatedBackup',
    describeRoute({
      operationId: 'POST_DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeleteDBClusterAutomatedBackupResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBClusterAutomatedBackupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBClusterAutomatedBackupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBClusterAutomatedBackupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteDBClusterAutomatedBackup'),
          Version: Type.Literal('2014-10-31'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
