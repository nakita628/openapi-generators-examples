import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  UnauthorizedOperationSchema,
  EndpointAccessSchema,
  AccessToClusterDeniedFaultSchema,
  EndpointsPerClusterLimitExceededFaultSchema,
  EndpointsPerAuthorizationLimitExceededFaultSchema,
  EndpointAlreadyExistsFaultSchema,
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

export const actionCreateEndpointAccessHandler = new Hono()
  .get(
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'GET_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAccessSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AccessToClusterDeniedFaultSchema)) },
          },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointsPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(EndpointsPerAuthorizationLimitExceededFaultSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAlreadyExistsFaultSchema)) },
          },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ResourceOwner: Type.Optional(Type.String({ maxLength: 2147483647 })),
          EndpointName: Type.String({ maxLength: 2147483647 }),
          SubnetGroupName: Type.String({ maxLength: 2147483647 }),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          Action: Type.Literal('CreateEndpointAccess'),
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
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'POST_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAccessSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AccessToClusterDeniedFaultSchema)) },
          },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EndpointsPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(EndpointsPerAuthorizationLimitExceededFaultSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointAlreadyExistsFaultSchema)) },
          },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateEndpointAccess'),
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
