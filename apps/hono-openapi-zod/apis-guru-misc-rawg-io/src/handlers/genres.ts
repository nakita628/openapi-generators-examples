import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenreSchema, GenreSingleSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres',
    describeRoute({
      description: '',
      operationId: 'genres_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(GenreSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game genres.',
      tags: ['genres'],
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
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
    '/genres/:id',
    describeRoute({
      description: '',
      operationId: 'genres_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenreSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the genre.',
      tags: ['genres'],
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
