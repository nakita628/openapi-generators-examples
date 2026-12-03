import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CurrencySchema, _404Response } from '../components'

export const currenciesHandler = new Hono()
  .get(
    '/currencies',
    describeRoute({
      description: 'Lists currencies supported by PocketSmith.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CurrencySchema)) } },
          description: 'Success',
        },
      },
      summary: 'List currencies',
      tags: ['Currencies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/currencies/:id',
    describeRoute({
      description: 'Gets a particular currency by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CurrencySchema) } },
          description: 'Success',
        },
        '404': _404Response,
      },
      summary: 'Get currency',
      tags: ['Currencies'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
