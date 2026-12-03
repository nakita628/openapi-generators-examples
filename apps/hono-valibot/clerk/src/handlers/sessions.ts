import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      v.object({
        client_id: v.optional(v.string()),
        user_id: v.optional(v.string()),
        status: v.optional(
          v.picklist(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked']),
        ),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    sValidator(
      'json',
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        active_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the organization to set as active for this session'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        expire_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        expired_token: v.pipe(
          v.string(),
          v.description(
            'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
          ),
        ),
        request_origin: v.pipe(v.string(), v.description('The origin of the request.')),
        request_headers: v.optional(
          v.pipe(v.nullable(v.any()), v.description('The headers of the request.')),
        ),
        format: v.pipe(
          v.optional(v.nullable(v.picklist(['token', 'cookie'])), 'token'),
          v.description('The format of the response.'),
        ),
        request_originating_ip: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The IP address of the request.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    sValidator('param', v.object({ session_id: v.string(), reverification_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        reset_device_trust: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
          ),
        ),
        reset_client_trust: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          expires_in_seconds: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the default session token lifetime.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    sValidator('param', v.object({ session_id: v.string(), template_name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          expires_in_seconds: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the JWT lifetime.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
