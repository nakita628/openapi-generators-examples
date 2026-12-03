import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  InvalidClusterStateFaultSchema,
  EndpointAccessSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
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

export const actionDeleteEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'GET_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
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
          EndpointName: Type.String({ maxLength: 2147483647 }),
          Action: Type.Literal('DeleteEndpointAccess'),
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
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'POST_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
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
          Action: Type.Literal('DeleteEndpointAccess'),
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
