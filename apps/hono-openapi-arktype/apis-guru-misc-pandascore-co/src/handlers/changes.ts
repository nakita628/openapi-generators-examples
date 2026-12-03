import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IncidentModifiedAtSchema,
  VideogameSlugSchema,
  ChangeIncidentsResponse,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
} from '../components'

export const changesHandler = new Hono().get(
  '/changes',
  describeRoute({
    description:
      'Get the latest updates.\n\nThis endpoint only provides the latest change for an object. It does not keep track of previous changes.',
    operationId: 'get_changes',
    responses: {
      '200': ChangeIncidentsResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': Error404Response,
      '422': Error422Response,
    },
    summary: 'List changes',
    tags: ['Incidents'],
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
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'").array()).and(
          type('unknown[] >= 1'),
        ),
      ),
      'since?': IncidentModifiedAtSchema,
      'videogame?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                    .describe('A videogame ID'),
                  VideogameSlugSchema,
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('A videogame ID or slug'),
          ).array(),
        ).and(type('unknown[] >= 1')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
