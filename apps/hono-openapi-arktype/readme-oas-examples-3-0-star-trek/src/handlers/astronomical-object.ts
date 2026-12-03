import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
  ErrorSchema,
} from '../components'

export const astronomicalObjectHandler = new Hono()
  .get(
    '/astronomicalObject',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectFullResponseSchema) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ uid: 'string', 'apiKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    ),
    validator(
      'form',
      type({
        'name?': type('string').describe('Astronomical object name'),
        'astronomicalObjectType?': type('string').describe('Type of astronomical object'),
        'locationUid?': type('string').describe(
          'Unique ID of astronomical object containing objects being searched',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
