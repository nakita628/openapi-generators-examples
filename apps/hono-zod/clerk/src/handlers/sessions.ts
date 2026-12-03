import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      z.object({
        client_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        status: z
          .enum(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked'])
          .exactOptional(),
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    sValidator(
      'json',
      z.object({
        user_id: z.string().meta({ description: 'The ID representing the user' }),
        active_organization_id: z
          .string()
          .meta({ description: 'The ID of the organization to set as active for this session' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        expire_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    sValidator('param', z.object({ session_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        expired_token: z
          .string()
          .meta({
            description:
              'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
          }),
        refresh_token: z
          .string()
          .meta({
            description:
              "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
          }),
        request_origin: z.string().meta({ description: 'The origin of the request.' }),
        request_headers: z
          .any()
          .nullable()
          .meta({ description: 'The headers of the request.' })
          .exactOptional(),
        format: z
          .enum(['token', 'cookie'])
          .nullable()
          .default('token')
          .meta({ description: 'The format of the response.' })
          .exactOptional(),
        request_originating_ip: z
          .string()
          .nullable()
          .meta({ description: 'The IP address of the request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    sValidator('param', z.object({ session_id: z.string(), reverification_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    sValidator('param', z.object({ session_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        reset_device_trust: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
          })
          .exactOptional(),
        reset_client_trust: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    sValidator('param', z.object({ session_id: z.string() })),
    sValidator(
      'json',
      z.object({
        expires_in_seconds: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({
            description: 'Use this parameter to override the default session token lifetime.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    sValidator('param', z.object({ session_id: z.string(), template_name: z.string() })),
    sValidator(
      'json',
      z.object({
        expires_in_seconds: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({ description: 'Use this parameter to override the JWT lifetime.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
