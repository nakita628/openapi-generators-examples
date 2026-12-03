import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBProxyNotFoundFaultSchema,
  DBProxyTargetGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBProxyStateFaultSchema,
  DeregisterDBProxyTargetsResponseSchema,
  DBProxyTargetNotFoundFaultSchema,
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

export const actionDeregisterDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=DeregisterDBProxyTargets',
    describeRoute({
      operationId: 'GET_DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeregisterDBProxyTargetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyTargetNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyTargetNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyTargetGroupNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBProxyStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBProxyName: Type.String(),
          TargetGroupName: Type.Optional(Type.String()),
          DBInstanceIdentifiers: Type.Optional(Type.Array(StringSchema)),
          DBClusterIdentifiers: Type.Optional(Type.Array(StringSchema)),
          Action: Type.Literal('DeregisterDBProxyTargets'),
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
    '/#Action=DeregisterDBProxyTargets',
    describeRoute({
      operationId: 'POST_DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeregisterDBProxyTargetsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyTargetNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyTargetNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyTargetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyTargetGroupNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBProxyStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeregisterDBProxyTargets'),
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
