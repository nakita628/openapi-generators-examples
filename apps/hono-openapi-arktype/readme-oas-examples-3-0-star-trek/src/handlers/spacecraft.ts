import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  SpacecraftBaseResponseSchema,
  SpacecraftFullResponseSchema,
} from '../components'

export const spacecraftHandler = new Hono()
  .get(
    '/spacecraft',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Retrival of a single spacecraft',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftFullResponseSchema) } },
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
    '/spacecraft/search',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Pagination over spacecrafts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftBaseResponseSchema) } },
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
    '/spacecraft/search',
    describeRoute({
      tags: ['Spacecraft'],
      description: 'Searching spacecrafts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpacecraftBaseResponseSchema) } },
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
    validator('form', type({ 'name?': type('string').describe('Spacecraft name') })),
    (c) => { throw new Error('Not implemented') },
  )
