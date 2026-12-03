import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const countryHandler = new Hono()
  .get(
    '/:country',
    describeRoute({
      description: 'Fetches all regions present in Tanzania and then return a response as json',
      operationId: 'Tanzania-regions',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Returns all regions present in Tanzania',
      tags: ['Tanzania regions'],
    }),
    validator('param', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region',
    describeRoute({
      description: 'Returns a post code and all districts in a specified region',
      operationId: 'Districts-in-a-region',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all districts in region',
      tags: ['Districts in region'],
    }),
    validator('param', z.object({ country: z.string(), region: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    describeRoute({
      description: 'Returns all wards in a  specified district and district postcode',
      operationId: 'Wards-in-a-district',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all wards in a district',
      tags: ['Wards in a district'],
    }),
    validator('param', z.object({ country: z.string(), region: z.string(), district: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    describeRoute({
      description: 'Returns all streets in a specified ward and ward postcode',
      operationId: 'streets-in-a-ward',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all streets in a ward',
      tags: ['Streets in a ward'],
    }),
    validator(
      'param',
      z.object({ country: z.string(), region: z.string(), district: z.string(), ward: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    describeRoute({
      description: 'Returns all neighborhood in a specified street',
      operationId: 'neighborhood-in-a-street-',
      responses: {
        '200': { description: 'Successful response' },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Returns all neighborhood in a street',
      tags: ['neighborhood in a street'],
    }),
    validator(
      'param',
      z.object({
        country: z.string(),
        region: z.string(),
        district: z.string(),
        ward: z.string(),
        street: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
