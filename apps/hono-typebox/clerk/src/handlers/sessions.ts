import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('abandoned'),
            Type.Literal('active'),
            Type.Literal('ended'),
            Type.Literal('expired'),
            Type.Literal('removed'),
            Type.Literal('replaced'),
            Type.Literal('revoked'),
          ]),
        ),
        paginated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    tbValidator(
      'json',
      Type.Object({
        user_id: Type.String({ description: 'The ID representing the user' }),
        active_organization_id: Type.Optional(
          Type.String({
            description: 'The ID of the organization to set as active for this session',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          expire_at: Type.String({
            format: 'date-time',
            description:
              'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          expired_token: Type.String({
            description:
              'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
          }),
          refresh_token: Type.String({
            description:
              "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
          }),
          request_origin: Type.String({ description: 'The origin of the request.' }),
          request_headers: Type.Optional(
            Type.Union([Type.Any({ description: 'The headers of the request.' }), Type.Null()]),
          ),
          format: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('token'), Type.Literal('cookie')], {
                description: 'The format of the response.',
                default: 'token',
              }),
              Type.Null(),
            ]),
          ),
          request_originating_ip: Type.Optional(
            Type.Union([
              Type.String({ description: 'The IP address of the request.' }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    tbValidator(
      'param',
      Type.Object({ session_id: Type.String(), reverification_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          reset_device_trust: Type.Optional(
            Type.Boolean({
              description:
                "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
              default: false,
            }),
          ),
          reset_client_trust: Type.Optional(
            Type.Boolean({
              description:
                'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
              deprecated: true,
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        expires_in_seconds: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 30,
              maximum: 315360000,
              description: 'Use this parameter to override the default session token lifetime.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    tbValidator('param', Type.Object({ session_id: Type.String(), template_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        expires_in_seconds: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 30,
              maximum: 315360000,
              description: 'Use this parameter to override the JWT lifetime.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
