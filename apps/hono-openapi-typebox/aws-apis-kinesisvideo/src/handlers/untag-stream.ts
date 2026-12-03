import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NotAuthorizedExceptionSchema,
  InvalidResourceFormatExceptionSchema,
  TagKeySchema,
  UntagStreamOutputSchema,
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

export const untagStreamHandler = new Hono().post(
  '/untagStream',
  describeRoute({
    operationId: 'UntagStream',
    description:
      "<p>Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.</p> <p>In the request, you must provide the <code>StreamName</code> or <code>StreamARN</code>.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UntagStreamOutputSchema)) },
        },
      },
      '480': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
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
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidResourceFormatException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceFormatExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        StreamARN: Type.Optional(
          Type.String({
            pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description:
              'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
          }),
        ),
        StreamName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description: 'The name of the stream that you want to remove tags from.',
          }),
        ),
        TagKeyList: Type.Array(TagKeySchema, {
          minItems: 1,
          maxItems: 50,
          description: 'A list of the keys of the tags that you want to remove.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
