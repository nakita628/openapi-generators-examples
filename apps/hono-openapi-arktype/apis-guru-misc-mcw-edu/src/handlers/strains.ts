import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StrainSchema } from '../components'

export const strainsHandler = new Hono()
  .get(
    '/strains/all',
    describeRoute({
      operationId: 'getAllStrainsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(StrainSchema).array()) } },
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
          content: { '*/*': { schema: resolver(type(StrainSchema).array()) } },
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
      type({
        chr: 'string',
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
