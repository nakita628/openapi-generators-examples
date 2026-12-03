import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PublisherSchema, PublisherSingleSchema } from '../components'

export const publishersHandler = new Hono()
  .get(
    '/publishers',
    describeRoute({
      description: '',
      operationId: 'publishers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PublisherSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game publishers.',
      tags: ['publishers'],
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
    '/publishers/:id',
    describeRoute({
      description: '',
      operationId: 'publishers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PublisherSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the publisher.',
      tags: ['publishers'],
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
