import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  LivesResponse,
} from '../components'

export const livesHandler = new Hono().get(
  '/lives',
  describeRoute({
    description:
      'List currently running live matches, available from pandascore with live websocket data.',
    operationId: 'get_lives',
    responses: {
      '200': LivesResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': Error404Response,
      '422': Error422Response,
    },
    summary: 'List lives matches',
    tags: ['Matches', 'Lives'],
  }),
  validator(
    'query',
    type({
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
