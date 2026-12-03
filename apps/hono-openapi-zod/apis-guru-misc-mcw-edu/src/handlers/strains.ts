import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StrainSchema } from '../components'

export const strainsHandler = new Hono()
  .get(
    '/strains/all',
    describeRoute({
      operationId: 'getAllStrainsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(StrainSchema)) } },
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
          content: { '*/*': { schema: resolver(z.array(StrainSchema)) } },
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
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
