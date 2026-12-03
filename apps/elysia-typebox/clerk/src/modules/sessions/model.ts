import { t, type UnwrapSchema } from 'elysia'
import { SessionSchema } from '../../components/schemas'

export const SessionsModel = {
  GetSessionListQuery: t.Object({
    client_id: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked'], {
        default: undefined,
      }),
    ),
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  GetSessionListResponse200: t.Array(SessionSchema),
  createSessionBody: t.Object({
    user_id: t.String({ description: 'The ID representing the user' }),
    active_organization_id: t.Optional(
      t.String({ description: 'The ID of the organization to set as active for this session' }),
    ),
  }),
  GetSessionParams: t.Object({ session_id: t.String() }),
  UpdateSessionParams: t.Object({ session_id: t.String() }),
  UpdateSessionBody: t.Object(
    {
      expire_at: t.Date({
        description:
          'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
      }),
    },
    { additionalProperties: false },
  ),
  RefreshSessionParams: t.Object({ session_id: t.String() }),
  RefreshSessionBody: t.Object(
    {
      expired_token: t.String({
        description:
          'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
      }),
      refresh_token: t.String({
        description: "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
      }),
      request_origin: t.String({ description: 'The origin of the request.' }),
      request_headers: t.Optional(
        t.Union([t.Object({}, { description: 'The headers of the request.' }), t.Null()]),
      ),
      format: t.Optional(
        t.Union([
          t.UnionEnum(['token', 'cookie'], {
            description: 'The format of the response.',
            default: 'token',
          }),
          t.Null(),
        ]),
      ),
      request_originating_ip: t.Optional(
        t.Union([t.String({ description: 'The IP address of the request.' }), t.Null()]),
      ),
    },
    { additionalProperties: false },
  ),
  GetReverificationParams: t.Object({ session_id: t.String(), reverification_id: t.String() }),
  RevokeSessionParams: t.Object({ session_id: t.String() }),
  RevokeSessionBody: t.Object(
    {
      reset_device_trust: t.Optional(
        t.Boolean({
          description:
            "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
          default: false,
        }),
      ),
      reset_client_trust: t.Optional(
        t.Boolean({
          description:
            'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
          default: false,
          deprecated: true,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  CreateSessionTokenParams: t.Object({ session_id: t.String() }),
  CreateSessionTokenBody: t.Object({
    expires_in_seconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 30,
          maximum: 315360000,
          description: 'Use this parameter to override the default session token lifetime.',
        }),
        t.Null(),
      ]),
    ),
  }),
  CreateSessionTokenResponse200: t.Object({
    object: t.Optional(t.Literal('token')),
    jwt: t.Optional(t.String()),
  }),
  CreateSessionTokenFromTemplateParams: t.Object({
    session_id: t.String(),
    template_name: t.String(),
  }),
  CreateSessionTokenFromTemplateBody: t.Object({
    expires_in_seconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 30,
          maximum: 315360000,
          description: 'Use this parameter to override the JWT lifetime.',
        }),
        t.Null(),
      ]),
    ),
  }),
  CreateSessionTokenFromTemplateResponse200: t.Object({
    object: t.Optional(t.Literal('token')),
    jwt: t.Optional(t.String()),
  }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
