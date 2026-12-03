import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StrainSchema } from '../components'

export const strainsHandler = new Hono()
  .get(
    '/strains/all',
    describeRoute({
      operationId: 'getAllStrainsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(v.array(StrainSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return all active strains in RGD',
      tags: ['Rat Strain'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strains/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getStrainsByPositionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(v.array(StrainSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return all active strains by position',
      tags: ['Rat Strain'],
    }),
    validator(
      'param',
      v.object({
        chr: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        stop: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        mapKey: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strains/:rgdId',
    describeRoute({
      operationId: 'getStrainByRgdIdUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(StrainSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a strain by RGD ID',
      tags: ['Rat Strain'],
    }),
    validator(
      'param',
      v.object({
        rgdId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
