import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ChromosomeSchema, MapSchema } from '../components'

export const mapsHandler = new Hono()
  .get(
    '/maps/chr/:chromosome/:mapKey',
    describeRoute({
      operationId: 'getChromosomeByAssemblyUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(ChromosomeSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of chromosomes',
      tags: ['Chromosome', 'Map'],
    }),
    validator(
      'param',
      type({
        chromosome: 'string',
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
    '/maps/chr/:mapKey',
    describeRoute({
      operationId: 'getChromosomesByAssemblyUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(type('string[]')) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of chromosomes',
      tags: ['Chromosome', 'Map'],
    }),
    validator(
      'param',
      type({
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
    '/maps/:speciesTypeKey',
    describeRoute({
      operationId: 'getMapsBySpeciesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(MapSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of assemblies',
      tags: ['Map'],
    }),
    validator(
      'param',
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
