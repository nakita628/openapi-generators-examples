import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  InvalidRoleExceptionSchema,
  CreateFleetResultSchema,
  CreateFleetRequestSchema,
  RequestLimitExceededExceptionSchema,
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

export const xAmzTargetPhotonAdminProxyServiceCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
  describeRoute({
    operationId: 'CreateFleet',
    description:
      'Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateFleetResultSchema)) },
        },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotAvailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotAvailableExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RequestLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RequestLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidAccountStatusException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAccountStatusExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidRoleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleExceptionSchema)) },
        },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'IncompatibleImageException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatibleImageExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('PhotonAdminProxyService.CreateFleet'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateFleetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
