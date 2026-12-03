import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const calendarsHandler = new Hono()
  .get(
    '/calendars/all/dvd/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/movies/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/new/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/premieres/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/dvd/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/movies/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/new/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/premieres/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/:start_date/:days',
    sValidator(
      'param',
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
