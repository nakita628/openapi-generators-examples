import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configHandler = new Hono().get(
  '/config',
  sValidator(
    'query',
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'classification',
              'playback',
              'sitemap',
              'navigation',
              'subscription',
              'general',
              'display',
              'i18n',
              'linear',
            ]),
          ),
        ),
      ),
      system: v.optional(v.string()),
      device: v.optional(v.string(), 'web_browser'),
      sub: v.optional(v.string()),
      segments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
