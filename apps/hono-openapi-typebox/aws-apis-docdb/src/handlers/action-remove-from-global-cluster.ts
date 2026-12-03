import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBClusterNotFoundFaultSchema,
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
  RemoveFromGlobalClusterResultSchema,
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

export const actionRemoveFromGlobalClusterHandler = new Hono()
  .get(
    '/#Action=RemoveFromGlobalCluster',
    describeRoute({
      operationId: 'GET_RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RemoveFromGlobalClusterResultSchema)),
            },
          },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GlobalClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidGlobalClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          GlobalClusterIdentifier: Type.String({
            pattern: '[A-Za-z][0-9A-Za-z-:._]*',
            minLength: 1,
            maxLength: 255,
          }),
          DbClusterIdentifier: Type.String(),
          Action: Type.Literal('RemoveFromGlobalCluster'),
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
    '/#Action=RemoveFromGlobalCluster',
    describeRoute({
      operationId: 'POST_RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RemoveFromGlobalClusterResultSchema)),
            },
          },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GlobalClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidGlobalClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RemoveFromGlobalCluster'),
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
