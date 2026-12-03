import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  EndpointNotFoundExceptionSchema,
  RemoveCustomRoutingEndpointsRequestSchema,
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

export const xAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    describeRoute({
      operationId: 'RemoveCustomRoutingEndpoints',
      description: 'Remove endpoints from a custom routing accelerator.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EndpointGroupNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGroupNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EndpointNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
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
          'x-amz-target': Type.Literal('GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemoveCustomRoutingEndpointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
