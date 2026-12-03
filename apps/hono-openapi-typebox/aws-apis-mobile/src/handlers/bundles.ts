import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnauthorizedExceptionSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  NotFoundExceptionSchema,
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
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

export const bundlesHandler = new Hono()
  .get(
    '/bundles/:bundleId',
    describeRoute({
      operationId: 'DescribeBundle',
      description: ' Get the bundle details for the requested bundle id. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBundleResultSchema)),
            },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ bundleId: Type.String({ description: ' Unique bundle identifier. ' }) }),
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
    '/bundles/:bundleId',
    describeRoute({
      operationId: 'ExportBundle',
      description:
        ' Generates customized software development kit (SDK) and or tool packages used to integrate mobile web or mobile app clients with backend AWS resources. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportBundleResultSchema)) },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '485': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ bundleId: Type.String({ description: ' Unique bundle identifier. ' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(Type.String({ description: ' Unique project identifier. ' })),
          platform: Type.Optional(
            Type.Union(
              [
                Type.Literal('OSX'),
                Type.Literal('WINDOWS'),
                Type.Literal('LINUX'),
                Type.Literal('OBJC'),
                Type.Literal('SWIFT'),
                Type.Literal('ANDROID'),
                Type.Literal('JAVASCRIPT'),
              ],
              { description: ' Developer desktop or target mobile app or website platform. ' },
            ),
          ),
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
  .get(
    '/bundles',
    describeRoute({
      operationId: 'ListBundles',
      description: ' List all available bundles. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListBundlesResultSchema)) },
          },
        },
        '480': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
            }),
          ),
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
