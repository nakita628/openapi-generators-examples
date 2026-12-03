import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BaseIndexResponseSchema, ErrorSchema, PersonaSchema } from '../components'

export const personasHandler = new Hono()
  .get(
    '/personas',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(BaseIndexResponseSchema).and(type({ 'items?': type(PersonaSchema).array() })),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(BaseIndexResponseSchema).and(type({ 'items?': type(PersonaSchema).array() })),
              ),
            },
          },
          description: 'The personas',
        },
      },
      summary: 'Get Personas',
      tags: ['Persona'],
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/personas/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PersonaSchema) },
            'application/xml': { schema: resolver(PersonaSchema) },
          },
          description: 'The Persona',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Persona not found',
        },
      },
      summary: 'Get Persona by id',
      tags: ['Persona'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
