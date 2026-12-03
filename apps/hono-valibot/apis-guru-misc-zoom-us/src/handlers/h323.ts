import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    sValidator(
      'json',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/h323/devices/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/h323/devices/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
