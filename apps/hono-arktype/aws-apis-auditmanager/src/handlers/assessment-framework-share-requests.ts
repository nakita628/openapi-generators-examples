import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const assessmentFrameworkShareRequestsHandler = new Hono()
  .delete(
    '/assessmentFrameworkShareRequests/:requestId#requestType',
    sValidator(
      'param',
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    ),
    sValidator('query', type({ requestType: "'SENT' | 'RECEIVED'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworkShareRequests/:requestId',
    sValidator(
      'param',
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        requestType: type("'SENT' | 'RECEIVED'").describe(
          'Specifies whether the share request is a sent request or a received request.',
        ),
        action: type("'ACCEPT' | 'DECLINE' | 'REVOKE'").describe(
          'Specifies the update action for the share request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
