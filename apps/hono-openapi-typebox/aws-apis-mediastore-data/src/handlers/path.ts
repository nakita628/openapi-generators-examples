import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteObjectResponseSchema,
  ContainerNotFoundExceptionSchema,
  ObjectNotFoundExceptionSchema,
  InternalServerErrorSchema,
  DescribeObjectResponseSchema,
  GetObjectResponseSchema,
  RequestedRangeNotSatisfiableExceptionSchema,
  PutObjectResponseSchema,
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

export const pathHandler = new Hono()
  .get(
    '/:Path',
    describeRoute({
      operationId: 'GetObject',
      description:
        'Downloads the object at the specified path. If the object’s upload availability is set to <code>streaming</code>, AWS Elemental MediaStore downloads the object even if it’s still uploading the object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetObjectResponseSchema)) },
          },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ObjectNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'RequestedRangeNotSatisfiableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestedRangeNotSatisfiableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.String({
            pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
            minLength: 1,
            maxLength: 900,
          }),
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
          range: Type.Optional(Type.String({ pattern: '^bytes=(?:\\d+\\-\\d*|\\d*\\-\\d+)$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Path',
    describeRoute({
      operationId: 'PutObject',
      description:
        'Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PutObjectResponseSchema)) },
          },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.String({
            pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
            minLength: 1,
            maxLength: 900,
          }),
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
          'content-type': Type.Optional(Type.String({ pattern: '^[\\w\\-\\/\\.\\+]{1,255}$' })),
          'cache-control': Type.Optional(Type.String()),
          'x-amz-storage-class': Type.Optional(Type.Literal('TEMPORAL')),
          'x-amz-upload-availability': Type.Optional(
            Type.Union([Type.Literal('STANDARD'), Type.Literal('STREAMING')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ Body: Type.String({ description: 'The bytes to be stored. ' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Path',
    describeRoute({
      operationId: 'DeleteObject',
      description: 'Deletes an object at the specified path.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ObjectNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.String({
            pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
            minLength: 1,
            maxLength: 900,
          }),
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
  .on(
    'HEAD',
    '/:Path',
    describeRoute({
      operationId: 'DescribeObject',
      description: 'Gets the headers for an object at the specified path.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ObjectNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.String({
            pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
            minLength: 1,
            maxLength: 900,
          }),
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
