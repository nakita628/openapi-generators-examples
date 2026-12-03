import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidClientTokenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  UpdateResourceShareResponseSchema,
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

export const updateresourceshareHandler = new Hono().post(
  '/updateresourceshare',
  describeRoute({
    operationId: 'UpdateResourceShare',
    description: 'Modifies some of the properties of the specified resource share.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateResourceShareResponseSchema)),
          },
        },
      },
      '480': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
          },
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
        description: 'MalformedArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MalformedArnExceptionSchema)) },
        },
      },
      '484': {
        description: 'InvalidClientTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientTokenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '488': {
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
        resourceShareArn: Type.String({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
        }),
        name: Type.Optional(
          Type.String({
            description:
              'If specified, the new name that you want to attach to the resource share.',
          }),
        ),
        allowExternalPrincipals: Type.Optional(
          Type.Boolean({
            description:
              'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
