import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        chromosome: z.string(),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
        '200': { content: { '*/*': { schema: resolver(z.array(z.string())) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of chromosomes',
      tags: ['Chromosome', 'Map'],
    }),
    validator(
      'param',
      z.object({
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
        '200': { content: { '*/*': { schema: resolver(z.array(MapSchema)) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of assemblies',
      tags: ['Map'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
