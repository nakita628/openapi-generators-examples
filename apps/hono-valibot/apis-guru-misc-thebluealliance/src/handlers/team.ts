import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamHandler = new Hono()
  .get(
    '/team/:team_key',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards/:year',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/districts',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/awards',
    sValidator('param', v.object({ team_key: v.string(), event_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches',
    sValidator('param', v.object({ team_key: v.string(), event_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/keys',
    sValidator('param', v.object({ team_key: v.string(), event_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/simple',
    sValidator('param', v.object({ team_key: v.string(), event_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/status',
    sValidator('param', v.object({ team_key: v.string(), event_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/keys',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/simple',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/keys',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/simple',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/statuses',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/keys',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/simple',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag',
    sValidator('param', v.object({ team_key: v.string(), media_tag: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag/:year',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        media_tag: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/:year',
    sValidator(
      'param',
      v.object({
        team_key: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/robots',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/simple',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/social_media',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/years_participated',
    sValidator('param', v.object({ team_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
