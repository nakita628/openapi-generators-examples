import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          zipcode: v.string(),
          email: v.string(),
          kwha: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          milliseconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          wh: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(Tariffh0Schema)) } },
          description: 'Success',
        },
      },
      summary: 'Energy Tariff information',
      tags: ['Tariff (Price API)'],
    }),
    validator('query', v.partial(v.object({ zipcode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
