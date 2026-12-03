import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBSnapshotNotFoundFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  DeleteDBSnapshotResultSchema,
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

export const actionDeleteDbSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteDBSnapshot',
    describeRoute({
      operationId: 'GET_DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteDBSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)) },
          },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBSnapshotIdentifier: Type.String(),
          Action: Type.Literal('DeleteDBSnapshot'),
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
    '/#Action=DeleteDBSnapshot',
    describeRoute({
      operationId: 'POST_DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteDBSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidDBSnapshotStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBSnapshotStateFaultSchema)) },
          },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeleteDBSnapshot'),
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
