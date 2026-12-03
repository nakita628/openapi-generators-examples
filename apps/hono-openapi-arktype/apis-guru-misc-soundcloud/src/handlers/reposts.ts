import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NotFoundResponse, UnauthorizedResponse } from '../components'

export const repostsHandler = new Hono()
  .post(
    '/reposts/playlists/:playlist_id',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Reposts a playlist as the authenticated user',
      tags: ['reposts'],
    }),
    validator(
      'param',
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reposts/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Removes a repost on a playlist as the authenticated user',
      tags: ['reposts'],
    }),
    validator(
      'param',
      type({
        playlist_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reposts/tracks/:track_id',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Reposts a track as the authenticated user',
      tags: ['reposts'],
    }),
    validator(
      'param',
      type({
        track_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reposts/tracks/:track_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Removes a repost on a track as the authenticated user',
      tags: ['reposts'],
    }),
    validator(
      'param',
      type({
        track_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
