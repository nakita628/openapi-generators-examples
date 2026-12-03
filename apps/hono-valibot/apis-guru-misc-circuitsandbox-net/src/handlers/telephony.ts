import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const telephonyHandler = new Hono()
  .get('/telephony/deviceInfos', (c) => { throw new Error('Not implemented') })
  .get('/telephony/telephonyConversationId', (c) => { throw new Error('Not implemented') })
  .get(
    '/telephony/:telephonyConversationId/journal',
    sValidator(
      'param',
      v.object({ telephonyConversationId: v.pipe(v.string(), v.maxCodePoints(2048)) }),
    ),
    sValidator(
      'query',
      v.object({
        timestamp: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 9223372036854776000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(9223372036854776000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        numberOfEntries: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        direction: v.optional(v.picklist(['AFTER', 'BEFORE', 'BOTH']), 'AFTER'),
        journalFilter: v.optional(
          v.picklist([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]),
          'ALL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
