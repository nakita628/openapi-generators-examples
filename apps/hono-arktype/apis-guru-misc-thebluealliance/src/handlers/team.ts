import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamHandler = new Hono()
  .get(
    '/team/:team_key',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards/:year',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/districts',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/awards',
    sValidator('param', type({ team_key: 'string', event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches',
    sValidator('param', type({ team_key: 'string', event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/keys',
    sValidator('param', type({ team_key: 'string', event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/simple',
    sValidator('param', type({ team_key: 'string', event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/status',
    sValidator('param', type({ team_key: 'string', event_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/keys',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/simple',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/keys',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/simple',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/statuses',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/keys',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/simple',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag',
    sValidator('param', type({ team_key: 'string', media_tag: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag/:year',
    sValidator(
      'param',
      type({
        team_key: 'string',
        media_tag: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/:year',
    sValidator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/robots',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/simple',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/social_media',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/years_participated',
    sValidator('param', type({ team_key: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
