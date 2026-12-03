import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/Sessions',
    sValidator(
      'query',
      z.object({
        controllableByUserId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Filter by sessions that a given user is allowed to remote control.',
          })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({ description: 'Filter by device Id.' })
          .exactOptional(),
        activeWithinSeconds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by sessions that were active in the last n seconds.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        playableMediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
              }),
          )
          .exactOptional(),
        supportedCommands: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(GeneralCommandTypeSchema),
              )
              .nullable()
              .meta({
                description: 'A list of supported remote control commands, comma delimited.',
              }),
          )
          .exactOptional(),
        supportsMediaControl: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether media can be played remotely..' })
          .exactOptional(),
        supportsSync: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether sync is supported.' })
          .exactOptional(),
        supportsPersistentIdentifier: z
          .stringbool()
          .default(true)
          .meta({ description: 'Determines whether the device supports a unique identifier.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
      }),
    ),
    sValidator('json', ClientCapabilitiesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing', sValidator('json', PlaybackStartInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Playing/Ping',
    sValidator(
      'query',
      z.object({
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'Playback session id.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Progress', sValidator('json', PlaybackProgressInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing/Stopped', sValidator('json', PlaybackStopInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator(
      'query',
      z.object({
        sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        itemId: z.string().meta({ description: 'The item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator(
      'param',
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
    ),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator(
      'param',
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        text: z.string().meta({ description: 'The message test.' }),
        header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
        timeoutMs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description:
                  'The message timeout. If omitted the user will have to confirm viewing the message.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator(
      'param',
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        playCommand: PlayCommandSchema,
        itemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'The ids of the items to play, comma delimited.' }),
        startPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The starting position of the first item.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    sValidator(
      'param',
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: PlaystateCommandSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        seekPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The optional position ticks.' }),
          )
          .exactOptional(),
        controllingUserId: z
          .string()
          .nullable()
          .meta({ description: 'The optional controlling user id.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator(
      'param',
      z.object({ sessionId: z.string().meta({ description: 'The session Id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        itemType: z.string().meta({ description: 'The type of item to browse to.' }),
        itemId: z.string().meta({ description: 'The Id of the item.' }),
        itemName: z.string().meta({ description: 'The name of the item.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
