import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        chromosome: v.string(),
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
    '/maps/chr/:mapKey',
    describeRoute({
      operationId: 'getChromosomesByAssemblyUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.array(v.string())) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of chromosomes',
      tags: ['Chromosome', 'Map'],
    }),
    validator(
      'param',
      v.object({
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
    '/maps/:speciesTypeKey',
    describeRoute({
      operationId: 'getMapsBySpeciesUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.array(MapSchema)) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of assemblies',
      tags: ['Map'],
    }),
    validator(
      'param',
      v.object({
        speciesTypeKey: v.pipe(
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
