import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptResourceShareInvitationResponseSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationAlreadyAcceptedExceptionSchema,
  ResourceShareInvitationAlreadyRejectedExceptionSchema,
  ResourceShareInvitationExpiredExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidClientTokenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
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

export const acceptresourceshareinvitationHandler = new Hono().post(
  '/acceptresourceshareinvitation',
  describeRoute({
    operationId: 'AcceptResourceShareInvitation',
    description:
      'Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AcceptResourceShareInvitationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MalformedArnExceptionSchema)) },
        },
      },
      '481': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceShareInvitationArnNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceShareInvitationArnNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceShareInvitationAlreadyAcceptedException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ResourceShareInvitationAlreadyAcceptedExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'ResourceShareInvitationAlreadyRejectedException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ResourceShareInvitationAlreadyRejectedExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'ResourceShareInvitationExpiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceShareInvitationExpiredExceptionSchema)),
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
      '488': {
        description: 'InvalidClientTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientTokenExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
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
        resourceShareInvitationArn: Type.String({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
        }),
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
