import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBProxyNotFoundFaultSchema,
  InvalidDBProxyStateFaultSchema,
  DeleteDBProxyResponseSchema,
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

export const actionDeleteDbProxyHandler = new Hono()
  .get(
    '/#Action=DeleteDBProxy',
    describeRoute({
      operationId: 'GET_DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteDBProxyResponseSchema)) },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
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
          Action: Type.Literal('DeleteDBProxy'),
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
    '/#Action=DeleteDBProxy',
    describeRoute({
      operationId: 'POST_DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeleteDBProxyResponseSchema)) },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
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
        Type.Object({ Action: Type.Literal('DeleteDBProxy'), Version: Type.Literal('2014-10-31') }),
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
