import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  EndpointGroupAlreadyExistsExceptionSchema,
  ListenerNotFoundExceptionSchema,
  CreateEndpointGroupResponseSchema,
  CreateEndpointGroupRequestSchema,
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

export const xAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
  describeRoute({
    operationId: 'CreateEndpointGroup',
    description:
      'Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateEndpointGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AcceleratorNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AcceleratorNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EndpointGroupAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EndpointGroupAlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ListenerNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListenerNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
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
        'x-amz-target': Type.Literal('GlobalAccelerator_V20180706.CreateEndpointGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateEndpointGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
