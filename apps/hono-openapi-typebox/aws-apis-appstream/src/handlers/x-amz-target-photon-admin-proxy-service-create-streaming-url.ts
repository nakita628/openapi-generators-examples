import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  CreateStreamingURLResultSchema,
  CreateStreamingURLRequestSchema,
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

export const xAmzTargetPhotonAdminProxyServiceCreateStreamingUrlHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
  describeRoute({
    operationId: 'CreateStreamingURL',
    description:
      'Creates a temporary URL to start an AppStream 2.0 streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateStreamingURLResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Type.Literal('PhotonAdminProxyService.CreateStreamingURL'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateStreamingURLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
