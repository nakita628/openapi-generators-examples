import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserAnimeListStatusFilterSchema,
  UsersSearchQueryGenderSchema,
  UserMangaListStatusFilterSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        gender: UsersSearchQueryGenderSchema.exactOptional(),
        location: z.string().exactOptional(),
        maxAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        minAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/userbyid/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:username/full', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:username/statistics',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/favorites',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/userupdates',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:username/about', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:username/history',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('query', z.object({ type: z.enum(['anime', 'manga']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/friends',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/animelist',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('query', z.object({ status: UserAnimeListStatusFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/mangalist',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('query', z.object({ status: UserMangaListStatusFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/reviews',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/recommendations',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/clubs',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/external',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
