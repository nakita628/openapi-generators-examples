import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('json', v.pipe(PlaybackStartInfoSchema, v.description('Class PlaybackStartInfo.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Ping',
    sValidator('query', v.object({ playSessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Progress',
    sValidator(
      'json',
      v.pipe(PlaybackProgressInfoSchema, v.description('Class PlaybackProgressInfo.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Stopped',
    sValidator('json', v.pipe(PlaybackStopInfoSchema, v.description('Class PlaybackStopInfo.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Sessions',
    sValidator(
      'query',
      v.partial(
        v.object({
          controllableByUserId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          deviceId: v.string(),
          activeWithinSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      v.object({
        sessionId: v.string(),
        command: v.pipe(
          GeneralCommandTypeSchema,
          v.description('This exists simply to identify a set of known commands.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator(
      'json',
      v.pipe(MessageCommandSchema, v.description('A command to display a message on a client.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator(
      'query',
      v.object({
        playCommand: v.pipe(PlayCommandSchema, v.description('Enum PlayCommand.')),
        itemIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        startPositionTicks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        mediaSourceId: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    sValidator(
      'param',
      v.object({
        sessionId: v.string(),
        command: v.pipe(PlaystateCommandSchema, v.description('Enum PlaystateCommand.')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          seekPositionTicks: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          controllingUserId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      v.object({
        sessionId: v.string(),
        command: v.pipe(
          GeneralCommandTypeSchema,
          v.description('This exists simply to identify a set of known commands.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      v.object({
        sessionId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      v.object({
        sessionId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator(
      'query',
      v.object({
        itemType: v.pipe(BaseItemKindSchema, v.description('The base item kind.')),
        itemId: v.string(),
        itemName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      v.object({
        id: v.optional(v.string()),
        playableMediaTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MediaTypeSchema),
          ),
        ),
        supportedCommands: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(GeneralCommandTypeSchema),
          ),
        ),
        supportsMediaControl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        supportsPersistentIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator('query', v.partial(v.object({ id: v.string() }))),
    sValidator(
      'json',
      v.pipe(ClientCapabilitiesDtoSchema, v.description('Client capabilities dto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator('query', v.object({ sessionId: v.optional(v.string()), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
