import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  TagValueSchema,
  InvalidVersionNumberExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ImportComponentResponseSchema,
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

export const importComponentHandler = new Hono().put(
  '/ImportComponent',
  describeRoute({
    operationId: 'ImportComponent',
    description: 'Imports a component and transforms its data into a component document.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ImportComponentResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '481': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '486': {
        description: 'CallRateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CallRateLimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidVersionNumberException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidVersionNumberExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '489': {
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({
          pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
          description: 'The name of the component.',
        }),
        semanticVersion: Type.String({
          pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$',
          description:
            '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The description of the component. Describes the contents of the component.',
          }),
        ),
        changeDescription: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
          }),
        ),
        type: Type.Union([Type.Literal('BUILD'), Type.Literal('TEST')], {
          description:
            'The type of the component denotes whether the component is used to build the image, or only to test it.',
        }),
        format: Type.Literal('SHELL', {
          description: 'The format of the resource that you want to import as a component.',
        }),
        platform: Type.Union([Type.Literal('Windows'), Type.Literal('Linux')], {
          description: 'The platform of the component.',
        }),
        data: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
          }),
        ),
        uri: Type.Optional(
          Type.String({
            description:
              'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
          }),
        ),
        kmsKeyId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description: 'The ID of the KMS key that should be used to encrypt this component.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags of the component.',
          }),
        ),
        clientToken: Type.String({
          minLength: 1,
          maxLength: 36,
          description: 'The idempotency token of the component.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
