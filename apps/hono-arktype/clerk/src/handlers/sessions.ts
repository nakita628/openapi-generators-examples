import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      type({
        'client_id?': 'string',
        'user_id?': 'string',
        'status?':
          "'abandoned' | 'active' | 'ended' | 'expired' | 'removed' | 'replaced' | 'revoked'",
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    sValidator(
      'json',
      type({
        user_id: type('string').describe('The ID representing the user'),
        'active_organization_id?': type('string').describe(
          'The ID of the organization to set as active for this session',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sessions/:session_id', sValidator('param', type({ session_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sessions/:session_id',
    sValidator('param', type({ session_id: 'string' })),
    sValidator(
      'json',
      type({
        expire_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    sValidator('param', type({ session_id: 'string' })),
    sValidator(
      'json',
      type({
        expired_token: type('string').describe(
          'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
        ),
        refresh_token: type('string').describe(
          "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
        ),
        request_origin: type('string').describe('The origin of the request.'),
        'request_headers?': type('unknown | null').describe('The headers of the request.'),
        'format?': type("'token' | 'cookie' | null").describe('The format of the response.'),
        'request_originating_ip?': type('string | null').describe('The IP address of the request.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    sValidator('param', type({ session_id: 'string', reverification_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    sValidator('param', type({ session_id: 'string' })),
    sValidator(
      'json',
      type({
        'reset_device_trust?': type('boolean').describe(
          "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
        ),
        'reset_client_trust?': type('boolean').describe(
          'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    sValidator('param', type({ session_id: 'string' })),
    sValidator(
      'json',
      type({
        'expires_in_seconds?': type(
          'number.integer >= 30 & number.integer <= 315360000 | null',
        ).describe('Use this parameter to override the default session token lifetime.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    sValidator('param', type({ session_id: 'string', template_name: 'string' })),
    sValidator(
      'json',
      type({
        'expires_in_seconds?': type(
          'number.integer >= 30 & number.integer <= 315360000 | null',
        ).describe('Use this parameter to override the JWT lifetime.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
