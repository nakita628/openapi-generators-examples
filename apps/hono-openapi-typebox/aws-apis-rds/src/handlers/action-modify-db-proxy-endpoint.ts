import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  DBProxyEndpointAlreadyExistsFaultSchema,
  InvalidDBProxyStateFaultSchema,
  DBProxyEndpointNotFoundFaultSchema,
  InvalidDBProxyEndpointStateFaultSchema,
  ModifyDBProxyEndpointResponseSchema,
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

export const actionModifyDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBProxyEndpointStateFaultSchema)),
            },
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
          DBProxyEndpointName: Type.String({
            pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
            minLength: 1,
            maxLength: 63,
          }),
          NewDBProxyEndpointName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
              minLength: 1,
              maxLength: 63,
            }),
          ),
          VpcSecurityGroupIds: Type.Optional(Type.Array(StringSchema)),
          Action: Type.Literal('ModifyDBProxyEndpoint'),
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
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBProxyEndpointStateFaultSchema)),
            },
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
          Action: Type.Literal('ModifyDBProxyEndpoint'),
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
