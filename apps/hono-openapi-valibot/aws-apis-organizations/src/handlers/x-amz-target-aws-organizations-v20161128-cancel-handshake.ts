import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(CancelHandshakeResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'HandshakeNotFoundException',
        content: { 'application/json': { schema: resolver(HandshakeNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidHandshakeTransitionException',
        content: {
          'application/json': { schema: resolver(InvalidHandshakeTransitionExceptionSchema) },
        },
      },
      '484': {
        description: 'HandshakeAlreadyInStateException',
        content: {
          'application/json': { schema: resolver(HandshakeAlreadyInStateExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '486': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrganizationsV20161128.CancelHandshake'),
    }),
  ),
  validator('json', CancelHandshakeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
