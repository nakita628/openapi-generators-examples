import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  HandshakeNotFoundExceptionSchema,
  InvalidHandshakeTransitionExceptionSchema,
  HandshakeAlreadyInStateExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  CancelHandshakeResponseSchema,
  CancelHandshakeRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128CancelHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
  describeRoute({
    operationId: 'CancelHandshake',
    description:
      "<p>Cancels a handshake. Canceling a handshake sets the handshake state to <code>CANCELED</code>.</p> <p>This operation can be called only from the account that originated the handshake. The recipient of the handshake can't cancel it, but can use <a>DeclineHandshake</a> instead. After a handshake is canceled, the recipient can no longer respond to that handshake.</p> <p>After you cancel a handshake, it continues to appear in the results of relevant APIs for only 30 days. After that, it's deleted.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CancelHandshakeResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'HandshakeNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HandshakeNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidHandshakeTransitionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidHandshakeTransitionExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'HandshakeAlreadyInStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HandshakeAlreadyInStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.CancelHandshake'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CancelHandshakeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
