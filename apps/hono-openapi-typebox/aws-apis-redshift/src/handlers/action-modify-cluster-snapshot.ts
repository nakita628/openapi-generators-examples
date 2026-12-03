import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterSnapshotNotFoundFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  ModifyClusterSnapshotResultSchema,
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

export const actionModifyClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSnapshot',
    describeRoute({
      operationId: 'GET_ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyClusterSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SnapshotIdentifier: Type.String({ maxLength: 2147483647 }),
          ManualSnapshotRetentionPeriod: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('ModifyClusterSnapshot'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=ModifyClusterSnapshot',
    describeRoute({
      operationId: 'POST_ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyClusterSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyClusterSnapshot'),
          Version: Type.Literal('2012-12-01'),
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
