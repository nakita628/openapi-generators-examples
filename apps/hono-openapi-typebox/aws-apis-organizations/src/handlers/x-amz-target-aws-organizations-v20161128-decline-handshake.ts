import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  HandshakeNotFoundExceptionSchema,
  InvalidHandshakeTransitionExceptionSchema,
  HandshakeAlreadyInStateExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  DeclineHandshakeResponseSchema,
  DeclineHandshakeRequestSchema,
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

export const xAmzTargetAwsOrganizationsV20161128DeclineHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
  describeRoute({
    operationId: 'DeclineHandshake',
    description:
      "<p>Declines a handshake request. This sets the handshake state to <code>DECLINED</code> and effectively deactivates the request.</p> <p>This operation can be called only from the account that received the handshake. The originator of the handshake can use <a>CancelHandshake</a> instead. The originator can't reactivate a declined request, but can reinitiate the process with a new handshake request.</p> <p>After you decline a handshake, it continues to appear in the results of relevant APIs for only 30 days. After that, it's deleted.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeclineHandshakeResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'HandshakeNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HandshakeNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidHandshakeTransitionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidHandshakeTransitionExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'HandshakeAlreadyInStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HandshakeAlreadyInStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '486': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSOrganizationsV20161128.DeclineHandshake'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeclineHandshakeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
