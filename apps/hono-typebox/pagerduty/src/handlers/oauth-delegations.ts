import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthDelegationsHandler = new Hono()
  .delete(
    '/oauth_delegations',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        type: Type.Union([Type.Literal('mobile'), Type.Literal('web')]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_delegations/revocation_requests/status',
    tbValidator(
      'query',
      Type.Object({ requested_at_end: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
