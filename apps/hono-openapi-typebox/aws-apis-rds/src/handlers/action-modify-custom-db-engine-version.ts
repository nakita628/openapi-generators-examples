import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBEngineVersionSchema,
  CustomDBEngineVersionNotFoundFaultSchema,
  InvalidCustomDBEngineVersionStateFaultSchema,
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

export const actionModifyCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=ModifyCustomDBEngineVersion',
    describeRoute({
      operationId: 'GET_ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(DBEngineVersionSchema)) } },
        },
        '480': {
          description: 'CustomDBEngineVersionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCustomDBEngineVersionStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCustomDBEngineVersionStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
          EngineVersion: Type.String({
            pattern: '^[a-z0-9_.-]{1,60}$',
            minLength: 1,
            maxLength: 60,
          }),
          Description: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
          Status: Type.Optional(
            Type.Union([
              Type.Literal('available'),
              Type.Literal('inactive'),
              Type.Literal('inactive-except-restore'),
            ]),
          ),
          Action: Type.Literal('ModifyCustomDBEngineVersion'),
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
    '/#Action=ModifyCustomDBEngineVersion',
    describeRoute({
      operationId: 'POST_ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(DBEngineVersionSchema)) } },
        },
        '480': {
          description: 'CustomDBEngineVersionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidCustomDBEngineVersionStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCustomDBEngineVersionStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyCustomDBEngineVersion'),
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
