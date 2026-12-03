import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  EndpointAuthorizationSchema,
  StringSchema,
  InvalidAuthorizationStateFaultSchema,
  InvalidClusterStateFaultSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
  EndpointAuthorizationNotFoundFaultSchema,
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

export const actionRevokeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=RevokeEndpointAccess',
    describeRoute({
      operationId: 'GET_RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAuthorizationSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidEndpointStateFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'EndpointAuthorizationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointAuthorizationNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidAuthorizationStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthorizationStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          Account: Type.Optional(Type.String({ maxLength: 2147483647 })),
          VpcIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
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
          Action: Type.Literal('RevokeEndpointAccess'),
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
    '/#Action=RevokeEndpointAccess',
    describeRoute({
      operationId: 'POST_RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAuthorizationSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidEndpointStateFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointNotFoundFaultSchema)) },
          },
        },
        '484': {
          description: 'EndpointAuthorizationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointAuthorizationNotFoundFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidAuthorizationStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthorizationStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RevokeEndpointAccess'),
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
