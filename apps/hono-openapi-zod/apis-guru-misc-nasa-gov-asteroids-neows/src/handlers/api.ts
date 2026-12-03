import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProjectSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      description: 'Returns the swagger specification for the API.',
      responses: {
        '200': { description: 'Successful response' },
        default: { description: 'Object not found.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id:.format',
    describeRoute({
      description: 'Returns information about a specific technology project.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProjectSchema) },
            'application/xml': { schema: resolver(ProjectSchema) },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), '.format': z.string() })),
    validator('query', z.object({ format: z.enum(['json', 'xml']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    describeRoute({
      description: 'Returns a list of available technology project IDs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  lastUpdated: z.string().exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  lastUpdated: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful response',
        },
        default: { description: 'Object not found.' },
      },
    }),
    validator('param', z.object({ '.format': z.string() })),
    validator(
      'query',
      z.object({ updatedSince: z.iso.date(), format: z.enum(['json', 'xml']).default('json') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
