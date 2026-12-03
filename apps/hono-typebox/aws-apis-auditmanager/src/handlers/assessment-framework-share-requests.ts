import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const assessmentFrameworkShareRequestsHandler = new Hono()
  .delete(
    '/assessmentFrameworkShareRequests/:requestId#requestType',
    tbValidator(
      'param',
      Type.Object({
        requestId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ requestType: Type.Union([Type.Literal('SENT'), Type.Literal('RECEIVED')]) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworkShareRequests/:requestId',
    tbValidator(
      'param',
      Type.Object({
        requestId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        requestType: Type.Union([Type.Literal('SENT'), Type.Literal('RECEIVED')], {
          description:
            'Specifies whether the share request is a sent request or a received request.',
        }),
        action: Type.Union(
          [Type.Literal('ACCEPT'), Type.Literal('DECLINE'), Type.Literal('REVOKE')],
          { description: 'Specifies the update action for the share request.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
