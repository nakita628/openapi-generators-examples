import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InvitationListSchema, MatterbridgeConfigFieldsSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ darkTheme: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/emoji',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        emoji: z.string().meta({ description: 'Emoji' }),
        color: z.string().nullable().meta({ description: 'Color of the emoji' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/dark',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/matrix-avatar/:size',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({ mxid: z.string(), darkTheme: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        actorType: z
          .enum(['users', 'guests', 'emails', 'ip'])
          .meta({
            description: 'Type of actor to ban, or `ip` when banning a clients remote address',
          }),
        actorId: z
          .string()
          .meta({ description: 'Actor ID or the IP address or range in case of type `ip`' }),
        internalNote: z
          .string()
          .default('')
          .meta({ description: 'Optional internal note (max. 4000 characters)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token/:banId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        banId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        botId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        botId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        mode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
          .meta({ description: 'Mode of the breakout rooms' }),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(20n))
          .meta({
            description:
              'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
          }),
        attendeeMap: z
          .string()
          .default('[]')
          .meta({ description: 'Mapping of the attendees to breakout rooms' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/broadcast',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ message: z.string().meta({ description: 'Message to broadcast' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/attendees',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        attendeeMap: z
          .string()
          .meta({
            description:
              'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/switch',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ target: z.string().meta({ description: 'Target breakout room' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/dashboard/events',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mutual-events',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .meta({ description: 'New flags' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .nullable()
          .default(null)
          .meta({ description: 'In-Call flags' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({ description: 'Join the call silently' })
          .exactOptional(),
        recordingConsent: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
          })
          .exactOptional(),
        silentFor: z
          .array(z.string())
          .default([])
          .meta({ description: 'Send no call notification for previous participants' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ all: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/download',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ format: z.literal('csv').default('csv').exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({ description: 'Federated session id to update the flags with' }),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .meta({ description: 'New flags' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        sessionId: z.string().meta({ description: 'Federated session id to join with' }),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .nullable()
          .default(null)
          .meta({ description: 'In-Call flags' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({ description: 'Join the call silently' })
          .exactOptional(),
        recordingConsent: z
          .boolean()
          .default(false)
          .meta({ description: 'Agreement to be recorded' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ sessionId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/ring/:attendeeId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/dialout/:attendeeId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/notification-state',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        lookIntoFuture: z.coerce.bigint().pipe(z.union([z.literal(0n), z.literal(1n)])),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
        lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        lastCommonReadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        timeout: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(30n).exactOptional(),
        setReadMarker: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(1n)
          .exactOptional(),
        includeLastKnown: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        noStatusUpdate: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        markNotificationsAsRead: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(1n)
          .exactOptional(),
        threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'the message to send' }),
        actorDisplayName: z
          .string()
          .default('')
          .meta({ description: 'for guests' })
          .exactOptional(),
        referenceId: z
          .string()
          .default('')
          .meta({ description: 'for the message to be able to later identify it again' })
          .exactOptional(),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Parent id which this message is a reply to' })
          .exactOptional(),
        replyToToken: z
          .string()
          .default('')
          .meta({ description: 'Parent token to which reply is initiated' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the chat message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The message to send' }),
        sendAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'When to send the scheduled message' }),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Parent id which this scheduled message is a reply to' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If sent silent the scheduled message will not create any notifications when sent',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id without quoting a specific message (requires `threads` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The scheduled message to send' }),
        sendAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'When to send the scheduled message' }),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the scheduled message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({ description: 'The thread title if scheduled message is creating a thread' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        objectType: z.string(),
        lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        objectType: z.string().meta({ description: 'Type of the object' }),
        objectId: z.string().meta({ description: 'ID of the object' }),
        metaData: z
          .string()
          .default('')
          .meta({
            description:
              'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
          })
          .exactOptional(),
        actorDisplayName: z
          .string()
          .default('')
          .meta({ description: 'Guest name' })
          .exactOptional(),
        referenceId: z.string().default('').meta({ description: 'Reference ID' }).exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/summarize',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fromMessageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Offset from where on the summary should be generated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/context',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({ message: z.string().meta({ description: 'the message to send' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the reminder' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/upcoming-reminders',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        lastReadMessage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-2n))
          .nullable()
          .default(null)
          .meta({
            description:
              'ID if the last read message (Optional only with `chat-read-last` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share/overview',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(20n)).default(7n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        pinUntil: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Unix timestamp when to unpin the message' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin/self',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/mentions',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        search: z.string(),
        limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
        includeStatus: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment/folder',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fileNames: z
          .array(z.string())
          .default([])
          .meta({ description: 'Desired filenames to probe' })
          .exactOptional(),
        allowUpdate: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow recipients to modify shared files' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        filePath: z
          .string()
          .meta({
            description:
              'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
          }),
        referenceId: z
          .string()
          .meta({ description: 'Client-generated reference ID for the message' }),
        talkMetaData: z
          .string()
          .default('')
          .meta({ description: 'JSON-encoded metadata (caption, messageType, silent, …)' })
          .exactOptional(),
        fileName: z
          .string()
          .default('')
          .meta({
            description:
              'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
          })
          .exactOptional(),
        allowUpdate: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow recipients to modify shared files' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ name: z.string().meta({ description: 'Name of the tag' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'New name for the tag' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/reorder',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        orderedIds: z.array(z.string()).meta({ description: 'Ordered list of tag IDs' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId/collapsed',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        collapsed: z.boolean().meta({ description: 'Whether the tag should be collapsed' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/file/:fileId',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), fileId: z.string().regex(/^.+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshare/:shareToken',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), shareToken: z.string().regex(/^.+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/guest/:token/name',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ displayName: z.string().meta({ description: 'New display name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/languages',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/translation-languages',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/language',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ languageId: z.string().meta({ description: 'the ID of the language to set' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/target-language',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        targetLanguageId: z.string().meta({ description: 'the ID of the language to set' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ password: z.string().meta({ description: 'Matrix password' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        homeserverId: z.string().meta({ description: 'Id of the homeserver' }),
        user: z.string().meta({ description: 'Matrix localpart or full user id' }),
        password: z.string().meta({ description: 'Matrix password' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/check',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/backup',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        recoveryKey: z.string().meta({ description: 'Recovery key as shown by Matrix clients' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/rooms',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
        since: z.string().default('').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/users',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .default('')
          .meta({ description: 'Name of the room, ignored for direct chats' })
          .exactOptional(),
        topic: z.string().default('').meta({ description: 'Topic of the room' }).exactOptional(),
        invites: z
          .array(z.string())
          .default([])
          .meta({ description: 'Matrix user ids to invite' })
          .exactOptional(),
        direct: z
          .boolean()
          .default(false)
          .meta({ description: 'Create a direct chat with the only invited user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room/join',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        reference: z
          .string()
          .meta({
            description: 'Room alias like `#room:example.org`, room id or a matrix.to link',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        enabled: z.boolean().meta({ description: 'If the bridge should be enabled' }),
        parts: MatterbridgeConfigFieldsSchema.default([])
          .meta({ description: 'New parts' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token/process',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        question: z.string().meta({ description: 'Question of the poll' }),
        options: z.array(z.string()).meta({ description: 'Options of the poll' }),
        resultMode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'Mode how the results will be shown' }),
        maxVotes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of maximum votes per voter' }),
        draft: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this poll should be posted into (also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/draft/:pollId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        question: z.string().meta({ description: 'Question of the poll' }),
        options: z.array(z.string()).meta({ description: 'Options of the poll' }),
        resultMode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'Mode how the results will be shown' }),
        maxVotes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of maximum votes per voter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/drafts',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        optionIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({ description: 'IDs of the selected options' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId/export/:format',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
        format: z.enum(['ods', 'csv']),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/presets/room',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshareauth',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ shareToken: z.string().meta({ description: 'Token of the file share' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('query', z.object({ reaction: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator('json', z.object({ reaction: z.string().meta({ description: 'Emoji to add' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('query', z.object({ reaction: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        status: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Type of the recording' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/notification',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ timestamp: z.coerce.bigint().pipe(z.int64().min(0n)) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/retry',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the failed task' }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the notification to be dismissed' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/share-chat',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the file' }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the notification to be dismissed' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator(
      'query',
      z.object({
        noStatusUpdate: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        includeStatus: z.stringbool().default(false).exactOptional(),
        modifiedSince: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        includeLastMessage: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        roomType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Type of the room' })
          .exactOptional(),
        invite: z
          .string()
          .default('')
          .meta({
            description:
              'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
            deprecated: true,
          })
          .exactOptional(),
        roomName: z
          .string()
          .default('')
          .meta({
            description:
              'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        source: z
          .string()
          .default('')
          .meta({
            description:
              "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
            deprecated: true,
          })
          .exactOptional(),
        objectType: z
          .string()
          .default('')
          .meta({
            description:
              'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        objectId: z
          .string()
          .default('')
          .meta({
            description:
              'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        password: z
          .string()
          .default('')
          .meta({
            description:
              'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
          })
          .exactOptional(),
        readOnly: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        listable: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({
            description:
              'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        messageExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({
            description:
              'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        lobbyState: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        lobbyTimer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .meta({
            description:
              'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        sipEnabled: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({
            description:
              'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({
            description:
              'Default permissions for participants (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        recordingConsent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        mentionPermissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        description: z
          .string()
          .default('')
          .meta({
            description:
              'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        emoji: z
          .string()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        avatarColor: z
          .string()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        participants: InvitationListSchema.default([])
          .meta({
            description:
              'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        owner: z
          .string()
          .default('')
          .meta({
            description:
              'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
          })
          .exactOptional(),
        preset: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Identifier of the preset that was used (only available with `conversation-preset` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/listed-room',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('query', z.object({ searchTerm: z.string().default('').exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        roomName: z.string().meta({ description: 'New name' }),
        owner: z
          .string()
          .default('')
          .meta({
            description:
              'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/note-to-self',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify-calls',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/description',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description:
              'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/object',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ includeStatus: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-external-service-jwt': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        owner: z
          .string()
          .meta({
            description: 'User ID of an owner of the conversation that will be used as actor',
          }),
        participants: InvitationListSchema.default([])
          .meta({
            description: 'List of participants the conversation should have grouped by type',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        newParticipant: z.string().meta({ description: 'New participant' }),
        source: z
          .enum(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams'])
          .default('users')
          .meta({ description: 'Source of the participant' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms/participants',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ includeStatus: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/self',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .default('')
          .meta({
            description:
              'New password (only available with `conversation-creation-password` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/read-only',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New read-only state' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/listable',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        scope: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({ description: 'Scope where the room is listable' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mention-permissions',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        mentionPermissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New mention permissions' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/password',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ password: z.string().meta({ description: 'New password' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/tags',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        tagIds: z
          .array(z.string())
          .default([])
          .meta({ description: 'IDs of tags to assign (empty array to unassign all)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the room' })
          .exactOptional(),
        force: z
          .boolean()
          .default(true)
          .meta({ description: 'Create a new session if necessary' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/state',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'of the room' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the attendee' }),
        participantType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)),
        participantType: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/permissions/:mode',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        mode: z.enum(['call', 'default']),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the attendee' }),
        method: z
          .enum(['set', 'remove', 'add'])
          .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions/all',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        method: z
          .enum(['set', 'remove', 'add'])
          .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/lobby',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New state' }),
        timer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .meta({ description: 'Timer when the lobby will be removed' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/sip',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({ description: 'New state' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/recording-consent',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        recordingConsent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/resend-invitations',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .meta({ description: 'ID of the attendee' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/message-expiration',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'New time' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/import-emails',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        testRun: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/capabilities',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/meeting',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        calendarUri: z
          .string()
          .meta({
            description:
              "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
          }),
        start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp when the meeting starts' }),
        attendeeIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .nullable()
          .default(null)
          .meta({
            description:
              'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          })
          .exactOptional(),
        end: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Title or summary of the event, falling back to the conversation name if none is given',
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Description of the event, falling back to the conversation description if none is given',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        muteUntil: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp until notifications are muted' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/user',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        key: z
          .enum(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds'])
          .meta({ description: 'Key to update' }),
        value: z
          .xor([
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .nullable()
          .meta({ description: 'New value for the key' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/settings',
    sValidator('param', z.object({ apiVersion: z.literal('v3').default('v3') })),
    sValidator('query', z.object({ token: z.string().default('').exactOptional() })),
    sValidator(
      'header',
      z.object({
        'talk-recording-random': z.string().exactOptional(),
        'talk-recording-checksum': z.string().exactOptional(),
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ messages: z.string().meta({ description: 'JSON encoded messages' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/recent',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(50n).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/subscribed-threads',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        threadTitle: z.string().meta({ description: 'New thread title, must not be empty' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId/notify',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({ cloudId: z.string(), darkTheme: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size/dark',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator('query', z.object({ cloudId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({ cloudId: z.string(), darkTheme: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size/dark',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator('query', z.object({ cloudId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        id: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        id: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sessionId: z
          .string()
          .nullable()
          .meta({ description: 'Federated session id to join with' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ sessionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-federation': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/message',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-bot-random': z.string().exactOptional(),
        'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The message to send' }),
        referenceId: z
          .string()
          .default('')
          .meta({ description: 'For the message to be able to later identify it again' })
          .exactOptional(),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Parent id which this message is a reply to' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the chat message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-bot-random': z.string().exactOptional(),
        'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator('json', z.object({ reaction: z.string().meta({ description: 'Reaction to add' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ reaction: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-bot-random': z.string().exactOptional(),
        'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/ask-features',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-bot-random': z.string().exactOptional(),
        'x-nextcloud-talk-bot-signature': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator('json', z.object({ token: z.string().meta({ description: 'Conversation token' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/admin',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/certificate/expiration',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('query', z.object({ host: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/requesttrial',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        url: z.string().meta({ description: 'Server URL' }),
        name: z.string().meta({ description: 'Display name of the user' }),
        email: z.string().meta({ description: 'Email of the user' }),
        language: z.string().meta({ description: 'Language of the user' }),
        country: z.string().meta({ description: 'Country of the user' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/delete',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        serverName: z.string().meta({ description: 'Matrix server name, e.g. example.org' }),
        name: z.string().default('').meta({ description: 'Label shown to users' }).exactOptional(),
        baseUrl: z
          .string()
          .default('')
          .meta({ description: 'Optional client API base URL override' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New label' })
          .exactOptional(),
        enabled: z
          .boolean()
          .nullable()
          .default(null)
          .meta({ description: 'Whether users may link accounts on it' })
          .exactOptional(),
        baseUrl: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New client API base URL' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id/test',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/version',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/welcome/:serverId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/sip',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        sipGroups: z
          .array(z.string())
          .default([])
          .meta({ description: 'New SIP groups' })
          .exactOptional(),
        dialInInfo: z.string().default('').meta({ description: 'New dial info' }).exactOptional(),
        sharedSecret: z
          .string()
          .default('')
          .meta({ description: 'New shared secret' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/welcome/:serverId',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/backend',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1') })),
    sValidator(
      'header',
      z.object({
        'talk-recording-random': z.string().exactOptional(),
        'talk-recording-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/request-upload',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-recording-random': z.string().exactOptional(),
        'talk-recording-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        owner: z.string().meta({ description: 'User that will own the recording file.' }),
        fileName: z
          .string()
          .meta({
            description:
              'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/store',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-recording-random': z.string().exactOptional(),
        'talk-recording-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        owner: z
          .string()
          .nullable()
          .meta({
            description:
              'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
          })
          .exactOptional(),
        fileName: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/pin/:pin',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pin: z.string().regex(/^\d{7,32}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialin',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({ pin: z.string().meta({ description: 'PIN the participant used to dial-in' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/direct-dial-in',
    sValidator('param', z.object({ apiVersion: z.literal('v4').default('v4') })),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        phoneNumber: z.string().meta({ description: 'Phone number that is called' }),
        caller: z.string().meta({ description: 'Phone number of the person calling in' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialout',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        number: z.string().meta({ description: 'E164 formatted phone number' }),
        options: z
          .object({
            actorId: z.string().exactOptional(),
            actorType: z.string().exactOptional(),
            attendeeId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .default({})
          .meta({ description: 'Additional details to verify the validity of the request' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/open-dial-in',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/rejected-dialout',
    sValidator(
      'param',
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    ),
    sValidator('query', z.object({ callId: z.string(), options: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'talk-sipbridge-random': z.string().exactOptional(),
        'talk-sipbridge-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/backend',
    sValidator('param', z.object({ apiVersion: z.literal('v3').default('v3') })),
    sValidator(
      'header',
      z.object({
        'spreed-signaling-random': z.string().exactOptional(),
        'spreed-signaling-checksum': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
