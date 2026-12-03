import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
    describeRoute({
      description: 'Get the programme for a given programme identifier.',
      operationId: 'Get_Programmes by parent PID_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Programme for a given pid.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/programmes/:pid/episodes',
    describeRoute({
      description: 'Get the child episodes belonging to a given programme identifier.',
      operationId: 'Get_Episodes by parent PID_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Child episodes for a given programme pid.',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      }),
    ),
    validator(
      'query',
      type({
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        initial_child_count: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
