import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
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

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTagsForResource',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'List the tags for an Amazon ECS resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTagsForResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ServerException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerExceptionSchema)) },
          },
        },
        '481': {
          description: 'ClientException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
          },
        },
        '482': {
          description: 'ClusterNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
          'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.ListTagsForResource'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListTagsForResourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
