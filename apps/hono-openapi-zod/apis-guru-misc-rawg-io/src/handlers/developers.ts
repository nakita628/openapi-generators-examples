import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

export const developersHandler = new Hono()
  .get(
    '/developers',
    describeRoute({
      description: '',
      operationId: 'developers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(DeveloperSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of game developers.',
      tags: ['developers'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/developers/:id',
    describeRoute({
      description: '',
      operationId: 'developers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeveloperSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the developer.',
      tags: ['developers'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
