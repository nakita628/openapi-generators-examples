import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReverificationSchema, SessionRefreshSchema, SessionSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      type({
        'client_id?': 'string',
        'user_id?': 'string',
        'status?':
          "'abandoned' | 'active' | 'ended' | 'expired' | 'removed' | 'replaced' | 'revoked'",
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(SessionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessions: t.procedure
    .input(
      type({
        user_id: type('string').describe('The ID representing the user'),
        'active_organization_id?': type('string').describe(
          'The ID of the organization to set as active for this session',
        ),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSessionId: t.procedure
    .input(type({ session_id: 'string' }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSessionsSessionId: t.procedure
    .input(
      type({
        session_id: 'string',
        expire_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
        ),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdRefresh: t.procedure
    .input(
      type({
        session_id: 'string',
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
      }),
    )
    .output(SessionRefreshSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSessionIdReverificationsReverificationId: t.procedure
    .input(type({ session_id: 'string', reverification_id: 'string' }))
    .output(ReverificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdRevoke: t.procedure
    .input(
      type({
        session_id: 'string',
        'reset_device_trust?': type('boolean').describe(
          "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
        ),
        'reset_client_trust?': type('boolean').describe(
          'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
        ),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdTokens: t.procedure
    .input(
      type({
        session_id: 'string',
        'expires_in_seconds?': type(
          'number.integer >= 30 & number.integer <= 315360000 | null',
        ).describe('Use this parameter to override the default session token lifetime.'),
      }),
    )
    .output(type({ 'object?': "'token'", 'jwt?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdTokensTemplateName: t.procedure
    .input(
      type({
        session_id: 'string',
        template_name: 'string',
        'expires_in_seconds?': type(
          'number.integer >= 30 & number.integer <= 315360000 | null',
        ).describe('Use this parameter to override the JWT lifetime.'),
      }),
    )
    .output(type({ 'object?': "'token'", 'jwt?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
