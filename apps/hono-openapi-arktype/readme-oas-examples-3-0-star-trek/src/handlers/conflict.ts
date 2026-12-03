import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConflictBaseResponseSchema, ConflictFullResponseSchema, ErrorSchema } from '../components'

export const conflictHandler = new Hono()
  .get(
    '/conflict',
    describeRoute({
      tags: ['Conflict'],
      description: 'Retrival of a single conflict',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictFullResponseSchema) } },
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
    '/conflict/search',
    describeRoute({
      tags: ['Conflict'],
      description: 'Pagination over conflicts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictBaseResponseSchema) } },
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
    '/conflict/search',
    describeRoute({
      tags: ['Conflict'],
      description: 'Searching conflicts',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConflictBaseResponseSchema) } },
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
        'name?': type('string').describe('Conflict name'),
        'yearFrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Starting year of the conflict'),
        'yearTo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Ending year of the conflict'),
        'earthConflict?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether it should be an Earth conflict'),
        'federationWar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this conflict should be a part of war involving Federation'),
        'klingonWar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this conflict should be a part of war involving the Klingons'),
        'dominionWarBattle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this conflict should be a Dominion war battle'),
        'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this conflict should be from alternate reality'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
