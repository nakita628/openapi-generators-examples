import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DescribeValidDBInstanceModificationsResultSchema,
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

export const actionDescribeValidDbInstanceModificationsHandler = new Hono()
  .get(
    '/#Action=DescribeValidDBInstanceModifications',
    describeRoute({
      operationId: 'GET_DescribeValidDBInstanceModifications',
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(DescribeValidDBInstanceModificationsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBInstanceIdentifier: Type.String(),
          Action: Type.Literal('DescribeValidDBInstanceModifications'),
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
    '/#Action=DescribeValidDBInstanceModifications',
    describeRoute({
      operationId: 'POST_DescribeValidDBInstanceModifications',
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(DescribeValidDBInstanceModificationsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DescribeValidDBInstanceModifications'),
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
