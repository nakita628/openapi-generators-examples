import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          controllableByUserId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Filter by sessions that a given user is allowed to remote control.'),
          ),
          deviceId: v.pipe(v.nullable(v.string()), v.description('Filter by device Id.')),
          activeWithinSeconds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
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
            ),
            v.description('Optional. Filter by sessions that were active in the last n seconds.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      v.object({
        id: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        playableMediaTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            ),
          ),
        ),
        supportedCommands: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(GeneralCommandTypeSchema),
                ),
              ),
            ),
            v.description('A list of supported remote control commands, comma delimited.'),
          ),
        ),
        supportsMediaControl: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether media can be played remotely..'),
        ),
        supportsSync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether sync is supported.'),
        ),
        supportsPersistentIdentifier: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Determines whether the device supports a unique identifier.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator(
      'query',
      v.partial(v.object({ id: v.pipe(v.nullable(v.string()), v.description('The session id.')) })),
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
      v.partial(
        v.object({
          playSessionId: v.pipe(v.nullable(v.string()), v.description('Playback session id.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Progress', sValidator('json', PlaybackProgressInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing/Stopped', sValidator('json', PlaybackStopInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator(
      'query',
      v.object({
        sessionId: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        itemId: v.pipe(v.string(), v.description('The item id.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
    sValidator(
      'query',
      v.object({
        text: v.pipe(v.string(), v.description('The message test.')),
        header: v.optional(v.pipe(v.nullable(v.string()), v.description('The message header.'))),
        timeoutMs: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description(
              'The message timeout. If omitted the user will have to confirm viewing the message.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
    sValidator(
      'query',
      v.object({
        playCommand: PlayCommandSchema,
        itemIds: v.pipe(
          v.pipe(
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
          v.description('The ids of the items to play, comma delimited.'),
        ),
        startPositionTicks: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description('The starting position of the first item.'),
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
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: PlaystateCommandSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          seekPositionTicks: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description('The optional position ticks.'),
          ),
          controllingUserId: v.pipe(
            v.nullable(v.string()),
            v.description('The optional controlling user id.'),
          ),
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
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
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
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session Id.')) }),
    ),
    sValidator(
      'query',
      v.object({
        itemType: v.pipe(v.string(), v.description('The type of item to browse to.')),
        itemId: v.pipe(v.string(), v.description('The Id of the item.')),
        itemName: v.pipe(v.string(), v.description('The name of the item.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
