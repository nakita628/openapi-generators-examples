import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BaseItemKindSchema,
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  MessageCommandSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/Sessions/Playing',
    sValidator('json', PlaybackStartInfoSchema.meta({ description: 'Class PlaybackStartInfo.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Ping',
    sValidator('query', z.object({ playSessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Progress',
    sValidator(
      'json',
      PlaybackProgressInfoSchema.meta({ description: 'Class PlaybackProgressInfo.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Stopped',
    sValidator('json', PlaybackStopInfoSchema.meta({ description: 'Class PlaybackStopInfo.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Sessions',
    sValidator(
      'query',
      z.object({
        controllableByUserId: z.uuid().exactOptional(),
        deviceId: z.string().exactOptional(),
        activeWithinSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator(
      'json',
      MessageCommandSchema.meta({ description: 'A command to display a message on a client.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator(
      'query',
      z.object({
        playCommand: PlayCommandSchema.meta({ description: 'Enum PlayCommand.' }),
        itemIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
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
        sessionId: z.string(),
        command: PlaystateCommandSchema.meta({ description: 'Enum PlaystateCommand.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        seekPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        controllingUserId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator('param', z.object({ sessionId: z.string(), userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator('param', z.object({ sessionId: z.string(), userId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator(
      'query',
      z.object({
        itemType: BaseItemKindSchema.meta({ description: 'The base item kind.' }),
        itemId: z.string(),
        itemName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        playableMediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        supportedCommands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GeneralCommandTypeSchema),
          )
          .exactOptional(),
        supportsMediaControl: z.stringbool().default(false).exactOptional(),
        supportsPersistentIdentifier: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator('query', z.object({ id: z.string().exactOptional() })),
    sValidator(
      'json',
      ClientCapabilitiesDtoSchema.meta({ description: 'Client capabilities dto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator('query', z.object({ sessionId: z.string().exactOptional(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
