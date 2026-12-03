import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CongressionalRecordSchema } from '../components'

export const congressionalRecordHandler = new Hono().get(
  '/congressional-record',
  describeRoute({
    operationId: 'getCongressionalRecords',
    tags: ['congressional-record'],
    summary: 'Returns a list of congressional record issues sorted by most recent.',
    description: 'Returns a list of congressional record issues sorted by most recent.',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': { schema: resolver(CongressionalRecordSchema) },
          'application/xml': { schema: resolver(CongressionalRecordSchema) },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    type({
      'format?': "'xml' | 'json'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'y?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'm?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
