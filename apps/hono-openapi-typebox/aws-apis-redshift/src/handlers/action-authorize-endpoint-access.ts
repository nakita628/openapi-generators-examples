import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  EndpointAuthorizationSchema,
  StringSchema,
  EndpointAuthorizationsPerClusterLimitExceededFaultSchema,
  EndpointAuthorizationAlreadyExistsFaultSchema,
  InvalidAuthorizationStateFaultSchema,
  InvalidClusterStateFaultSchema,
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

export const actionAuthorizeEndpointAccessHandler = new Hono()
  .get(
    '/#Action=AuthorizeEndpointAccess',
    describeRoute({
      operationId: 'GET_AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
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
          description: 'EndpointAuthorizationsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(EndpointAuthorizationsPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '483': {
          description: 'EndpointAuthorizationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointAuthorizationAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAuthorizationStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthorizationStateFaultSchema)),
            },
          },
        },
        '485': {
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
          Account: Type.String({ maxLength: 2147483647 }),
          VpcIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          Action: Type.Literal('AuthorizeEndpointAccess'),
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
    '/#Action=AuthorizeEndpointAccess',
    describeRoute({
      operationId: 'POST_AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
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
          description: 'EndpointAuthorizationsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(EndpointAuthorizationsPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '483': {
          description: 'EndpointAuthorizationAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointAuthorizationAlreadyExistsFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAuthorizationStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthorizationStateFaultSchema)),
            },
          },
        },
        '485': {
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
          Action: Type.Literal('AuthorizeEndpointAccess'),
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
