import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { Tariffh0Schema, Componentsh0Schema } from '../components'

export const tariffHandler = new Hono()
  .get(
    '/tariff/components',
    describeRoute({
      description:
        'Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n',
      operationId: 'tariffcomponents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(Componentsh0Schema) } },
          description: 'Success',
        },
      },
      summary: 'Energy Tariff price components',
      tags: ['Tariff (Price API)'],
    }),
    validator(
      'query',
      type({
        'zipcode?': 'string',
        'email?': 'string',
        'kwha?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'milliseconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wh?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tariff/slph0',
    describeRoute({
      description:
        'Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n',
      operationId: 'tariffSLPH0',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(Tariffh0Schema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Energy Tariff information',
      tags: ['Tariff (Price API)'],
    }),
    validator('query', type({ 'zipcode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
