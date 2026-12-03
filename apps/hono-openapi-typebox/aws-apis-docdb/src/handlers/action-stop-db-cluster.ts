import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  StopDBClusterResultSchema,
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

export const actionStopDbClusterHandler = new Hono()
  .get(
    '/#Action=StopDBCluster',
    describeRoute({
      operationId: 'GET_StopDBCluster',
      description:
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StopDBClusterResultSchema)) },
          },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
        '482': {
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
          DBClusterIdentifier: Type.String(),
          Action: Type.Literal('StopDBCluster'),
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
    '/#Action=StopDBCluster',
    describeRoute({
      operationId: 'POST_StopDBCluster',
      description:
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StopDBClusterResultSchema)) },
          },
        },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBClusterStateFaultSchema)) },
          },
        },
        '482': {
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
        Type.Object({ Action: Type.Literal('StopDBCluster'), Version: Type.Literal('2014-10-31') }),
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
