import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': 'string',
        'gender?': UsersSearchQueryGenderSchema,
        'location?': 'string',
        'maxAge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minAge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/userbyid/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:username/full', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username/statistics', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username/favorites', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username/userupdates', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:username/about', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:username/history',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ 'type?': "'anime' | 'manga'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/friends',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/animelist',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ 'status?': UserAnimeListStatusFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/mangalist',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ 'status?': UserMangaListStatusFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/reviews',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/recommendations',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/clubs',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:username/external', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
