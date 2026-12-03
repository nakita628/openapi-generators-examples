import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MalformedArnExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  TagSchema,
  TagPolicyViolationExceptionSchema,
  ResourceArnNotFoundExceptionSchema,
  TagResourceResponseSchema,
  TagLimitExceededExceptionSchema,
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

export const tagresourceHandler = new Hono().post(
  '/tagresource',
  describeRoute({
    operationId: 'TagResource',
    description:
      '<p>Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share.</p> <p>The tags on a managed permission are the same for all versions of the managed permission.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TagResourceResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'MalformedArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MalformedArnExceptionSchema)) },
        },
      },
      '482': {
        description: 'UnknownResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnknownResourceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TagLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceArnNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TagPolicyViolationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagPolicyViolationExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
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
        resourceShareArn: Type.Optional(
          Type.String({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
          }),
        ),
        tags: Type.Array(TagSchema, {
          description:
            'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
        }),
        resourceArn: Type.Optional(
          Type.String({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
