import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  ModifyActivityStreamResponseSchema,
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

export const actionModifyActivityStreamHandler = new Hono()
  .get(
    '/#Action=ModifyActivityStream',
    describeRoute({
      operationId: 'GET_ModifyActivityStream',
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyActivityStreamResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ResourceArn: Type.Optional(Type.String()),
          AuditPolicyState: Type.Optional(
            Type.Union([Type.Literal('locked'), Type.Literal('unlocked')]),
          ),
          Action: Type.Literal('ModifyActivityStream'),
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
    '/#Action=ModifyActivityStream',
    describeRoute({
      operationId: 'POST_ModifyActivityStream',
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyActivityStreamResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyActivityStream'),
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
